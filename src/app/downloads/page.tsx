import type { Metadata } from "next";
import { getAllDownloads, getAvailableYears } from "@/lib/data";
import { DownloadsClient } from "@/components/DownloadsClient";

export const metadata: Metadata = {
  title: "ડાઉનલોડ સેન્ટર | Download Centre",
  description:
    "ગુજરાતી શિક્ષણ બ્લોગ પરની ૧,૫૦૦+ PDF, Excel, Word, PPT અને Google Drive ફાઇલોની શોધી શકાય તેવી લાયબ્રેરી.",
};

export default function DownloadsPage() {
  const assets = getAllDownloads();
  const years = getAvailableYears();
  return <DownloadsClient assets={assets} years={years} />;
}
