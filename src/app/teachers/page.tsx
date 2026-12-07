import type { Metadata } from "next";
import { getAvailableYears, getResourcesBySection } from "@/lib/data";
import { SectionHubTemplate } from "@/components/SectionHubTemplate";

export const metadata: Metadata = {
  title: "શિક્ષક અને કર્મચારી કોર્નર | Teacher Corner",
  description:
    "શિક્ષકો અને આચાર્યો માટે પગાર, Income Tax 26-27, રજા નિયમો, પેન્શન-NPS, TA/DA, LTC, મેડિકલ બિલ, CCC, સેવાપોથી અને તાસ ફાળવણી.",
};

export default function TeachersPage() {
  const items = getResourcesBySection("teachers");
  const years = getAvailableYears();
  return (
    <SectionHubTemplate
      section="teachers"
      items={items}
      years={years}
      showCircularDisclaimer
    />
  );
}
