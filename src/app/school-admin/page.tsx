import type { Metadata } from "next";
import { getAvailableYears, getResourcesBySection } from "@/lib/data";
import { SectionHubTemplate } from "@/components/SectionHubTemplate";

export const metadata: Metadata = {
  title: "શાળા વહીવટ અને દફ્તર | School Administration",
  description:
    "શાળા દફ્તર, SMDC, PFMS, વર્ગ રજીસ્ટર, કોરા ફોર્મ, ફાયર સેફ્ટી, E-GR તથા આચાર્ય, ક્લાર્ક અને પટાવાળાની ફરજો.",
};

export default function SchoolAdminPage() {
  const items = getResourcesBySection("school-admin");
  const years = getAvailableYears();
  return (
    <SectionHubTemplate
      section="school-admin"
      items={items}
      years={years}
    />
  );
}
