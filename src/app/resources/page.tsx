import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllResourceSummaries, getAvailableYears } from "@/lib/data";
import { ResourceExplorer } from "@/components/ResourceExplorer";
import { PortalBreadcrumbs } from "@/components/PortalBreadcrumbs";

export const metadata: Metadata = {
  title: "તમામ શૈક્ષણિક સાહિત્ય અને આર્કાઇવ | All Educational Resources",
  description:
    "atuljadav.blogspot.com પરથી સંગ્રહિત તમામ ૯૮ બ્લોગ પોસ્ટ અને ૭૫ માર્ગદર્શિકા પેજની સંપૂર્ણ શોધ અને ફિલ્ટર લાયબ્રેરી.",
};

export default function ResourcesPage() {
  const items = getAllResourceSummaries();
  const years = getAvailableYears();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <PortalBreadcrumbs
        items={[
          { labelGu: "તમામ શૈક્ષણિક સાહિત્ય", labelEn: "Educational Resources" },
        ]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200 mb-2">
          {items.length} સંગ્રહિત લેખો અને પેજ (૨૦૧૪–૨૦૨૬)
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold">
          તમામ શૈક્ષણિક સાહિત્ય અને આર્કાઇવ | All Educational Resources
        </h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-200">
          મૂળ બ્લોગ (atuljadav.blogspot.com) પર ઉપલબ્ધ તમામ ૯૮ પોસ્ટ્સ અને ૭૫ સ્થાયી માર્ગદર્શિકા પેજ — ગુજરાતી અને English કીવર્ડ વડે તરત શોધો.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            સાહિત્ય લોડ થઈ રહ્યું છે...
          </div>
        }
      >
        <ResourceExplorer items={items} years={years} />
      </Suspense>
    </div>
  );
}
