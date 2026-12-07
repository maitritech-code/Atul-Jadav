import type { Metadata } from "next";
import { getAvailableYears, getResourcesBySection } from "@/lib/data";
import { SectionHubTemplate } from "@/components/SectionHubTemplate";

export const metadata: Metadata = {
  title: "GSEB અને બોર્ડ પરીક્ષા અપડેટ્સ | GSEB & Board Updates",
  description:
    "ગુજરાત માધ્યમિક અને ઉચ્ચતર માધ્યમિક શિક્ષણ બોર્ડ (GSEB) પરિપત્રો, SSC/HSC પરીક્ષા, પરિણામ, પ્રશ્નપત્ર પરિરૂપ અને શાળાકીય કેલેન્ડર.",
};

export default function GsebPage() {
  const items = getResourcesBySection("gseb");
  const years = getAvailableYears();
  return (
    <SectionHubTemplate
      section="gseb"
      items={items}
      years={years}
      showCircularDisclaimer
    />
  );
}
