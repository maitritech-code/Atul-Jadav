"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Globe, Search, Video } from "lucide-react";
import type { ResourceItem, WidgetLinksData } from "@/lib/types";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "./PortalBreadcrumbs";
import { ResourceCard } from "./ResourceCard";

export function VideosClient({
  videoResources,
  widgets,
}: {
  videoResources: ResourceItem[];
  widgets: WidgetLinksData;
}) {
  const { lang } = usePortal();
  const [linkQuery, setLinkQuery] = useState("");

  const filteredDirectory = useMemo(() => {
    const q = linkQuery.trim().toLowerCase();
    const combined = [
      ...widgets.usefulWebsitesHighlight.map((w) => ({
        ...w,
        group: lang === "gu" ? "મુખ્ય દસ્તાવેજો" : "Featured Links",
      })),
      ...widgets.usefulWebsitesDirectory.map((w) => ({
        ...w,
        group: lang === "gu" ? "ઉપયોગી વેબસાઇટ્સ" : "Useful Websites",
      })),
    ];
    if (!q) return combined;
    return combined.filter(
      (item) =>
        item.text.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q)
    );
  }, [widgets, linkQuery, lang]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      <PortalBreadcrumbs
        items={[
          {
            labelGu: "વિડિયો અને ઉપયોગી લિંક્સ",
            labelEn: "Video & External Resources",
          },
        ]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200 mb-2">
          {videoResources.length}{" "}
          {lang === "gu" ? "વિડિયો / ઓડિયો / લિંક પેજ" : "Video & Portal Pages"} •{" "}
          {widgets.usefulWebsitesDirectory.length +
            widgets.usefulWebsitesHighlight.length +
            widgets.sidebarCards.length}{" "}
          {lang === "gu" ? "સાઇડબાર લિંક્સ" : "Sidebar Links"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold">
          {lang === "gu"
            ? "શૈક્ષણિક વિડિયો, પ્રાર્થના MP3 અને ઉપયોગી વેબસાઇટ્સ"
            : "Educational Videos, Prayer Audio & External Portals"}
        </h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-200">
          {lang === "gu"
            ? "મૂળ બ્લોગના વહીવટી વિડિયો, વિજ્ઞાન-ગણિત વિડિયો, પ્રાર્થના ગીતો, અખબારો અને ઉપયોગી સરકારી-શૈક્ષણિક વેબસાઇટ્સની તમામ લિંક્સ."
            : "Preserving administrative training videos, science/maths playlists, prayer MP3s, newspapers, and useful education portals from the original blog."}
        </p>
      </div>

      {/* Video & Multimedia Resource Pages */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0f2342] flex items-center gap-2">
          <Video className="h-5 w-5 text-teal-700" />
          {lang === "gu"
            ? `વિડિયો, ફિલ્મો અને વેબ ડિરેક્ટરી લેખો (${videoResources.length})`
            : `Video, Audio & Directory Pages (${videoResources.length})`}
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {videoResources.map((item) => (
            <ResourceCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      {/* Sidebar Image Resource Cards */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0f2342]">
          {lang === "gu"
            ? `બ્લોગ સાઇડબાર ખાસ લિંક કાર્ડ્સ (${widgets.sidebarCards.length})`
            : `Original Sidebar Quick-Link Cards (${widgets.sidebarCards.length})`}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {widgets.sidebarCards.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs hover:border-teal-500 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0f2342] truncate">
                  {card.title || "External Resource"}
                </p>
                <p className="text-[11px] text-slate-500 truncate">{card.href}</p>
              </div>
              <ExternalLink className="h-4 w-4 text-teal-700 shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Full Searchable Sidebar LinkList Directory */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#0f2342] flex items-center gap-2">
            <Globe className="h-5 w-5 text-teal-700" />
            {lang === "gu"
              ? `ઉપયોગી વેબસાઇટ અને દસ્તાવેજ ડિરેક્ટરી (${filteredDirectory.length})`
              : `Useful Websites & Sidebar Links (${filteredDirectory.length})`}
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-700" />
            <input
              type="search"
              value={linkQuery}
              onChange={(e) => setLinkQuery(e.target.value)}
              placeholder={lang === "gu" ? "લિંક શોધો..." : "Filter links..."}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-9 pr-3 text-sm focus:border-teal-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDirectory.map((w, idx) => (
            <a
              key={idx}
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0f2342] hover:border-teal-500 hover:bg-teal-50/60"
            >
              <span className="truncate">{w.text}</span>
              <ExternalLink className="h-3.5 w-3.5 text-teal-700 shrink-0" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
