import migratedRaw from "@/data/migrated-content.json";
import customRaw from "@/data/custom-resources.json";
import downloadsRaw from "@/data/downloads-index.json";
import widgetsRaw from "@/data/widgets-links.json";
import type {
  DownloadAsset,
  ResourceItem,
  SectionKey,
  WidgetLinksData,
} from "./types";

const allResources: ResourceItem[] = [
  ...(customRaw as ResourceItem[]),
  ...(migratedRaw as ResourceItem[]),
].sort((a, b) => (b.published || "").localeCompare(a.published || ""));

const allDownloads: DownloadAsset[] = downloadsRaw as DownloadAsset[];
const widgetsData: WidgetLinksData = widgetsRaw as WidgetLinksData;

export const SECTION_META: Record<
  SectionKey,
  { gu: string; en: string; descGu: string; descEn: string; href: string }
> = {
  gseb: {
    gu: "GSEB અને બોર્ડ પરીક્ષા",
    en: "GSEB & Board Updates",
    descGu: "SSC/HSC પરીક્ષા, પરિણામ, પ્રશ્નપત્ર પરિરૂપ, પ્રશ્નબેંક અને કેલેન્ડર.",
    descEn: "SSC/HSC exam schedules, result sheets, blueprints, question banks, and academic calendars.",
    href: "/gseb",
  },
  "school-admin": {
    gu: "શાળા વહીવટ અને દફ્તર",
    en: "School Administration",
    descGu: "શાળા દફ્તર, SMDC, PFMS, વર્ગ રજીસ્ટર, કોરા ફોર્મ, ફાયર સેફ્ટી અને ફરજો.",
    descEn: "School registers, SMDC, PFMS, blank forms, fire safety, and staff duty manuals.",
    href: "/school-admin",
  },
  gunotsav: {
    gu: "ગુણોત્સવ અને શાળા સિદ્ધિ",
    en: "Gunotsav & Accreditation",
    descGu: "ગુણોત્સવ ગાઈડલાઇન, ચેકલિસ્ટ, ગ્રેડ પદ્ધતિ, શાળા વિકાસ યોજના અને ડિઝાસ્ટર પ્લાન.",
    descEn: "Gunotsav guidelines, checklists, grading system, School Development Plans, and Disaster Plans.",
    href: "/gunotsav",
  },
  teachers: {
    gu: "શિક્ષક અને કર્મચારી કોર્નર",
    en: "Teacher Corner",
    descGu: "પગાર, Income Tax, રજા, પેન્શન/NPS, TA/DA, LTC, મેડિકલ બિલ, CCC અને સેવાપોથી.",
    descEn: "Salary, Income Tax sheets, leave rules, Pension/NPS, TA/DA, LTC, medical bills, and CCC.",
    href: "/teachers",
  },
  circulars: {
    gu: "સરકારી પરિપત્રો અને નિયમો",
    en: "Government Circulars",
    descGu: "શિક્ષણ વિભાગ, નાણા વિભાગ, GCSR નિયમો, તિજોરી નિયમ અને ઠરાવોનો સંગ્રહ.",
    descEn: "Education & Finance Dept circulars, GCSR rules, Treasury Rules, and GR compilations.",
    href: "/circulars",
  },
  students: {
    gu: "વિદ્યાર્થી કોર્નર",
    en: "Student Corner",
    descGu: "ધો. ૯ થી ૧૨ પાઠ્યપુસ્તકો, સ્વ-અધ્યયન પોથી, જ્ઞાનસેતુ, કારકિર્દી માર્ગદર્શન અને વિજ્ઞાન મેળો.",
    descEn: "Std 9-12 study material, textbooks, Swadhyay Pothi, Gyansetu, and career guidance.",
    href: "/students",
  },
  calculators: {
    gu: "કેલ્ક્યુલેટર અને સોફ્ટવેર",
    en: "Calculators & Tools",
    descGu: "ઉંમર ગણતરી, GSEB ગ્રેડ, લોન EMI, પગાર/DA અંદાજ અને ઉપયોગી એક્સેલ સોફ્ટવેર.",
    descEn: "Age, GSEB Grade, Loan EMI, Salary/DA, Retirement calculators plus migrated Excel utilities.",
    href: "/calculators",
  },
  downloads: {
    gu: "ડાઉનલોડ સેન્ટર",
    en: "Download Centre",
    descGu: "PDF, Excel, Word, Google Drive ફાઇલો અને પરિણામ સોફ્ટવેરની સંપૂર્ણ શોધખોળ.",
    descEn: "Searchable library of PDFs, Excel sheets, Word documents, and Google Drive files.",
    href: "/downloads",
  },
  videos: {
    gu: "વિડિયો અને ઉપયોગી લિંક્સ",
    en: "Video & External Links",
    descGu: "વહીવટી વિડિયો, વિજ્ઞાન-ગણિત વિડિયો, પ્રાર્થના MP3 અને ઉપયોગી સરકારી વેબસાઇટ્સ.",
    descEn: "Administrative & educational videos, prayer MP3s, and curated external portals.",
    href: "/videos",
  },
  about: {
    gu: "પરિચય અને સંપર્ક",
    en: "About & Contact",
    descGu: "અતુલ જાદવ સર વિશે ચકાસાયેલ માહિતી, મારી શાળા વિડિયો અને સંપર્ક વિગતો.",
    descEn: "Verified background of Atul Jadav Sir, school videos, and contact information.",
    href: "/about",
  },
  general: {
    gu: "સામાન્ય શૈક્ષણિક માહિતી",
    en: "General Resources",
    descGu: "જીવન ઉપયોગી આરોગ્ય, પ્રેરણાદાયી સાહિત્ય, સાયબર જાગૃતિ અને અન્ય માહિતી.",
    descEn: "Health tips, motivational literature, cyber awareness, and general educational guides.",
    href: "/resources",
  },
};

function toSummaryItem(item: ResourceItem): ResourceItem {
  return {
    ...item,
    sanitizedHtml: "",
  };
}

export function getAllResources(): ResourceItem[] {
  return allResources;
}

export function getAllResourceSummaries(): ResourceItem[] {
  return allResources.map(toSummaryItem);
}

export function getResourceBySlug(slug: string): ResourceItem | undefined {
  return allResources.find((item) => item.slug === slug);
}

export function getResourcesBySection(section: SectionKey): ResourceItem[] {
  return allResources
    .filter((item) => item.section === section || item.sections.includes(section))
    .map(toSummaryItem);
}

export function getLatestResources(limit = 8): ResourceItem[] {
  return allResources
    .filter((r) => r.sourceType === "post")
    .slice(0, limit)
    .map(toSummaryItem);
}

export function getFeaturedPages(limit = 8): ResourceItem[] {
  const prioritySlugs = [
    "p-blog-page_88", // ગુણોત્સવ માધ્યમિક
    "p-gseb", // GSEB પરિપત્રો
    "p-blog-page_98", // પરિણામ
    "p-result-software", // Software
    "p-blog-page_22", // કોરા ફોર્મ
    "p-blog-page_6", // શાળા ઉપયોગી ફાઈલ
    "p-blog-page_77", // પેન્શન-NPS માર્ગદર્શન
    "p-blog-page_93", // ધોરણ-૧૦
  ];
  const mapped = prioritySlugs
    .map((s) => getResourceBySlug(s))
    .filter((x): x is ResourceItem => Boolean(x));
  if (mapped.length >= limit) return mapped.slice(0, limit).map(toSummaryItem);
  const rest = allResources.filter(
    (r) => r.sourceType === "page" && !prioritySlugs.includes(r.slug)
  );
  return [...mapped, ...rest].slice(0, limit).map(toSummaryItem);
}

export function getRelatedResources(item: ResourceItem, limit = 4): ResourceItem[] {
  return allResources
    .filter(
      (r) =>
        r.slug !== item.slug &&
        (r.section === item.section ||
          r.sections.some((s) => item.sections.includes(s)))
    )
    .slice(0, limit)
    .map(toSummaryItem);
}

export function getAllDownloads(): DownloadAsset[] {
  return allDownloads;
}

export function getWidgetLinks(): WidgetLinksData {
  return widgetsData;
}

export function getAvailableYears(): string[] {
  const years = new Set(allResources.map((r) => r.year).filter(Boolean));
  return [...years].sort((a, b) => b.localeCompare(a));
}

export function getPortalStats() {
  const posts = allResources.filter((r) => r.sourceType === "post").length;
  const pages = allResources.filter((r) => r.sourceType === "page").length;
  const circularCount = getResourcesBySection("circulars").length;
  return {
    totalResources: allResources.length,
    postsCount: posts,
    pagesCount: pages,
    downloadsCount: allDownloads.length,
    circularsCount: circularCount,
    widgetLinksCount:
      widgetsData.usefulWebsitesDirectory.length +
      widgetsData.usefulWebsitesHighlight.length +
      widgetsData.sidebarCards.length,
  };
}
