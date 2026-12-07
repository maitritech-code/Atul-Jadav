"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MessageSquare, Phone, Send } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "./PortalBreadcrumbs";

export function ContactClient() {
  const { lang } = usePortal();
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedBody = `નામ / Name: ${name || "-"}\nશાળા / જિલ્લો: ${school || "-"}\nવિષય / Subject: ${subject || "-"}\n\nસંદેશ / Message:\n${message || "-"}`;

  const handleMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const mailUrl = `mailto:atuljadav16@gmail.com?subject=${encodeURIComponent(
      subject || "Portal Feedback — Atul Jadav Education Portal"
    )}&body=${encodeURIComponent(formattedBody)}`;
    window.location.href = mailUrl;
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
      <PortalBreadcrumbs
        items={[{ labelGu: "સંપર્ક અને પ્રતિભાવ", labelEn: "Contact & Feedback" }]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-bold">
          {lang === "gu"
            ? "સંપર્ક અને શૈક્ષણિક પ્રતિભાવ"
            : "Contact & Educational Feedback"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-200">
          {lang === "gu"
            ? "મૂળ બ્લોગ (atuljadav.blogspot.com) પર જાહેર કરેલ ચકાસાયેલ સંપર્ક વિગતો. કોઈ તૂટેલી લિંક સુધારવા કે સૂચન મોકલવા નીચેનું ફોર્મ વાપરો."
            : "Verified public contact details from atuljadav.blogspot.com. Use the feedback composer below to report broken links or send suggestions."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        {/* Verified Contact Info */}
        <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
          <h2 className="text-lg font-bold text-[#0f2342]">
            {lang === "gu" ? "ચકાસાયેલ સંપર્ક વિગતો" : "Verified Contact Details"}
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-teal-50 p-2 text-teal-700 border border-teal-200">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">
                  {lang === "gu" ? "મોબાઇલ નંબર" : "Mobile"}
                </p>
                <a
                  href="tel:9879040225"
                  className="font-bold text-[#0f2342] hover:text-teal-700"
                >
                  9879040225
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-teal-50 p-2 text-teal-700 border border-teal-200">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">
                  {lang === "gu" ? "ઈમેઇલ" : "Email"}
                </p>
                <a
                  href="mailto:atuljadav16@gmail.com"
                  className="font-bold text-[#0f2342] hover:text-teal-700 break-all"
                >
                  atuljadav16@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-teal-50 p-2 text-teal-700 border border-teal-200">
                <ExternalLink className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Facebook</p>
                <a
                  href="https://www.facebook.com/atul.jadav.3?fref=ts&ref=br_tf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-700 hover:underline"
                >
                  Atul Jadav (Facebook)
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
            {lang === "gu"
              ? "નોંધ: મૂળ બ્લોગના 'CONTACT ME' પૃષ્ઠ પરનું જૂનું third-party contactme.com એમ્બેડ હાલમાં નિષ્ક્રિય હોવાથી અહીં સીધું Email/Feedback સાધન આપેલ છે."
              : "Note: The legacy third-party contactme.com embed on the original blog is defunct, so this page uses direct verified email composition."}
          </div>
        </div>

        {/* Feedback Form */}
        <form
          onSubmit={handleMailto}
          className="md:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <h2 className="text-lg font-bold text-[#0f2342] flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-teal-700" />
            {lang === "gu" ? "પ્રતિભાવ / સૂચન મોકલો" : "Send Feedback or Suggestion"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "આપનું નામ" : "Your Name"}
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "gu" ? "દા.ત. રમેશભાઈ પટેલ" : "Your name"}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "શાળા / જિલ્લો (વૈકલ્પિક)" : "School / District (Optional)"}
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder={lang === "gu" ? "દા.ત. ભચાઉ, કચ્છ" : "School or district"}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            {lang === "gu" ? "વિષય" : "Subject"}
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={
                lang === "gu"
                  ? "પરિપત્ર, લિંક સુધારો અથવા પ્રતિભાવ"
                  : "Circular request, link report, or feedback"
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>

          <label className="block text-xs font-semibold text-slate-700">
            {lang === "gu" ? "સંદેશ" : "Message"}
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                lang === "gu"
                  ? "આપનો સંદેશ અહીં લખો..."
                  : "Write your message here..."
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f2342] px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>
                {lang === "gu" ? "ઈમેઇલ એપ દ્વારા મોકલો" : "Send via Email App"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {copied ? (
                <Check className="h-4 w-4 text-teal-700" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>
                {copied
                  ? lang === "gu"
                    ? "સંદેશ કોપી થયો"
                    : "Copied Message"
                  : lang === "gu"
                  ? "સંદેશ કોપી કરો"
                  : "Copy Message"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
