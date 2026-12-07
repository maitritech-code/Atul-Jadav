"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Megaphone,
  Search,
  ShieldCheck,
  Video,
} from "lucide-react";
import type { ResourceItem, WidgetLinksData } from "@/lib/types";
import { usePortal } from "@/context/PortalContext";
import { ResourceCard } from "./ResourceCard";

interface HomeClientProps {
  stats: {
    totalResources: number;
    postsCount: number;
    pagesCount: number;
    downloadsCount: number;
    circularsCount: number;
    widgetLinksCount: number;
  };
  latestPosts: ResourceItem[];
  featuredCirculars: ResourceItem[];
  featuredPages: ResourceItem[];
  widgets: WidgetLinksData;
}

const CATEGORY_CARDS = [
  {
    href: "/gseb",
    gu: "GSEB અને બોર્ડ અપડેટ્સ",
    en: "GSEB & Board Updates",
    descGu: "SSC/HSC પરીક્ષા, પરિણામ, પ્રશ્નપત્ર પરિરૂપ અને કેલેન્ડર",
    descEn: "SSC/HSC exam schedules, result sheets, blueprints & calendars",
    icon: GraduationCap,
    accent: "bg-blue-50 text-blue-800 border-blue-200",
  },
  {
    href: "/circulars",
    gu: "સરકારી પરિપત્રો અને નિયમો",
    en: "Government Circulars",
    descGu: "શિક્ષણ વિભાગ, નાણા વિભાગ, GCSR અને તિજોરી નિયમો",
    descEn: "Education & Finance Dept GRs, GCSR & Treasury Rules",
    icon: FileText,
    accent: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    href: "/school-admin",
    gu: "શાળા વહીવટ અને દફ્તર",
    en: "School Administration",
    descGu: "શાળા દફ્તર, SMDC, PFMS, કોરા ફોર્મ, ફાયર સેફ્ટી",
    descEn: "Registers, SMDC, PFMS, blank forms & duty manuals",
    icon: Building2,
    accent: "bg-teal-50 text-teal-800 border-teal-200",
  },
  {
    href: "/gunotsav",
    gu: "ગુણોત્સવ અને શાળા સિદ્ધિ",
    en: "Gunotsav & Shala Siddhi",
    descGu: "ગાઈડલાઇન, ચેકલિસ્ટ, ગ્રેડ પદ્ધતિ, SDP અને ડિઝાસ્ટર પ્લાન",
    descEn: "Guidelines, checklists, grading & School Development Plan",
    icon: Award,
    accent: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    href: "/teachers",
    gu: "શિક્ષક કોર્નર",
    en: "Teacher Corner",
    descGu: "પગાર, Income Tax, રજા, પેન્શન/NPS, TA/DA, LTC, CCC",
    descEn: "Salary, Income Tax, Leave, Pension/NPS, TA/DA & LTC",
    icon: Briefcase,
    accent: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  {
    href: "/students",
    gu: "વિદ્યાર્થી કોર્નર",
    en: "Student Corner",
    descGu: "ધો. ૯-૧૨ પાઠ્યપુસ્તકો, સ્વ-અધ્યયન પોથી, કારકિર્દી માર્ગદર્શન",
    descEn: "Std 9-12 textbooks, question banks, science fair & career",
    icon: BookOpen,
    accent: "bg-cyan-50 text-cyan-800 border-cyan-200",
  },
  {
    href: "/calculators",
    gu: "કેલ્ક્યુલેટર અને સોફ્ટવેર",
    en: "Calculators & Tools",
    descGu: "ઉંમર, GSEB ગ્રેડ, લોન EMI, પગાર/DA અને નિવૃત્તિ ગણતરી",
    descEn: "Age, Grade, EMI, Salary & Retirement web calculators",
    icon: Calculator,
    accent: "bg-orange-50 text-orange-800 border-orange-200",
  },
  {
    href: "/downloads",
    gu: "ડાઉનલોડ સેન્ટર",
    en: "Download Centre",
    descGu: "૧,૫૦૦+ PDF, Excel, Word અને Google Drive ફાઇલો",
    descEn: "Searchable library of 1,500+ PDF, Excel & Drive files",
    icon: Download,
    accent: "bg-slate-100 text-slate-800 border-slate-300",
  },
];

export function HomeClient({
  stats,
  latestPosts,
  featuredCirculars,
  featuredPages,
  widgets,
}: HomeClientProps) {
  const { lang } = usePortal();
  const router = useRouter();
  const [heroSearch, setHeroSearch] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    router.push(q ? `/resources?q=${encodeURIComponent(q)}` : "/resources");
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Announcement Strip (Preserving Original Marquee Spirit cleanly without scrolling distraction) */}
      {widgets.marqueeText && (
        <div className="border-b border-amber-200 bg-amber-50/90">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs sm:text-sm text-amber-950 sm:px-6">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white">
              <Megaphone className="h-3 w-3" />
              {lang === "gu" ? "સંદેશ" : "Note"}
            </span>
            <p className="font-medium leading-snug">{widgets.marqueeText}</p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a192f] via-[#0f2342] to-[#0f766e] px-6 py-10 sm:px-10 sm:py-14 text-white shadow-lg">
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-300/30 bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-100">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              <span>
                {lang === "gu"
                  ? "મૂળ બ્લોગ atuljadav.blogspot.com નું સંપૂર્ણ સંગ્રહિત અને વ્યવસ્થિત પોર્ટલ"
                  : "Complete Digital Portal of atuljadav.blogspot.com (Since 2014)"}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                {lang === "gu"
                  ? "અતુલ જાદવ — ગુજરાત શૈક્ષણિક જ્ઞાન અને શાળા વહીવટ પોર્ટલ"
                  : "Atul Jadav — Gujarat Education & School Administration Portal"}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {lang === "gu"
                  ? "ગુજરાતના શિક્ષકો, આચાર્યો, શાળા વહીવટકર્તાઓ અને વિદ્યાર્થીઓ માટે પરિપત્રો, ગુણોત્સવ માર્ગદર્શન, પગાર-પેન્શન નિયમો, GSEB પરીક્ષા સામગ્રી, એક્સેલ સોફ્ટવેર અને ઉપયોગી કેલ્ક્યુલેટર્સ એક જ સ્થળે."
                  : "A trustworthy Gujarati-first knowledge hub for teachers, school administrators, and students — bringing together circulars, Gunotsav guidelines, GSEB updates, service rules, Excel tools, and calculators."}
              </p>
            </div>

            {/* Prominent Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-col sm:flex-row gap-2.5 rounded-2xl bg-white p-2 shadow-xl"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-700" />
                <input
                  type="search"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={
                    lang === "gu"
                      ? "પરિપત્ર, ગુણોત્સવ, Income Tax, ધોરણ-૧૦ કે કોરા ફોર્મ શોધો..."
                      : "Search circulars, Gunotsav, Income Tax, Std 10, blank forms..."
                  }
                  aria-label="Search portal"
                  className="w-full rounded-xl bg-transparent py-2.5 pl-11 pr-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f2342] px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <span>{lang === "gu" ? "શોધો" : "Search"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Verified Inventory Counts (Real numbers from crawled blog) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div className="text-xl sm:text-2xl font-bold text-amber-300">
                  {stats.totalResources}
                </div>
                <div className="text-xs text-slate-200">
                  {lang === "gu"
                    ? `${stats.postsCount} પોસ્ટ + ${stats.pagesCount} પેજ`
                    : `${stats.postsCount} Posts + ${stats.pagesCount} Pages`}
                </div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div className="text-xl sm:text-2xl font-bold text-teal-300">
                  {stats.downloadsCount.toLocaleString()}
                </div>
                <div className="text-xs text-slate-200">
                  {lang === "gu" ? "ફાઇલો અને ડોક્યુમેન્ટ્સ" : "Indexed Files & Links"}
                </div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div className="text-xl sm:text-2xl font-bold text-white">
                  {stats.circularsCount}
                </div>
                <div className="text-xs text-slate-200">
                  {lang === "gu" ? "પરિપત્ર / નિયમ સંગ્રહ" : "Circular & GR Collections"}
                </div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div className="text-xl sm:text-2xl font-bold text-amber-200">
                  2014–2026
                </div>
                <div className="text-xs text-slate-200">
                  {lang === "gu" ? "નિરંતર શૈક્ષણિક સેવા" : "Continuous Service"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#0f2342]">
              {lang === "gu" ? "મુખ્ય શૈક્ષણિક વિભાગો" : "Explore Portal Sections"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "gu"
                ? "મૂળ બ્લોગની તમામ સામગ્રીને વિષય મુજબ સરળ વિભાગોમાં ગોઠવેલ છે."
                : "All original blog content organized into clear topic hubs."}
            </p>
          </div>
          <Link
            href="/resources"
            className="text-sm font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            {lang === "gu" ? "તમામ ૧૭૩ લેખો જુઓ" : "Browse All 173 Items"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.href}
                href={cat.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md"
              >
                <div
                  className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${cat.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#0f2342] group-hover:text-teal-700">
                  {lang === "gu" ? cat.gu : cat.en}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {lang === "gu" ? cat.descGu : cat.descEn}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Updates from Blog */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#0f2342]">
              {lang === "gu" ? "તાજેતરના અપડેટ્સ અને પોસ્ટ્સ" : "Latest Blog Updates"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "gu"
                ? "મૂળ બ્લોગ પર પ્રકાશિત થયેલ નવીનતમ પોસ્ટ્સ (૨૦૨૫–૨૦૨૬)"
                : "Most recent posts migrated from atuljadav.blogspot.com"}
            </p>
          </div>
          <Link
            href="/resources"
            className="text-sm font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            {lang === "gu" ? "બધી પોસ્ટ્સ" : "View All Posts"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <ResourceCard key={post.slug} item={post} />
          ))}
        </div>
      </section>

      {/* Quick-Access Tools + Important Circulars Split */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Featured Circulars & Rules */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "મહત્વપૂર્ણ પરિપત્રો અને નિયમો"
                  : "Important Circulars & Rules"}
              </h2>
              <Link
                href="/circulars"
                className="text-xs sm:text-sm font-semibold text-teal-700 hover:underline"
              >
                {lang === "gu" ? "તમામ પરિપત્રો →" : "All Circulars →"}
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {featuredCirculars.map((c) => (
                <div
                  key={c.slug}
                  className="py-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/resources/${c.slug}`}
                      className="text-sm font-semibold text-[#0f2342] hover:text-teal-700 hover:underline line-clamp-2"
                    >
                      {c.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {c.published.slice(0, 10)} •{" "}
                      {c.attachments.length}{" "}
                      {lang === "gu" ? "દસ્તાવેજ લિંક" : "document links"}
                    </p>
                  </div>
                  <Link
                    href={`/resources/${c.slug}`}
                    className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {lang === "gu" ? "ખોલો" : "View"}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Quick-Access Calculators & Tools */}
          <div className="lg:col-span-5 rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/70 to-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-1 text-xs font-bold text-white">
                <Calculator className="h-3.5 w-3.5" />
                {lang === "gu" ? "ઇન્ટરેક્ટિવ સાધનો" : "Quick-Access Tools"}
              </div>
              <h2 className="text-xl font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "શાળા અને શિક્ષક ઉપયોગી કેલ્ક્યુલેટર્સ"
                  : "School & Teacher Calculators"}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {lang === "gu"
                  ? "બ્લોગના ઉપયોગી એક્સેલ સાધનો પર આધારિત ઝડપી ઓનલાઇન ગણતરીઓ — સ્પષ્ટ સૂત્રો અને ધારણાઓ સાથે."
                  : "Fast web calculators inspired by the blog's Excel utilities — with transparent formulas and assumptions."}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/calculators#age"
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-semibold text-[#0f2342] hover:border-teal-500"
                  >
                    <span>
                      {lang === "gu"
                        ? "૧. ઉંમર ગણન યંત્ર (Age Calculator)"
                        : "1. Age & Admission Cut-off Calculator"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-teal-700" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/calculators#grade"
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-semibold text-[#0f2342] hover:border-teal-500"
                  >
                    <span>
                      {lang === "gu"
                        ? "૨. GSEB ટકાવારી અને ગ્રેડ કેલ્ક્યુલેટર"
                        : "2. GSEB Grade & Percentage Calculator"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-teal-700" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/calculators#emi"
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-semibold text-[#0f2342] hover:border-teal-500"
                  >
                    <span>
                      {lang === "gu"
                        ? "૩. લોન અને EMI વ્યાજ કેલ્ક્યુલેટર"
                        : "3. Loan & EMI Interest Calculator"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-teal-700" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/calculators#salary"
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-semibold text-[#0f2342] hover:border-teal-500"
                  >
                    <span>
                      {lang === "gu"
                        ? "૪. પગાર-DA અને નિવૃત્તિ તારીખ ગણતરી"
                        : "4. Salary/DA & Retirement Date Planner"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-teal-700" />
                  </Link>
                </li>
              </ul>
            </div>

            <Link
              href="/calculators"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#0f2342] px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
            >
              {lang === "gu"
                ? "બધા કેલ્ક્યુલેટર્સ અને એક્સેલ સોફ્ટવેર જુઓ"
                : "Open All Calculators & Excel Tools"}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Static Resource Pages */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#0f2342]">
              {lang === "gu"
                ? "લોકપ્રિય અને મુખ્ય માર્ગદર્શિકા પેજ"
                : "Featured Reference Guides & Documents"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "gu"
                ? "બ્લોગના સૌથી વધુ ઉપયોગી મુખ્ય મેનુ પેજીસ (ગુણોત્સવ, GSEB, કોરા ફોર્મ, પરિણામ, ધોરણ-૧૦)"
                : "High-utility static pages preserved from the original blog navigation"}
            </p>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featuredPages.map((p) => (
            <ResourceCard key={p.slug} item={p} />
          ))}
        </div>
      </section>

      {/* Curated Useful Websites & External Links */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-[#0f2342] flex items-center gap-2">
                <Video className="h-5 w-5 text-teal-700" />
                {lang === "gu"
                  ? "મહત્વપૂર્ણ દસ્તાવેજો અને ઉપયોગી લિંક્સ (બ્લોગ સાઇડબાર)"
                  : "Useful Documents & External Portals (Blog Sidebar)"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {lang === "gu"
                  ? "મૂળ બ્લોગના 'Useful Websites' અને 'ઉપયોગી વેબસાઇટ' વિભાગમાંથી સંકલિત"
                  : "Preserved directly from the blog's sidebar resource lists"}
              </p>
            </div>
            <Link
              href="/videos"
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
              {lang === "gu" ? "તમામ લિંક્સ જુઓ →" : "View All External Links →"}
            </Link>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {widgets.usefulWebsitesHighlight.map((w, idx) => (
              <a
                key={idx}
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0f2342] hover:border-teal-500 hover:bg-teal-50/60 transition-colors"
              >
                <span className="line-clamp-1">{w.text}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-teal-700" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
