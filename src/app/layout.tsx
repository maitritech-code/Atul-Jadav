import type { Metadata } from "next";
import "./globals.css";
import { PortalProvider } from "@/context/PortalContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://atuljadav-portal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "અતુલ જાદવ — શૈક્ષણિક અને શાળા વહીવટ પોર્ટલ | Atul Jadav Education Portal",
    template: "%s | અતુલ જાદવ શૈક્ષણિક પોર્ટલ",
  },
  description:
    "ગુજરાતના શિક્ષકો, આચાર્યો, શાળા વહીવટકર્તાઓ અને વિદ્યાર્થીઓ માટે GSEB અપડેટ્સ, સરકારી પરિપત્રો, ગુણોત્સવ માર્ગદર્શન, શાળા દફ્તર, પગાર/પેન્શન માહિતી અને ઉપયોગી કેલ્ક્યુલેટર્સ — atuljadav.blogspot.com નું સંપૂર્ણ ડિજિટલ પોર્ટલ.",
  keywords: [
    "Atul Jadav",
    "અતુલ જાદવ",
    "Gujarat education portal",
    "GSEB circulars",
    "Gunotsav Gujarat",
    "ગુણોત્સવ",
    "શાળા વહીવટ",
    "સરકારી પરિપત્રો",
    "Gujarat teachers",
  ],
  openGraph: {
    type: "website",
    locale: "gu_IN",
    siteName: "અતુલ જાદવ શૈક્ષણિક પોર્ટલ",
    title: "અતુલ જાદવ — ગુજરાત શૈક્ષણિક જ્ઞાન અને શાળા વહીવટ પોર્ટલ",
    description:
      "atuljadav.blogspot.com ના તમામ શૈક્ષણિક લેખો, સરકારી પરિપત્રો, ગુણોત્સવ સાહિત્ય, એક્સેલ સોફ્ટવેર અને વિદ્યાર્થી સામગ્રીનો સંપૂર્ણ સંગ્રહ.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="gu">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <PortalProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0f2342] focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
          >
            મુખ્ય સામગ્રી પર જાઓ / Skip to content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </PortalProvider>
      </body>
    </html>
  );
}
