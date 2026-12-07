import type { Metadata } from "next";
import { getAvailableYears, getResourcesBySection } from "@/lib/data";
import { SectionHubTemplate } from "@/components/SectionHubTemplate";

export const metadata: Metadata = {
  title: "વિદ્યાર્થી કોર્નર | Student Corner",
  description:
    "ધોરણ ૯ થી ૧૨ અભ્યાસ સામગ્રી, પાઠ્યપુસ્તકો, સ્વ-અધ્યયન પોથી, જ્ઞાનસેતુ, પ્રશ્નબેંક, વિજ્ઞાન મેળો, ગણિત ગમ્મત અને કારકિર્દી માર્ગદર્શન.",
};

export default function StudentsPage() {
  const items = getResourcesBySection("students");
  const years = getAvailableYears();
  return (
    <SectionHubTemplate
      section="students"
      items={items}
      years={years}
    />
  );
}
