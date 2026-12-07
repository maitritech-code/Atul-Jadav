import {
  getFeaturedPages,
  getLatestResources,
  getPortalStats,
  getResourcesBySection,
  getWidgetLinks,
} from "@/lib/data";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  const stats = getPortalStats();
  const latestPosts = getLatestResources(6);
  const featuredCirculars = getResourcesBySection("circulars").slice(0, 8);
  const featuredPages = getFeaturedPages(8);
  const widgets = getWidgetLinks();

  return (
    <HomeClient
      stats={stats}
      latestPosts={latestPosts}
      featuredCirculars={featuredCirculars}
      featuredPages={featuredPages}
      widgets={widgets}
    />
  );
}
