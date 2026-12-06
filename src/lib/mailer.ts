import nodemailer from "nodemailer";
import { readDbAsync, writeDbAsync } from "./db";
import { EmailRecord } from "./types";

export async function sendSystemEmail(params: {
  toEmail: string;
  subject: string;
  type: EmailRecord["type"];
  bodyPreview: string;
  bodyHtml: string;
}): Promise<EmailRecord> {
  let sentVia: "smtp" | "system_outbox" = "system_outbox";

  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Webgori Studio" <${process.env.SMTP_USER}>`,
        to: params.toEmail,
        subject: params.subject,
        html: params.bodyHtml,
      });
      sentVia = "smtp";
    } catch {
      sentVia = "system_outbox";
    }
  }

  const record: EmailRecord = {
    id: `eml_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    toEmail: params.toEmail.toLowerCase().trim(),
    subject: params.subject,
    type: params.type,
    bodyHtml: params.bodyHtml,
    bodyPreview: params.bodyPreview,
    sentVia,
    createdAt: new Date().toISOString(),
  };

  const db = await readDbAsync();
  db.emails.unshift(record);
  if (db.emails.length > 200) db.emails = db.emails.slice(0, 200);
  await writeDbAsync(db);

  return record;
}

export function buildWelcomeEmailHtml(params: {
  ownerName: string;
  siteName: string;
  siteUrl: string;
}): string {
  return `
    <div style="font-family:sans-serif;max-width:580px;margin:0 auto;background:#0a0a0a;color:#ffffff;padding:32px;border-radius:20px;">
      <h2 style="margin:0 0 12px;font-size:24px;">🎉 অভিনন্দন ${params.ownerName}! আপনার ওয়েবসাইট তৈরি হয়ে গেছে</h2>
      <p style="color:#d4d4d8;line-height:1.6;">Webgori (ওয়েবগড়ি)-তে আপনাকে স্বাগতম। আপনার <strong>${params.siteName}</strong> ওয়েবসাইটটি এখন সম্পূর্ণ লাইভ এবং ১ মাসের ফ্রি ট্রায়াল চালু হয়েছে।</p>
      <div style="background:rgba(255,255,255,0.08);padding:16px;border-radius:12px;margin:20px 0;">
        <div style="font-size:13px;color:#a1a1aa;">আপনার লাইভ ওয়েবসাইট লিংক:</div>
        <a href="${params.siteUrl}" style="color:#60a5fa;font-weight:bold;font-size:16px;">${params.siteUrl}</a>
      </div>
      <p style="color:#a1a1aa;font-size:13px;">যেকোনো সময় ড্যাশবোর্ডে ঢুকে অথবা নিচের কালো 3D রোবট Zimi-কে ভয়েসে বলে আপনার ওয়েবসাইট সাজিয়ে নিন। ধন্যবাদ!</p>
    </div>
  `;
}

export function buildFirstOrderEmailHtml(params: {
  siteName: string;
  orderNumber: string;
  customerName: string;
  total: number;
}): string {
  return `
    <div style="font-family:sans-serif;max-width:580px;margin:0 auto;background:#0a0a0a;color:#ffffff;padding:32px;border-radius:20px;">
      <h2 style="margin:0 0 12px;font-size:24px;">🥳 আপনার ওয়েবসাইটে প্রথম অর্ডার এসেছে!</h2>
      <p style="color:#d4d4d8;line-height:1.6;">অভিনন্দন! আপনার <strong>${params.siteName}</strong> ওয়েবসাইটে এইমাত্র প্রথম অর্ডারটি সম্পন্ন হয়েছে।</p>
      <div style="background:rgba(255,255,255,0.08);padding:16px;border-radius:12px;margin:20px 0;">
        <p style="margin:4px 0;">অর্ডার নাম্বার: <strong>#${params.orderNumber}</strong></p>
        <p style="margin:4px 0;">ক্রেতার নাম: <strong>${params.customerName}</strong></p>
        <p style="margin:4px 0;">মোট মূল্য: <strong>৳${params.total}</strong></p>
      </div>
      <p style="color:#a1a1aa;font-size:13px;">ড্যাশবোর্ড থেকে ১ ক্লিকে Steadfast / Pathao / RedX কুরিয়ারে পার্সেল বুকিং করে দিন!</p>
    </div>
  `;
}

export function buildUnusedLandingPageEmailHtml(params: {
  siteName: string;
  lpTitle: string;
  dashboardUrl: string;
}): string {
  return `
    <div style="font-family:sans-serif;max-width:580px;margin:0 auto;background:#0a0a0a;color:#ffffff;padding:32px;border-radius:20px;">
      <h2 style="margin:0 0 12px;font-size:22px;">⚠️ আপনার ল্যান্ডিং পেজটি বর্তমানে ব্যবহৃত হচ্ছে না</h2>
      <p style="color:#d4d4d8;line-height:1.6;">আপনার <strong>${params.siteName}</strong> স্টোরের <strong>"${params.lpTitle}"</strong> ল্যান্ডিং পেজটিতে দীর্ঘক্ষণ কোনো ভিজিটর আসেনি। সিস্টেম পরিষ্কার রাখতে অব্যবহৃত পেজ স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়।</p>
      <p style="color:#ffffff;font-weight:bold;">আপনি যদি পেজটি রেখে দিতে চান (কাটতে না চান), তাহলে ড্যাশবোর্ডে গিয়ে "হ্যাঁ, পেজটি রাখুন" বাটনে ক্লিক করুন।</p>
      <a href="${params.dashboardUrl}" style="display:inline-block;margin-top:12px;background:#ffffff;color:#000000;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold;">পেজটি রেখে দিন (Keep Page)</a>
    </div>
  `;
}
