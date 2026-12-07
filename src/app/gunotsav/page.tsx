import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ExternalLink } from "lucide-react";
import {
  getAvailableYears,
  getResourceBySlug,
  getResourcesBySection,
} from "@/lib/data";
import { SectionHubTemplate } from "@/components/SectionHubTemplate";

export const metadata: Metadata = {
  title: "ગુણોત્સવ અને શાળા સિદ્ધિ | Gunotsav & Accreditation",
  description:
    "ગુણોત્સવ માધ્યમિક ગાઈડલાઇન, પરિપત્ર, નવી ગ્રેડ પદ્ધતિ, ચેકલિસ્ટ, શાળા વિકાસ યોજના, બેઝલાઇન એસેસમેન્ટ, ડિઝાસ્ટર મેનેજમેન્ટ પ્લાન અને શાળા સિદ્ધિ માર્ગદર્શિકા.",
};

export default function GunotsavPage() {
  const items = getResourcesBySection("gunotsav");
  const years = getAvailableYears();
  const gunotsavPage = getResourceBySlug("p-blog-page_88");
  const shalaDafter = getResourceBySlug("p-blog-page_66");

  const extraBanner = (
    <div className="space-y-5">
      {gunotsavPage && gunotsavPage.attachments.length > 0 && (
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-xs">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0f2342]">
                ગુણોત્સવ મુખ્ય દસ્તાવેજો અને ચેકલિસ્ટ ({gunotsavPage.attachments.length} લિંક્સ)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                મૂળ બ્લોગના &ldquo;ગુણોત્સવ માધ્યમિક&rdquo; પૃષ્ઠ પર ઉપલબ્ધ તમામ સત્તાવાર ગાઈડલાઇન, ફોર્મ, શાળા વિકાસ યોજના અને ડિઝાસ્ટર પ્લાન
              </p>
            </div>
            <Link
              href={`/resources/${gunotsavPage.slug}`}
              className="rounded-lg bg-[#0f2342] px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
            >
              સંપૂર્ણ ચેકલિસ્ટ વાંચો →
            </Link>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {gunotsavPage.attachments.map((att, idx) => (
              <a
                key={idx}
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0f2342] hover:border-teal-500 hover:bg-teal-50/50"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                  <span className="truncate">{att.label}</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-teal-700 shrink-0" />
              </a>
            ))}
          </div>

          {shalaDafter && (
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
              <span>
                સંબંધિત વહીવટી દફ્તર:{" "}
                <Link
                  href={`/resources/${shalaDafter.slug}`}
                  className="font-semibold text-teal-700 hover:underline"
                >
                  શાળા દફ્તર
                </Link>{" "}
                અને{" "}
                <Link
                  href="/school-admin"
                  className="font-semibold text-teal-700 hover:underline"
                >
                  શાળા વહીવટ વિભાગ
                </Link>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <SectionHubTemplate
      section="gunotsav"
      items={items}
      years={years}
      extraBanner={extraBanner}
      showCircularDisclaimer
    />
  );
}
