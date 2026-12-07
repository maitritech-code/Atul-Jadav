"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, ArrowRight } from "lucide-react";
import { getAllResourceSummaries } from "@/lib/data";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "@/components/PortalBreadcrumbs";
import { ResourceCard } from "@/components/ResourceCard";

export default function BookmarksPage() {
  const { lang, bookmarks } = usePortal();
  const all = getAllResourceSummaries();
  const savedItems = all.filter((item) => bookmarks.includes(item.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <PortalBreadcrumbs
        items={[{ labelGu: "સાચવેલ સામગ્રી", labelEn: "Saved Bookmarks" }]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Bookmark className="h-6 w-6 text-amber-300" />
          {lang === "gu"
            ? `સાચવેલ સામગ્રી (${savedItems.length})`
            : `Saved Bookmarks (${savedItems.length})`}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-200">
          {lang === "gu"
            ? "લોગિન વગર તમારા બ્રાઉઝરમાં સ્થાનિક રીતે સાચવેલ પરિપત્રો અને લેખો."
            : "Resources bookmarked locally in your browser — no login required."}
        </p>
      </div>

      {savedItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <p className="text-lg font-bold text-[#0f2342]">
            {lang === "gu"
              ? "હજી સુધી કોઈ સામગ્રી સાચવેલ નથી."
              : "No bookmarked resources yet."}
          </p>
          <p className="text-sm text-slate-600">
            {lang === "gu"
              ? "કોઈ પણ લેખ કે પરિપત્ર કાર્ડ પરના બુકમાર્ક આઇકન પર ક્લિક કરીને અહીં સાચવો."
              : "Click the bookmark icon on any resource card or detail page to save it here."}
          </p>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2342] px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <span>
              {lang === "gu" ? "સાહિત્ય શોધો" : "Explore Resources"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {savedItems.map((item) => (
            <ResourceCard key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
