"use client";

import React from "react";
import Link from "next/link";
import {
  Bookmark,
  Calendar,
  ExternalLink,
  FileText,
  Paperclip,
  ShieldAlert,
  Table2,
} from "lucide-react";
import type { ResourceItem } from "@/lib/types";
import { usePortal } from "@/context/PortalContext";

export function ResourceCard({ item }: { item: ResourceItem }) {
  const { lang, isBookmarked, toggleBookmark } = usePortal();
  const bookmarked = isBookmarked(item.slug);
  const formattedDate = item.published ? item.published.slice(0, 10) : "";

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-teal-500/60 hover:shadow-md">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-md bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-800 border border-teal-200/70">
              {lang === "gu" ? item.categoryLabel.gu : item.categoryLabel.en}
            </span>
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {item.sourceType === "page"
                ? lang === "gu"
                  ? "માર્ગદર્શિકા પેજ"
                  : "Resource Page"
                : lang === "gu"
                ? "બ્લોગ પોસ્ટ"
                : "Blog Post"}
            </span>
            {item.isOfficialCircular && (
              <span
                className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 border border-amber-200"
                title={
                  lang === "gu"
                    ? "મૂળ સત્તાવાર પરિપત્ર ચકાસો"
                    : "Verify with official circular"
                }
              >
                <ShieldAlert className="h-3 w-3" />
                {lang === "gu" ? "પરિપત્ર / નિયમ" : "Circular / Rule"}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(item.slug)}
            aria-label={
              bookmarked
                ? lang === "gu"
                  ? "બુકમાર્ક દૂર કરો"
                  : "Remove bookmark"
                : lang === "gu"
                ? "સાચવો (બુકમાર્ક)"
                : "Save bookmark"
            }
            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
              bookmarked
                ? "bg-amber-100 text-amber-700"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
          </button>
        </div>

        <h3 className="mb-2 text-base sm:text-lg font-bold leading-snug text-[#0f2342] group-hover:text-teal-800 transition-colors">
          <Link href={`/resources/${item.slug}`} className="hover:underline">
            {item.title}
          </Link>
        </h3>

        {item.summary && (
          <p className="mb-4 text-sm leading-relaxed text-slate-600 line-clamp-3">
            {item.summary}
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-3">
          {formattedDate && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {formattedDate}
            </span>
          )}
          {item.attachments.length > 0 && (
            <span className="inline-flex items-center gap-1 font-medium text-teal-700">
              <Paperclip className="h-3.5 w-3.5" />
              {item.attachments.length}{" "}
              {lang === "gu" ? "ફાઇલ/લિંક" : "links"}
            </span>
          )}
          {item.hasTable && (
            <span className="inline-flex items-center gap-1 text-slate-600">
              <Table2 className="h-3.5 w-3.5" />
              {lang === "gu" ? "કોષ્ટક" : "Table"}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={item.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            title={lang === "gu" ? "મૂળ બ્લોગ પોસ્ટ જુઓ" : "View original blog post"}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {lang === "gu" ? "મૂળ સ્ત્રોત" : "Source"}
            </span>
          </a>
          <Link
            href={`/resources/${item.slug}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0f2342] px-3 py-1.5 font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{lang === "gu" ? "વિગત જુઓ" : "Open"}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
