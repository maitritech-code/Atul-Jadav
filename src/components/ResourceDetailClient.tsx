"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Eye,
  FileDown,
  Printer,
  Share2,
  ShieldAlert,
  User,
} from "lucide-react";
import type { ResourceItem } from "@/lib/types";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "./PortalBreadcrumbs";
import { ResourceCard } from "./ResourceCard";

function getGoogleDrivePreviewUrl(url: string): string | null {
  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (fileMatch) {
    return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  }
  const sheetMatch = url.match(/docs\.google\.com\/spreadsheets\/d\/([^/?#]+)/i);
  if (sheetMatch) {
    return `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/preview`;
  }
  const docMatch = url.match(/docs\.google\.com\/document\/d\/([^/?#]+)/i);
  if (docMatch) {
    return `https://docs.google.com/document/d/${docMatch[1]}/preview`;
  }
  if (/\.pdf(\?|$)/i.test(url)) {
    return `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
  }
  return null;
}

export function ResourceDetailClient({
  item,
  related,
}: {
  item: ResourceItem;
  related: ResourceItem[];
}) {
  const { lang, isBookmarked, toggleBookmark } = usePortal();
  const [copied, setCopied] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewLabel, setPreviewLabel] = useState<string>("");

  const bookmarked = isBookmarked(item.slug);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleWhatsAppShare = () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : item.originalUrl;
    const text = `${item.title}\n${shareUrl}\n(મૂળ સ્ત્રોત: atuljadav.blogspot.com)`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const previewableAttachments = item.attachments
    .map((att) => ({
      ...att,
      preview: getGoogleDrivePreviewUrl(att.url),
    }))
    .filter((att) => Boolean(att.preview));

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PortalBreadcrumbs
        items={[
          {
            labelGu: item.categoryLabel.gu,
            labelEn: item.categoryLabel.en,
            href: `/${item.section === "general" || item.section === "about" ? "resources" : item.section}`,
          },
          {
            labelGu: item.title,
            labelEn: item.title,
          },
        ]}
      />

      <article className="print-container rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        {/* Top Badges & Action Toolbar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-teal-50 border border-teal-200 px-2.5 py-1 text-xs font-bold text-teal-800">
              {lang === "gu" ? item.categoryLabel.gu : item.categoryLabel.en}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
              {item.sourceType === "page"
                ? lang === "gu"
                  ? "સ્થાયી માર્ગદર્શિકા પેજ"
                  : "Static Resource Page"
                : lang === "gu"
                ? "બ્લોગ લેખ"
                : "Blog Post"}
            </span>
            {item.titleDerivedFromBody && (
              <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] text-slate-500">
                {lang === "gu" ? "શીર્ષક મૂળ લખાણમાંથી" : "Title from post body"}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => toggleBookmark(item.slug)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                bookmarked
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`} />
              <span>
                {bookmarked
                  ? lang === "gu"
                    ? "સાચવેલ"
                    : "Saved"
                  : lang === "gu"
                  ? "સાચવો"
                  : "Save"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-teal-700" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>
                {copied
                  ? lang === "gu"
                    ? "લિંક કોપી થઈ"
                    : "Copied"
                  : lang === "gu"
                  ? "લિંક કોપી"
                  : "Copy Link"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{lang === "gu" ? "પ્રિન્ટ" : "Print"}</span>
            </button>
          </div>
        </div>

        {/* Title & Metadata */}
        <h1 className="mb-4 text-2xl sm:text-3xl font-bold leading-snug text-[#0f2342]">
          {item.title}
        </h1>

        <div className="mb-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
          {item.published && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-teal-700" />
              {lang === "gu" ? "પ્રકાશન તારીખ:" : "Published:"}{" "}
              <strong>{item.published.slice(0, 10)}</strong>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-teal-700" />
            {item.author || "Atul Jadav"}
          </span>
          <a
            href={item.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
          >
            <span>
              {lang === "gu" ? "મૂળ બ્લોગ પેજ ખોલો" : "View Original Blogger URL"}
            </span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Official Circular Verification Notice */}
        {item.isOfficialCircular && (
          <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50/80 p-4 text-sm text-amber-950">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  {lang === "gu"
                    ? "મહત્વપૂર્ણ ચકાસણી સૂચના (સત્તાવાર પરિપત્ર / નિયમ)"
                    : "Important Verification Notice (Official Circular / Rule)"}
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-amber-900">
                  {lang === "gu"
                    ? "આ લેખમાં આપેલ પરિપત્રો, ઠરાવો કે નિયમો શૈક્ષણિક સંદર્ભ માટે અતુલ જાદવ સરના બ્લોગ પરથી સંકલિત છે. નિયમની વર્તમાન અમલવારી અને સુધારા માટે હંમેશા મૂળ દસ્તાવેજ કે સત્તાવાર સરકારી વેબસાઇટ ચકાસવી."
                    : "Circulars and rules linked here are preserved from atuljadav.blogspot.com for educational reference. Always verify current applicability against the original official document or government department portal."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Migrated Original Gujarati Body Content */}
        {item.sanitizedHtml ? (
          <div
            className="migrated-prose"
            dangerouslySetInnerHTML={{ __html: item.sanitizedHtml }}
          />
        ) : (
          <p className="text-sm text-slate-600 italic">
            {lang === "gu"
              ? "આ પૃષ્ઠ પર મૂળ બ્લોગ પર કોઈ અલગ લખાણ નહોતું; સંબંધિત લિંક્સ અને વિગતો નીચે/મૂળ સ્ત્રોત પર ઉપલબ્ધ છે."
              : "No additional body text was present on the original page."}
          </p>
        )}

        {/* Structured Attachments & Document Downloads Panel */}
        {item.attachments.length > 0 && (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 no-print">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#0f2342] flex items-center gap-2">
                <FileDown className="h-5 w-5 text-teal-700" />
                {lang === "gu"
                  ? `જોડાયેલ દસ્તાવેજો અને લિંક્સ (${item.attachments.length})`
                  : `Attached Documents & Links (${item.attachments.length})`}
              </h2>
              {previewableAttachments.length > 0 && (
                <span className="text-xs text-slate-500">
                  {lang === "gu"
                    ? "Drive/PDF ફાઇલ માટે 'પૂર્વાવલોકન' બટન ઉપલબ્ધ છે"
                    : "Use 'Preview' for supported Drive / PDF files"}
                </span>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {item.attachments.map((att, idx) => {
                const preview = getGoogleDrivePreviewUrl(att.url);
                return (
                  <div
                    key={`${att.url}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 hover:border-teal-400 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-600 mb-1">
                        {att.fileType}
                      </span>
                      <p className="text-sm font-semibold text-[#0f2342] line-clamp-2">
                        {att.label}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {preview && (
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewUrl(preview);
                            setPreviewLabel(att.label);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100 cursor-pointer"
                          title="Preview document"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline">
                            {lang === "gu" ? "પૂર્વાવલોકન" : "Preview"}
                          </span>
                        </button>
                      )}
                      <a
                        href={att.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0f2342] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                      >
                        <span>{lang === "gu" ? "ખોલો" : "Open"}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Inline Document Preview Drawer */}
            {previewUrl && (
              <div className="mt-5 rounded-xl border border-teal-300 bg-white p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#0f2342] truncate">
                    {lang === "gu" ? "દસ્તાવેજ પૂર્વાવલોકન:" : "Document Preview:"}{" "}
                    {previewLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPreviewUrl(null)}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                  >
                    {lang === "gu" ? "બંધ કરો" : "Close"}
                  </button>
                </div>
                <iframe
                  src={previewUrl}
                  title={previewLabel || "Document Preview"}
                  className="h-[520px] w-full rounded-lg border border-slate-200"
                  allow="autoplay"
                />
              </div>
            )}
          </section>
        )}

        {/* Source Attribution Footer */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong>{lang === "gu" ? "મૂળ સ્ત્રોત શ્રેય:" : "Source Attribution:"}</strong>{" "}
            {lang === "gu"
              ? "અતુલ જાદવ શૈક્ષણિક બ્લોગ"
              : "Atul Jadav Educational Blog"}{" "}
            —{" "}
            <a
              href={item.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline break-all"
            >
              {item.originalUrl}
            </a>
          </div>
          <Link
            href="/resources"
            className="font-semibold text-[#0f2342] hover:text-teal-700"
          >
            ← {lang === "gu" ? "તમામ સાહિત્ય પર પાછા જાઓ" : "Back to All Resources"}
          </Link>
        </div>
      </article>

      {/* Related Resources */}
      {related.length > 0 && (
        <section className="mt-10 no-print">
          <h2 className="mb-4 text-xl font-bold text-[#0f2342]">
            {lang === "gu" ? "સંબંધિત શૈક્ષણિક સામગ્રી" : "Related Resources"}
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {related.map((rel) => (
              <ResourceCard key={rel.slug} item={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
