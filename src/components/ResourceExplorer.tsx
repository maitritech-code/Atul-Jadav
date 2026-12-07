"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, RotateCcw, Search, Sparkles } from "lucide-react";
import type { ResourceItem, SectionKey } from "@/lib/types";
import { SECTION_META } from "@/lib/data";
import { ResourceCard } from "./ResourceCard";
import { usePortal } from "@/context/PortalContext";

const SEARCH_SUGGESTIONS = [
  "ગુણોત્સવ",
  "પરિપત્ર",
  "Income Tax",
  "SSC",
  "પગાર",
  "રજા",
  "ધોરણ-૧૦",
  "પેન્શન",
  "PFMS",
  "કોરા ફોર્મ",
  "Excel",
  "TA/DA",
];

interface ResourceExplorerProps {
  items: ResourceItem[];
  years: string[];
  lockedSection?: SectionKey;
  initialQuery?: string;
}

export function ResourceExplorer({
  items,
  years,
  lockedSection,
  initialQuery = "",
}: ResourceExplorerProps) {
  const { lang } = usePortal();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const qParam = searchParams.get("q");
    if (qParam !== null) {
      setQuery(qParam);
    }
  }, [searchParams]);
  const [selectedSection, setSelectedSection] = useState<string>(
    lockedSection || "all"
  );
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedSourceType, setSelectedSourceType] = useState<string>("all");
  const [onlyWithAttachments, setOnlyWithAttachments] = useState(false);
  const [visibleCount, setVisibleCount] = useState(18);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (
        !lockedSection &&
        selectedSection !== "all" &&
        item.section !== selectedSection &&
        !item.sections.includes(selectedSection as SectionKey)
      ) {
        return false;
      }
      if (selectedYear !== "all" && item.year !== selectedYear) {
        return false;
      }
      if (selectedSourceType !== "all" && item.sourceType !== selectedSourceType) {
        return false;
      }
      if (onlyWithAttachments && item.attachments.length === 0) {
        return false;
      }
      if (!q) return true;
      const attachmentText = item.attachments
        .map((a) => `${a.label} ${a.fileType} ${a.url}`)
        .join(" ");
      const haystack =
        `${item.title} ${item.originalTitle} ${item.plainText} ${item.categories.join(" ")} ${item.categoryLabel.gu} ${item.categoryLabel.en} ${attachmentText}`.toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [
    items,
    query,
    selectedSection,
    selectedYear,
    selectedSourceType,
    onlyWithAttachments,
    lockedSection,
  ]);

  const resetFilters = () => {
    setQuery("");
    if (!lockedSection) setSelectedSection("all");
    setSelectedYear("all");
    setSelectedSourceType("all");
    setOnlyWithAttachments(false);
    setVisibleCount(18);
  };

  const visibleItems = filtered.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-700" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(18);
            }}
            placeholder={
              lang === "gu"
                ? "ગુજરાતી અથવા English માં શોધો (દા.ત. ગુણોત્સવ, પરિપત્ર, Income Tax, રજા, ધોરણ-૧૦)..."
                : "Search in Gujarati or English (e.g. Gunotsav, Circular, Income Tax, Leave, Std 10)..."
            }
            aria-label={lang === "gu" ? "સાહિત્ય શોધો" : "Search resources"}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Filter className="h-3.5 w-3.5 text-teal-700" />
            {lang === "gu" ? "ફિલ્ટર:" : "Filters:"}
          </span>

          {!lockedSection && (
            <select
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                setVisibleCount(18);
              }}
              aria-label={lang === "gu" ? "વિભાગ પસંદ કરો" : "Filter by category"}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm text-slate-800 focus:border-teal-600 focus:outline-none"
            >
              <option value="all">
                {lang === "gu" ? "તમામ વિભાગો" : "All Categories"}
              </option>
              {(Object.keys(SECTION_META) as SectionKey[]).map((key) => (
                <option key={key} value={key}>
                  {lang === "gu" ? SECTION_META[key].gu : SECTION_META[key].en}
                </option>
              ))}
            </select>
          )}

          <select
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setVisibleCount(18);
            }}
            aria-label={lang === "gu" ? "વર્ષ પસંદ કરો" : "Filter by year"}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="all">
              {lang === "gu" ? "તમામ વર્ષ" : "All Years"}
            </option>
            {years.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <select
            value={selectedSourceType}
            onChange={(e) => {
              setSelectedSourceType(e.target.value);
              setVisibleCount(18);
            }}
            aria-label={lang === "gu" ? "પ્રકાર પસંદ કરો" : "Filter by type"}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="all">
              {lang === "gu" ? "તમામ પ્રકાર (પોસ્ટ + પેજ)" : "All Types (Posts & Pages)"}
            </option>
            <option value="page">
              {lang === "gu" ? "માર્ગદર્શિકા પેજ (Pages)" : "Resource Pages"}
            </option>
            <option value="post">
              {lang === "gu" ? "બ્લોગ પોસ્ટ (Posts)" : "Blog Posts"}
            </option>
          </select>

          <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs sm:text-sm text-slate-700 cursor-pointer hover:bg-slate-100">
            <input
              type="checkbox"
              checked={onlyWithAttachments}
              onChange={(e) => setOnlyWithAttachments(e.target.checked)}
              className="accent-teal-700"
            />
            <span>
              {lang === "gu" ? "માત્ર ફાઇલ/લિંક સહિત" : "With Files / Links Only"}
            </span>
          </label>

          {(query ||
            selectedSection !== (lockedSection || "all") ||
            selectedYear !== "all" ||
            selectedSourceType !== "all" ||
            onlyWithAttachments) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === "gu" ? "રીસેટ કરો" : "Reset"}
            </button>
          )}
        </div>

        {/* Quick Keyword Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 mr-1">
            <Sparkles className="h-3 w-3 text-amber-600" />
            {lang === "gu" ? "લોકપ્રિય શોધ:" : "Try:"}
          </span>
          {SEARCH_SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                setVisibleCount(18);
              }}
              className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors cursor-pointer ${
                query.toLowerCase() === term.toLowerCase()
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-500 hover:bg-teal-50"
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>
          {lang === "gu" ? "મળેલ પરિણામો:" : "Showing"}{" "}
          <strong className="text-[#0f2342]">{filtered.length}</strong>{" "}
          {lang === "gu" ? `(${items.length} માંથી)` : `of ${items.length} resources`}
        </p>
      </div>

      {/* Empty State or Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <p className="text-lg font-bold text-[#0f2342]">
            {lang === "gu"
              ? "તમારી શોધ મુજબ કોઈ સામગ્રી મળી નથી."
              : "No resources matched your search or filter."}
          </p>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {lang === "gu"
              ? "અન્ય શબ્દ વાપરી જુઓ (દા.ત. 'પરિપત્ર', 'પગાર', 'GSEB', 'ગુણોત્સવ') અથવા ફિલ્ટર રીસેટ કરો."
              : "Try broader keywords like 'પરિપત્ર', 'GSEB', 'Income Tax', or reset active filters."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2342] px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            {lang === "gu" ? "તમામ સાહિત્ય બતાવો" : "Show All Resources"}
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <ResourceCard key={item.slug} item={item} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 18)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#0f2342] bg-white px-6 py-2.5 text-sm font-semibold text-[#0f2342] hover:bg-[#0f2342] hover:text-white transition-colors cursor-pointer"
              >
                {lang === "gu"
                  ? `વધુ બતાવો (${filtered.length - visibleCount} બાકી)`
                  : `Load More (${filtered.length - visibleCount} remaining)`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
