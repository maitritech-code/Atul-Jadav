export type Language = "gu" | "en";

export type SectionKey =
  | "gseb"
  | "school-admin"
  | "gunotsav"
  | "teachers"
  | "circulars"
  | "students"
  | "calculators"
  | "downloads"
  | "videos"
  | "about"
  | "general";

export type AttachmentFileType =
  | "pdf"
  | "excel"
  | "doc"
  | "ppt"
  | "audio"
  | "video"
  | "google-drive"
  | "form"
  | "web-tool"
  | "software"
  | "image"
  | "webpage";

export interface ResourceAttachment {
  url: string;
  label: string;
  fileType: AttachmentFileType;
}

export interface ResourceItem {
  slug: string;
  sourceType: "post" | "page" | "custom";
  id: string;
  originalTitle: string;
  title: string;
  titleDerivedFromBody?: boolean;
  originalUrl: string;
  published: string;
  updated: string;
  year: string;
  author: string;
  categories: string[];
  summary: string;
  plainText: string;
  sanitizedHtml: string;
  attachments: ResourceAttachment[];
  images: string[];
  iframes: string[];
  hasTable: boolean;
  section: SectionKey;
  sections: SectionKey[];
  categoryLabel: { gu: string; en: string };
  isOfficialCircular: boolean;
}

export interface DownloadAsset {
  id: string;
  label: string;
  url: string;
  fileType: AttachmentFileType;
  sourceTitle: string;
  sourceSlug: string;
  sourceType: "post" | "page" | "custom";
  originalPostUrl: string;
  section: SectionKey;
  year: string;
}

export interface WidgetLinksData {
  marqueeText: string;
  usefulWebsitesHighlight: { href: string; text: string }[];
  usefulWebsitesDirectory: { href: string; text: string }[];
  sidebarCards: { id: string; title: string; href: string; imageUrl: string }[];
}
