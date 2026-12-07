import type { Metadata } from "next";
import { getResourcesBySection, getWidgetLinks } from "@/lib/data";
import { VideosClient } from "@/components/VideosClient";

export const metadata: Metadata = {
  title: "વિડિયો અને ઉપયોગી લિંક્સ | Video & External Resources",
  description:
    "વહીવટી વિડિયો, વિજ્ઞાન-ગણિત વિડિયો, પ્રાર્થના MP3 અને મૂળ બ્લોગની ઉપયોગી વેબસાઇટ્સની તમામ લિંક્સ.",
};

export default function VideosPage() {
  const videoResources = getResourcesBySection("videos");
  const widgets = getWidgetLinks();
  return <VideosClient videoResources={videoResources} widgets={widgets} />;
}
