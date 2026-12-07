"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, FileSpreadsheet, FileText, FolderOpen, RotateCcw, Search } from "lucide-react";
import type { DownloadAsset } from "@/lib/types";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "./PortalBreadcrumbs";

const FILE_TYPE_LABELS: Record<string, { gu: string; en: string }> = {
  all: { gu: "તમામ પ્રકાર", en: "All File Types" },
  "google-drive": { gu: "Google Drive", en: "Google Drive" },
  pdf: { gu: "PDF ફાઇલ", en: "PDF Documents" },
  excel: { gu: "Excel / Sheets", en: "Excel / Sheets" },
  doc: { gu: "Word / Docs", en: "Word / Docs" },
  ppt: { gu: "Presentation (PPT)", en: "Presentations" },
  audio: { gu: "Audio (MP3)", en: "Audio (MP3)" },
  video: { gu: "Video / YouTube", en: "Video / YouTube" },
  "web-tool": { gu: "Web Tool / Script", en: "Web Tools" },
  form: { gu: "Google Form", en: "Forms" },
  software: { gu: "Software / Archive", en: "Software / ZIP" },
  webpage: { gu: "બાહ્ય લિંક", en: "External Page" },
};

export function DownloadsClient({
  assets,
  years,
}: {
  assets: DownloadAsset[];
  years: string[];
}) {
  const { lang } = usePortal();
  const [query, setQuery] = useState("");
  const [fileType, setFileType] = useState("all");
  const [year, setYear] = useState("all");
  const [visibleCount, setVisibleCount] = useState(36);

  const typeCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const a of assets) {
      map[a.fileType] = (map[a.fileType] || 0) + 1;
    }
    return map;
  }, [assets]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assets.filter((a) => {
      if (fileType !== "all" && a.fileType !== fileType) return false;
      if (year !== "all" && a.year !== year) return false;
      if (!q) return true;
      const hay = `${a.label} ${a.sourceTitle} ${a.fileType} ${a.url}`.toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
  }, [assets, query, fileType, year]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <PortalBreadcrumbs
        items={[{ labelGu: "ડાઉનલોડ સેન્ટર", labelEn: "Download Centre" }]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200 mb-2">
          {assets.length.toLocaleString()} {lang === "gu" ? "ચકાસાયેલ ફાઇલ લિંક્સ" : "Indexed Files & Links"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold">
          {lang === "gu"
            ? "ડાઉનલોડ સેન્ટર (PDF, Excel, Word, Drive)"
            : "Download Centre (PDF, Excel, Word, Drive)"}
        </h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-200">
          {lang === "gu"
            ? "મૂળ બ્લોગના તમામ લેખો અને પેજીસમાં રહેલી PDF, Excel, Word, PPT, MP3 અને Google Drive ફાઇલોની સીધી શોધ — દરેક ફાઇલ તેના મૂળ સ્ત્રોત પેજ સાથે જોડાયેલ છે."
            : "Search across every PDF, Excel sheet, Word doc, PPT, MP3, and Google Drive link discovered across all 173 blog posts and pages."}
        </p>
      </div>

      {/* Type Summary Pills */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(FILE_TYPE_LABELS).map(([key, lbl]) => {
          const count = key === "all" ? assets.length : typeCounts[key] || 0;
          if (key !== "all" && count === 0) return null;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setFileType(key);
                setVisibleCount(36);
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                fileType === key
                  ? "border-[#0f2342] bg-[#0f2342] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-teal-500"
              }`}
            >
              {lang === "gu" ? lbl.gu : lbl.en} ({count})
            </button>
          );
        })}
      </div>

      {/* Search Bar & Year Filter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-700" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(36);
            }}
            placeholder={
              lang === "gu"
                ? "ફાઇલનું નામ, ફોર્મ, પરિપત્ર, Excel કે વિષય શોધો..."
                : "Search file title, form, circular, Excel, Drive link..."
            }
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm focus:border-teal-600 focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          aria-label="Filter by year"
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
        >
          <option value="all">{lang === "gu" ? "તમામ વર્ષ" : "All Years"}</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        {(query || fileType !== "all" || year !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFileType("all");
              setYear("all");
            }}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {lang === "gu" ? "રીસેટ" : "Reset"}
          </button>
        )}
      </div>

      <p className="text-sm text-slate-600">
        {lang === "gu" ? "મળેલ ફાઇલો:" : "Showing"}{" "}
        <strong className="text-[#0f2342]">{filtered.length}</strong>{" "}
        {lang === "gu" ? `(${assets.length} માંથી)` : `of ${assets.length}`}
      </p>

      {/* File Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          {lang === "gu"
            ? "કોઈ ફાઇલ મળી નથી. અન્ય કીવર્ડ વડે શોધો."
            : "No matching files found. Try another keyword or reset filters."}
        </div>
      ) : (
        <>
          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((asset) => (
              <div
                key={asset.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-teal-500 transition-colors"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded bg-teal-50 border border-teal-200 px-2 py-0.5 text-[11px] font-bold uppercase text-teal-800">
                      {asset.fileType === "excel" ? (
                        <FileSpreadsheet className="h-3 w-3" />
                      ) : asset.fileType === "google-drive" ? (
                        <FolderOpen className="h-3 w-3" />
                      ) : (
                        <FileText className="h-3 w-3" />
                      )}
                      {asset.fileType}
                    </span>
                    <span className="text-xs text-slate-500">{asset.year}</span>
                  </div>
                  <h2 className="text-sm font-bold text-[#0f2342] line-clamp-2">
                    {asset.label}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-500 line-clamp-1">
                    {lang === "gu" ? "સ્ત્રોત લેખ:" : "From:"}{" "}
                    <Link
                      href={`/resources/${asset.sourceSlug}`}
                      className="text-teal-700 hover:underline font-medium"
                    >
                      {asset.sourceTitle}
                    </Link>
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    href={`/resources/${asset.sourceSlug}`}
                    className="text-xs font-semibold text-slate-600 hover:text-[#0f2342]"
                  >
                    {lang === "gu" ? "લેખ જુઓ" : "View Post"}
                  </Link>
                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2342] px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{lang === "gu" ? "ડાઉનલોડ / ખોલો" : "Open File"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 36)}
                className="rounded-xl border border-[#0f2342] bg-white px-6 py-2.5 text-sm font-semibold text-[#0f2342] hover:bg-[#0f2342] hover:text-white transition-colors cursor-pointer"
              >
                {lang === "gu"
                  ? `વધુ ફાઇલો બતાવો (${filtered.length - visibleCount} બાકી)`
                  : `Load More (${filtered.length - visibleCount} remaining)`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
