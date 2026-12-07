import type { Metadata } from "next";
import { getAvailableYears, getResourcesBySection } from "@/lib/data";
import { SectionHubTemplate } from "@/components/SectionHubTemplate";

export const metadata: Metadata = {
  title: "સરકારી પરિપત્રો અને નિયમો | Government Circulars",
  description:
    "ગુજરાત શિક્ષણ વિભાગ, નાણા વિભાગ, GSEB, GCSR મુલ્કી સેવા નિયમો, તિજોરી નિયમ-2000 અને પરિપત્ર-ઠરાવોનો શોધી શકાય તેવો સંગ્રહ.",
};

export default function CircularsPage() {
  const items = getResourcesBySection("circulars");
  const years = getAvailableYears();
  return (
    <SectionHubTemplate
      section="circulars"
      items={items}
      years={years}
      showCircularDisclaimer
    />
  );
}
