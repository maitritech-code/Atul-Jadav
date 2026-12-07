import type { Metadata } from "next";
import { getResourcesBySection } from "@/lib/data";
import { CalculatorsClient } from "@/components/CalculatorsClient";

export const metadata: Metadata = {
  title: "કેલ્ક્યુલેટર, એક્સેલ શીટ્સ અને સોફ્ટવેર | Calculators & Tools",
  description:
    "ઉંમર ગણતરી, GSEB ગ્રેડ, લોન EMI, પગાર/DA અને નિવૃત્તિ તારીખ કેલ્ક્યુલેટર્સ તથા બ્લોગના એક્સેલ અને પરિણામ સોફ્ટવેર.",
};

export default function CalculatorsPage() {
  const toolResources = getResourcesBySection("calculators");
  return <CalculatorsClient toolResources={toolResources} />;
}
