"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Mic, MicOff, Send, Sparkles, Volume2, X } from "lucide-react";
import { ZimiRobotMascot } from "../ZimiRobotMascot";
import { StoreSite } from "@/lib/types";
import { playWebgoriSound } from "@/lib/sound-engine";

interface ZimiAiModalProps {
  open: boolean;
  onClose: () => void;
  site: StoreSite;
  onSiteUpdated: (site: StoreSite) => void;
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
  const [voiceSpeakReply, setVoiceSpeakReply] = useState(true);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "zimi"; text: string; actions?: string[]; engine?: string }[]
  >([
    {
      role: "zimi",
      text: `হ্যালো! আমি **জিমি (Zimi)** 🤖 — আপনার পার্সোনাল AI অ্যাসিস্ট্যান্ট ও ওয়েবসাইট বিল্ডার।\n\nআমার সাথে ChatGPT/Gemini-এর মতো যেকোনো বিষয়ে কথা বলতে পারেন, অথবা ভয়েসে/লিখে বলুন:\n• পণ্যের ছবি দিয়ে বলুন *"এটার জন্য সেরা ল্যান্ডিং পেজ বানাও"*\n• কোনো ওয়েবসাইটের লিংক দিয়ে বলুন *"এই লিংকের মতো করে আমার ওয়েবসাইট বানাও"*\n• অথবা বলুন *"আমাদের মাদ্রাসা/স্কুলের ওয়েবসাইট বানাও"*!`,
    },
  ]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  if (!open) return null;

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      alert(
        "আপনার ব্রাউজারে ভয়েস ইনপুট চালু নেই। ক্রোম ব্রাউজার ব্যবহার করুন।"
      );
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
      const clean = text.replace(/[*#`]/g, "");
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "bn-BD";
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeaking(false);
    }
  };

  const sendCommand = async (customText?: string) => {
    const finalPrompt = (customText ?? prompt).trim();
    if (!finalPrompt && !imageUrl) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: finalPrompt || "📷 ছবিসহ ল্যান্ডিং পেজ তৈরি করুন" },
    ]);
    setPrompt("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: finalPrompt,
          imageUrl: imageUrl || undefined,
          history: messages.slice(-10).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      setImageUrl("");

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: "zimi", text: data.error || "সমস্যা হয়েছে।" },
        ]);
      } else {
        playWebgoriSound("zimi_pulse");
        if (data.site) onSiteUpdated(data.site);
        setMessages((prev) => [
          ...prev,
          {
            role: "zimi",
            text: data.reply,
            actions: data.actionsExecuted,
            engine: data.engineUsed,
          },
        ]);
        speakText(data.reply);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-[#08080B] text-white w-full max-w-2xl sm:rounded-[34px] rounded-t-[32px] border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <ZimiRobotMascot size="sm" listening={listening} speaking={speaking} />
            <div>
              <div className="font-extrabold text-base flex items-center gap-2">
                <span>জিমি AI কমান্ড স্টুডিও</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1877F2] text-white">
                  Voice + Builder
                </span>
              </div>
              <div className="text-[11px] text-zinc-400">
                মুখে বলুন অথবা লিখুন — আপনার পুরো ইকোসিস্টেম নিয়ন্ত্রণ করুন
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVoiceSpeakReply((v) => !v)}
              title="ভয়েস উত্তর চালু/বন্ধ"
              className={`p-2 rounded-xl border text-xs ${
                voiceSpeakReply
                  ? "border-[#1877F2] text-[#1877F2] bg-[#1877F2]/10"
                  : "border-white/10 text-zinc-400"
              }`}
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl text-xs sm:text-sm whitespace-pre-line leading-relaxed max-w-[90%] ${
                m.role === "user"
                  ? "ml-auto bg-[#1877F2] text-white font-medium"
                  : "bg-white/10 border border-white/10 text-zinc-100"
              }`}
            >
              {m.text}
              {m.actions && m.actions.length > 0 && (
                <div className="mt-2.5 pt-2 border-t border-white/15 space-y-1 text-[11px] text-emerald-300 font-bold">
                  {m.actions.map((act, i) => (
                    <div key={i}>⚡ {act}</div>
                  ))}
                </div>
              )}
              {m.role === "zimi" && m.engine && (
                <div className="mt-2 text-[10px] text-zinc-400 font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>
                    {m.engine === "gemini_tools"
                      ? "Gemini 3.5 Flash-Lite • Vision & Tools"
                      : m.engine === "groq_tools"
                      ? "Groq Llama 70B AI"
                      : "Zimi Smart Engine"}
                  </span>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="text-xs text-zinc-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin text-[#1877F2]" />
              <span>জিমি আপনার ওয়েবসাইটে কাজ করছে...</span>
            </div>
          )}
        </div>

        {/* Quick 1-Tap Voice/Text Suggestions */}
        <div className="px-4 py-2.5 flex gap-2 overflow-x-auto border-t border-white/10 bg-white/[0.02] no-scrollbar">
          {[
            "আমাদের লাইফকেয়ার ডায়াগনস্টিক ও হসপিটালের ওয়েবসাইট বানাও",
            "আমাদের আল-আমিন দাখিল মাদ্রাসার জন্য ওয়েবসাইট বানাও",
            "কক্সবাজারের কোরাল বে রিসোর্টের ওয়েবসাইট বানাও",
            "https://apple.com এর মতো মিনিমাল ডিজাইনে আমার ওয়েবসাইট সাজাও",
            "ওয়েবসাইটের কালার Rose & Cream করে দাও",
            "ফেসবুক অ্যাডে সেলস বাড়ানোর ৫টি সেরা টিপস দাও",
            "১৪৯০ টাকায় একটি স্পেশাল ল্যান্ডিং পেজ বানাও",
          ].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendCommand(q)}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold shrink-0 transition"
            >
              {q}
            </button>
          ))}
        </div>

        {/* ChatGPT / Gemini Style Prompt & Voice Bar */}
        <div className="p-4 bg-black border-t border-white/10">
          {imageUrl && (
            <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/10 text-xs">
              <span>📷 পণ্যের ছবি সংযুক্ত হয়েছে</span>
              <button
                type="button"
                onClick={() => setImageUrl("")}
                className="text-red-400 font-bold"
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
            className="flex items-center gap-2 bg-zinc-900 border border-white/15 rounded-2xl p-2"
          >
            {/* Upload Product Image for AI Landing Page / Product */}
            <label
              title="পণ্যের ছবি আপলোড করুন"
              className="p-2.5 rounded-xl hover:bg-white/10 cursor-pointer text-zinc-300"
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

            {/* Voice Mic Button */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              title="ভয়েসে বলুন"
              className={`p-2.5 rounded-xl font-bold transition ${
                listening
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {listening ? (
                <MicOff className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5 text-[#1877F2]" />
              )}
            </button>

            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                listening
                  ? "শুনছি... বাংলায় বা ইংরেজিতে বলুন..."
                  : "জিমিকে বলুন—ওয়েবসাইট, ল্যান্ডিং পেজ বা থিম তৈরি করতে..."
              }
              className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none px-2"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs sm:text-sm hover:bg-zinc-200 transition inline-flex items-center gap-1.5"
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
