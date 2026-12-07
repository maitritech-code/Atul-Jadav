"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Mail, Phone, ShieldCheck } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export function SiteFooter() {
  const { lang } = usePortal();

  return (
    <footer className="border-t border-slate-200 bg-[#0f2342] text-slate-200 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Identity & Attribution */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              {lang === "gu"
                ? "અતુલ જાદવ — શૈક્ષણિક પોર્ટલ"
                : "Atul Jadav — Education Portal"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {lang === "gu"
                ? "ગુજરાતના શિક્ષકો, આચાર્યો, શાળા વહીવટકર્તાઓ અને વિદ્યાર્થીઓની શૈક્ષણિક સેવા માટે સપ્ટેમ્બર ૨૦૧૪ થી કાર્યરત બ્લોગનું વ્યવસ્થિત અને આધુનિક ડિજિટલ સ્વરૂપ."
                : "A structured digital companion preserving and extending Atul Jadav Sir's educational blog active since September 2014 for Gujarat's teachers, principals, and students."}
            </p>
            <a
              href="https://atuljadav.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-teal-200"
            >
              <span>https://atuljadav.blogspot.com/</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Key Sections */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-amber-300">
              {lang === "gu" ? "મુખ્ય વિભાગો" : "Portal Sections"}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/gseb" className="hover:text-white">
                  {lang === "gu" ? "GSEB અને બોર્ડ પરીક્ષા" : "GSEB & Board Updates"}
                </Link>
              </li>
              <li>
                <Link href="/circulars" className="hover:text-white">
                  {lang === "gu" ? "સરકારી પરિપત્રો અને નિયમો" : "Government Circulars"}
                </Link>
              </li>
              <li>
                <Link href="/school-admin" className="hover:text-white">
                  {lang === "gu" ? "શાળા વહીવટ અને દફ્તર" : "School Administration"}
                </Link>
              </li>
              <li>
                <Link href="/gunotsav" className="hover:text-white">
                  {lang === "gu" ? "ગુણોત્સવ અને શાળા સિદ્ધિ" : "Gunotsav & Shala Siddhi"}
                </Link>
              </li>
              <li>
                <Link href="/teachers" className="hover:text-white">
                  {lang === "gu" ? "શિક્ષક કોર્નર" : "Teacher Corner"}
                </Link>
              </li>
              <li>
                <Link href="/students" className="hover:text-white">
                  {lang === "gu" ? "વિદ્યાર્થી કોર્નર" : "Student Corner"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools & Library */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-amber-300">
              {lang === "gu" ? "સાધનો અને લાયબ્રેરી" : "Tools & Library"}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/resources" className="hover:text-white">
                  {lang === "gu" ? "સંપૂર્ણ સાહિત્ય શોધ (૧૭૩ લેખ)" : "Full Archive Search (173 Items)"}
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-white">
                  {lang === "gu" ? "કેલ્ક્યુલેટર અને એક્સેલ સાધનો" : "Calculators & Excel Tools"}
                </Link>
              </li>
              <li>
                <Link href="/downloads" className="hover:text-white">
                  {lang === "gu" ? "ડાઉનલોડ સેન્ટર (૧૫૦૦+ ફાઇલો)" : "Download Centre (1,500+ Files)"}
                </Link>
              </li>
              <li>
                <Link href="/videos" className="hover:text-white">
                  {lang === "gu" ? "વિડિયો અને ઉપયોગી વેબસાઇટ્સ" : "Videos & External Links"}
                </Link>
              </li>
              <li>
                <Link href="/bookmarks" className="hover:text-white">
                  {lang === "gu" ? "સાચવેલ સામગ્રી (Bookmarks)" : "Saved Bookmarks"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
              {lang === "gu" ? "સંપર્ક વિગતો" : "Verified Contact"}
            </h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-400 shrink-0" />
                <a href="tel:9879040225" className="hover:text-white">
                  +91 98790 40225
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-400 shrink-0" />
                <a href="mailto:atuljadav16@gmail.com" className="hover:text-white break-all">
                  atuljadav16@gmail.com
                </a>
              </p>
              <p className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-lg border border-teal-400/40 bg-teal-900/40 px-3 py-1.5 text-xs font-semibold text-teal-200 hover:bg-teal-800/60"
                >
                  {lang === "gu" ? "પ્રતિભાવ મોકલો →" : "Send Feedback →"}
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Accuracy & Source Attribution Notice */}
        <div className="mt-10 rounded-xl border border-slate-700/80 bg-[#0a192f] p-4 text-xs leading-relaxed text-slate-300">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              {lang === "gu"
                ? "સૂચના અને સ્ત્રોત શ્રેય: આ પોર્ટલની તમામ સામગ્રી મૂળ બ્લોગ (atuljadav.blogspot.com) અને તેના સંબંધિત લેખકો/સર્જકોના શ્રેય સાથે રજૂ કરવામાં આવી છે. સરકારી પરિપત્રો, ઠરાવો, પગાર અને પરીક્ષાના નિયમોની વર્તમાન માન્યતા માટે હંમેશા મૂળ સત્તાવાર સરકારી પરિપત્ર કે વિભાગીય વેબસાઇટ ચકાસવી."
                : "Trust & Source Notice: Educational resources are preserved from atuljadav.blogspot.com with attribution to original creators. For current legal validity of Government Resolutions, circulars, pay rules, and exam dates, always verify against the original official document or department portal."}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-800 pt-5 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Atul Jadav Educational Portal (Source:{" "}
            <a
              href="https://atuljadav.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-200"
            >
              atuljadav.blogspot.com
            </a>
            )
          </p>
          <p>
            {lang === "gu"
              ? "ગુજરાતના શિક્ષકો, શાળાઓ અને વિદ્યાર્થીઓને સમર્પિત"
              : "Dedicated to Gujarat's teachers, schools, and students"}
          </p>
        </div>
      </div>
    </footer>
  );
}
