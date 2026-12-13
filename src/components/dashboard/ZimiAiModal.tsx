"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  ImagePlus,
  Mic,
  MicOff,
  Pencil,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { ZimiRobotMascot } from "../ZimiRobotMascot";
import { StoreSite } from "@/lib/types";
import { playWebgoriSound } from "@/lib/sound-engine";

interface ZimiAiModalProps {
  open: boolean;
  onClose: () => void;
  site: StoreSite;
  onSiteUpdated: (site: StoreSite) => void;
}

/** Renders simple **bold** spans cleanly without showing raw asterisks */
function FormattedMessage({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={idx} className="font-extrabold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function ZimiAiModal({
  open,
  onClose,
  site,
  onSiteUpdated,
}: ZimiAiModalProps) {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceSpeakReply, setVoiceSpeakReply] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<
    {
      role: "user" | "zimi";
      text: string;
      imagePreview?: string;
      actions?: string[];
      engine?: string;
    }[]
  >([
    {
      role: "zimi",
      text: `হ্যালো! আমি **জিমি (Zimi)** — আপনার স্মার্ট AI অ্যাসিস্ট্যান্ট ও ওয়েবসাইট বিল্ডার।\n\nআপনি বাংলা, ইংরেজি বা বাংলিশে যেকোনো প্রশ্ন করতে পারেন, অথবা সরাসরি বলুন:\n• পণ্যের ছবি দিয়ে বলুন "এটার জন্য সেরা ল্যান্ডিং পেজ বানাও"\n• কোনো ওয়েবসাইটের লিংক দিয়ে বলুন "এই লিংকের স্টাইলে আমার সাইট সাজাও"\n• অথবা বলুন "আমাদের হসপিটাল / মাদ্রাসা / ক্লোদিং স্টোর তৈরি করো"!`,
    },
  ]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  if (!open) return null;

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          role: "zimi",
          text: "আপনার ব্রাউজারে ভয়েস ইনপুট চালু নেই। দয়া করে Google Chrome ব্যবহার করুন অথবা লিখে বলুন।",
        },
      ]);
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "bn-BD";
    rec.interimResults = true;
    rec.continuous = false;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setPrompt(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);

    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const speakText = (text: string) => {
    if (
      !voiceSpeakReply ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const clean = text
        .replace(/https?:\/\/\S+/g, "")
        .replace(/[*#`•]/g, " ")
        .slice(0, 450);
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "bn-BD";
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeaking(false);
    }
  };

  const sendCommand = async (customText?: string) => {
    if (loading) return;
    const finalPrompt = (customText ?? prompt).trim();
    const attachedImg = imageUrl;
    if (!finalPrompt && !attachedImg) return;

    const historySnapshot = messages
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: finalPrompt || "এই ছবি দিয়ে একটি প্রিমিয়াম ল্যান্ডিং পেজ তৈরি করুন",
        imagePreview: attachedImg || undefined,
      },
    ]);
    setPrompt("");
    setImageUrl("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: finalPrompt,
          imageUrl: attachedImg || undefined,
          history: historySnapshot,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "zimi",
            text: data.error || "দুঃখিত, এই মুহূর্তে উত্তর আনা যায়নি। আবার চেষ্টা করুন।",
          },
        ]);
      } else {
        playWebgoriSound("zimi_pulse");
        if (data.site) onSiteUpdated(data.site);
        const replyText =
          String(data.reply || "").trim() ||
          "আপনার নির্দেশ সফলভাবে সম্পন্ন হয়েছে!";
        setMessages((prev) => [
          ...prev,
          {
            role: "zimi",
            text: replyText,
            actions: data.actionsExecuted,
            engine: data.engineUsed,
          },
        ]);
        speakText(replyText);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "zimi",
          text: "ইন্টারনেট বা সার্ভার সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার পাঠান।",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#0B0B0F] text-white w-full max-w-2xl sm:rounded-[32px] rounded-t-[28px] border border-white/15 shadow-2xl overflow-hidden flex flex-col h-[88vh] sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.03] shrink-0">
          <div className="flex items-center gap-3">
            <ZimiRobotMascot size="sm" listening={listening} speaking={speaking} />
            <div>
              <div className="font-extrabold text-sm sm:text-base flex items-center gap-2">
                <span>জিমি AI অ্যাসিস্ট্যান্ট</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1877F2] text-white font-bold">
                  Gemini 3.5
                </span>
              </div>
              <div className="text-[11px] text-zinc-400">
                মুখে বলুন, লিখুন বা ছবি দিন — সাথে সাথে সাইট আপডেট হবে
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (speaking) stopSpeaking();
                setVoiceSpeakReply((v) => !v);
              }}
              title={voiceSpeakReply ? "ভয়েস উত্তর বন্ধ করুন" : "ভয়েস উত্তর চালু করুন"}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition ${
                voiceSpeakReply
                  ? "border-[#1877F2] text-[#60A5FA] bg-[#1877F2]/15"
                  : "border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {voiceSpeakReply ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              aria-label="Close"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl text-xs sm:text-sm whitespace-pre-line leading-relaxed max-w-[92%] ${
                m.role === "user"
                  ? "ml-auto bg-[#1877F2] text-white font-medium"
                  : "bg-white/[0.08] border border-white/10 text-zinc-100"
              }`}
            >
              {m.imagePreview && (
                <img
                  src={m.imagePreview}
                  alt="Attached"
                  className="w-28 h-28 object-cover rounded-xl mb-2.5 border border-white/20"
                />
              )}
              <FormattedMessage text={m.text} />

              {m.actions && m.actions.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-white/15 space-y-2">
                  <div className="space-y-1 text-[11px] text-emerald-300 font-bold">
                    {m.actions.map((act, i) => (
                      <div key={i}>✓ {act}</div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href={`/s/${site.slug}`}
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl bg-white text-[#09090B] text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <span>লাইভ সাইট দেখুন</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                    <Link
                      href={`/s/${site.slug}?edit=1`}
                      target="_blank"
                      className="px-3 py-1.5 rounded-xl bg-[#1877F2] text-white text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Visual Edit</span>
                    </Link>
                  </div>
                </div>
              )}

              {m.role === "zimi" && m.engine && (
                <div className="mt-2 text-[10px] text-zinc-400 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>
                    {m.engine === "gemini_tools"
                      ? "Gemini 3.5 Flash-Lite • Live AI"
                      : m.engine === "groq_tools"
                      ? "Groq Llama AI"
                      : "Zimi Smart Engine"}
                  </span>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 inline-flex items-center gap-2.5 text-xs text-zinc-300">
              <Sparkles className="w-4 h-4 animate-spin text-[#60A5FA]" />
              <span>জিমি চিন্তা করছে ও আপনার সাইটে কাজ করছে...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick 1-Tap Suggestions */}
        <div className="px-4 py-2.5 flex gap-2 overflow-x-auto border-t border-white/10 bg-white/[0.02] no-scrollbar shrink-0">
          {[
            "আমাদের লাইফকেয়ার ডায়াগনস্টিক ও হসপিটালের ওয়েবসাইট বানাও",
            "আমাদের আল-আমিন দাখিল মাদ্রাসার ওয়েবসাইট বানাও",
            "কক্সবাজারের কোরাল বে রিসোর্টের ওয়েবসাইট বানাও",
            "ওয়েবসাইটের কালার Rose & Cream করে দাও",
            "১৪৯০ টাকায় একটি স্পেশাল ল্যান্ডিং পেজ বানাও",
            "ফেসবুক অ্যাডে বিক্রি বাড়ানোর সেরা ৩টি উপায় বলো",
          ].map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => sendCommand(q)}
              className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold shrink-0 transition"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3.5 sm:p-4 bg-black border-t border-white/10 shrink-0">
          {imageUrl && (
            <div className="mb-2.5 inline-flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-white/10 text-xs">
              <img
                src={imageUrl}
                alt="Preview"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <span>ছবি যুক্ত হয়েছে</span>
              <button
                type="button"
                onClick={() => setImageUrl("")}
                className="text-red-400 font-bold ml-1"
              >
                ✕
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendCommand();
            }}
            className="flex items-center gap-2 bg-zinc-900 border border-white/15 rounded-2xl p-1.5"
          >
            <label
              title="পণ্যের ছবি আপলোড করুন"
              className="w-10 h-10 rounded-xl hover:bg-white/10 cursor-pointer text-zinc-300 flex items-center justify-center shrink-0"
            >
              <ImagePlus className="w-5 h-5" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const r = new FileReader();
                  r.onload = () => {
                    if (typeof r.result === "string") setImageUrl(r.result);
                  };
                  r.readAsDataURL(f);
                }}
              />
            </label>

            <button
              type="button"
              onClick={toggleVoiceInput}
              title="ভয়েসে বলুন"
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition ${
                listening
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {listening ? (
                <MicOff className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5 text-[#60A5FA]" />
              )}
            </button>

            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                listening
                  ? "শুনছি... বাংলায় বা ইংরেজিতে বলুন..."
                  : "জিমিকে বলুন—ওয়েবসাইট, ল্যান্ডিং পেজ বা যেকোনো প্রশ্ন..."
              }
              className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none px-2 min-h-[40px]"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2.5 min-h-[42px] rounded-xl bg-white text-black font-bold text-xs sm:text-sm hover:bg-zinc-200 transition inline-flex items-center gap-1.5 shrink-0 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">পাঠান</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
