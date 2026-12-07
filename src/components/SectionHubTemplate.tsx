"use client";

import React, { Suspense } from "react";
import type { ResourceItem, SectionKey } from "@/lib/types";
import { SECTION_META } from "@/lib/data";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "./PortalBreadcrumbs";
import { ResourceExplorer } from "./ResourceExplorer";
import { ShieldAlert } from "lucide-react";

interface SectionHubTemplateProps {
  section: SectionKey;
  items: ResourceItem[];
  years: string[];
  extraBanner?: React.ReactNode;
  showCircularDisclaimer?: boolean;
}

export function SectionHubTemplate({
  section,
  items,
  years,
  extraBanner,
  showCircularDisclaimer = false,
}: SectionHubTemplateProps) {
  const { lang } = usePortal();
  const meta = SECTION_META[section];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <PortalBreadcrumbs
        items={[{ labelGu: meta.gu, labelEn: meta.en }]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200">
              {lang === "gu"
                ? `સંગ્રહિત સામગ્રી: ${items.length} લેખ / પેજ`
                : `Migrated Collection: ${items.length} Items`}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {lang === "gu" ? meta.gu : meta.en}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {lang === "gu" ? meta.descGu : meta.descEn}
            </p>
          </div>
        </div>
      </div>

      {showCircularDisclaimer && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
          <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <p>
            {lang === "gu"
              ? "સરકારી પરિપત્રો અને નિયમોની વર્તમાન અસરકારકતા માટે હંમેશા સંબંધિત વિભાગ (શિક્ષણ વિભાગ, નાણા વિભાગ, GSEB, GAD) નો મૂળ સત્તાવાર પરિપત્ર ચકાસવો. દરેક લેખ સાથે મૂળ સ્ત્રોત લિંક જોડવામાં આવી છે."
              : "Always verify current legal validity against the original official Government Resolution or department portal. Every entry links to its original source."}
          </p>
        </div>
      )}

      {extraBanner}

      <Suspense fallback={null}>
        <ResourceExplorer
          items={items}
          years={years}
          lockedSection={section}
        />
      </Suspense>
    </div>
  );
}
