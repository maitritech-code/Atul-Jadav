"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  Globe,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";

const PRIMARY_NAV = [
  { href: "/", gu: "મુખ્ય પૃષ્ઠ", en: "Home" },
  { href: "/resources", gu: "તમામ સાહિત્ય", en: "All Resources" },
  { href: "/gseb", gu: "GSEB / બોર્ડ", en: "GSEB & Board" },
  { href: "/circulars", gu: "પરિપત્રો", en: "Circulars" },
  { href: "/school-admin", gu: "શાળા વહીવટ", en: "School Admin" },
  { href: "/gunotsav", gu: "ગુણોત્સવ", en: "Gunotsav" },
  { href: "/teachers", gu: "શિક્ષક કોર્નર", en: "Teachers" },
  { href: "/students", gu: "વિદ્યાર્થી", en: "Students" },
  { href: "/calculators", gu: "કેલ્ક્યુલેટર્સ", en: "Calculators" },
  { href: "/downloads", gu: "ડાઉનલોડ", en: "Downloads" },
];

const MORE_NAV = [
  { href: "/videos", gu: "વિડિયો અને ઉપયોગી લિંક્સ", en: "Videos & External Links" },
  { href: "/about", gu: "અતુલ જાદવ સર (પરિચય)", en: "About Atul Jadav Sir" },
  { href: "/contact", gu: "સંપર્ક અને પ્રતિભાવ", en: "Contact & Feedback" },
  { href: "/bookmarks", gu: "સાચવેલ સામગ્રી (Bookmarks)", en: "Saved Bookmarks" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, toggleLang, bookmarks } = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-xs no-print">
      {/* Top Authority & Utility Bar */}
      <div className="bg-[#0f2342] text-slate-100 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              {lang === "gu"
                ? "ગુજરાત શૈક્ષણિક જ્ઞાન અને શાળા વહીવટ પોર્ટલ"
                : "Gujarat Educational Knowledge & School Administration Portal"}
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <a
              href="https://atuljadav.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline text-slate-200 hover:text-teal-300 underline decoration-slate-500 underline-offset-2"
            >
              {lang === "gu"
                ? "મૂળ બ્લોગ: atuljadav.blogspot.com"
                : "Original Blog: atuljadav.blogspot.com"}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:9879040225"
              className="hidden sm:inline-flex items-center gap-1 text-slate-200 hover:text-white"
            >
              <Phone className="h-3 w-3 text-teal-400" />
              <span>Mo: 9879040225</span>
            </a>
            <Link
              href="/bookmarks"
              className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-slate-100 hover:bg-white/20 transition-colors"
              aria-label={lang === "gu" ? "સાચવેલ સામગ્રી" : "Saved Bookmarks"}
            >
              <Bookmark className="h-3 w-3 text-amber-300" />
              <span>{lang === "gu" ? "સાચવેલ" : "Saved"}</span>
              <span className="rounded-full bg-teal-600 px-1.5 text-[10px] font-bold text-white">
                {bookmarks.length}
              </span>
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded border border-teal-400/40 bg-teal-900/50 px-2 py-0.5 font-medium text-teal-100 hover:bg-teal-800/70 transition-colors cursor-pointer"
              aria-label="Switch interface language"
            >
              <Globe className="h-3 w-3" />
              <span>{lang === "gu" ? "EN" : "ગુજરાતી"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Brand + Search Shortcut */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f2342] to-[#0f766e] text-white shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#0f2342] group-hover:text-teal-700 transition-colors">
                {lang === "gu" ? "અતુલ જાદવ" : "Atul Jadav"}
              </span>
              <span className="hidden sm:inline-block rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                {lang === "gu" ? "શૈક્ષણિક પોર્ટલ" : "Education Portal"}
              </span>
            </div>
            <p className="text-xs text-slate-600">
              {lang === "gu"
                ? "શિક્ષકો, આચાર્યો અને વિદ્યાર્થીઓ માટે વિશ્વસનીય માર્ગદર્શન (૨૦૧૪ થી)"
                : "Trusted guidance for Gujarat teachers, principals & students (Since 2014)"}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/resources"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-600 hover:border-teal-600 hover:bg-white hover:text-[#0f2342] transition-colors"
          >
            <Search className="h-4 w-4 text-teal-700" />
            <span>
              {lang === "gu"
                ? "પરિપત્ર, ફોર્મ કે વિષય શોધો..."
                : "Search circulars, forms, resources..."}
            </span>
          </Link>
          <Link
            href="/about"
            className="hidden lg:inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0f2342]"
          >
            {lang === "gu" ? "પરિચય" : "About"}
          </Link>
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center rounded-lg bg-[#0f2342] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#163059] transition-colors"
          >
            {lang === "gu" ? "સંપર્ક" : "Contact"}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Bar */}
      <nav
        aria-label="Main Navigation"
        className="hidden lg:block border-t border-slate-100 bg-slate-50/70"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <ul className="flex flex-wrap items-center gap-1 py-1.5">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`inline-flex items-center rounded-md px-2.5 py-1.5 text-[13px] font-semibold transition-colors ${
                      active
                        ? "bg-[#0f2342] text-white shadow-xs"
                        : "text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                    }`}
                  >
                    {lang === "gu" ? item.gu : item.en}
                  </Link>
                </li>
              );
            })}

            {/* More Dropdown */}
            <li className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                onBlur={() => setTimeout(() => setMoreOpen(false), 160)}
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[13px] font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 cursor-pointer"
                aria-expanded={moreOpen}
              >
                <span>{lang === "gu" ? "વધુ વિભાગો" : "More"}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {moreOpen && (
                <div className="absolute left-0 top-full mt-1 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg z-50">
                  {MORE_NAV.map((m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                    >
                      {lang === "gu" ? m.gu : m.en}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden max-h-[75vh] overflow-y-auto"
        >
          <Link
            href="/resources"
            onClick={() => setMobileOpen(false)}
            className="mb-3 flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-600"
          >
            <Search className="h-4 w-4 text-teal-700" />
            <span>
              {lang === "gu" ? "તમામ સાહિત્ય શોધો..." : "Search all resources..."}
            </span>
          </Link>
          <div className="grid grid-cols-2 gap-1.5">
            {[...PRIMARY_NAV, ...MORE_NAV].map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-[#0f2342] text-white"
                      : "bg-slate-50 text-slate-800 hover:bg-teal-50"
                  }`}
                >
                  {lang === "gu" ? item.gu : item.en}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
