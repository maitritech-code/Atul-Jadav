import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Video,
} from "lucide-react";
import { getPortalStats, getResourceBySlug } from "@/lib/data";
import { PortalBreadcrumbs } from "@/components/PortalBreadcrumbs";

export const metadata: Metadata = {
  title: "અતુલ જાદવ સર — પરિચય અને શૈક્ષણિક સેવા | About Atul Jadav Sir",
  description:
    "અતુલ જાદવ સર અને તેમના સપ્ટેમ્બર ૨૦૧૪ થી કાર્યરત શૈક્ષણિક બ્લોગ (atuljadav.blogspot.com) અંગે ચકાસાયેલ માહિતી અને શૈક્ષણિક યોગદાન.",
};

export default function AboutPage() {
  const stats = getPortalStats();
  const mySchoolPage = getResourceBySlug("p-blog-page_16");
  const kutchSvsPage = getResourceBySlug("p-blog-page_18");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
      <PortalBreadcrumbs
        items={[
          { labelGu: "અતુલ જાદવ સર (પરિચય)", labelEn: "About Atul Jadav Sir" },
        ]}
      />

      {/* Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-10 text-white shadow-md">
        <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200 mb-3">
          ચકાસાયેલ બ્લોગ માહિતી (Verified from atuljadav.blogspot.com)
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold">
          અતુલ જાદવ (Atul Jadav) — શૈક્ષણિક સેવા અને પોર્ટલ પરિચય
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-200 leading-relaxed">
          સપ્ટેમ્બર ૨૦૧૪ થી ગુજરાતના શિક્ષકો, આચાર્યો, શાળા વહીવટકર્તાઓ અને વિદ્યાર્થીઓને ઉપયોગી માહિતી, પરિપત્રો, એક્સેલ સોફ્ટવેર અને અભ્યાસ સામગ્રી સરળતાથી મળી રહે તે હેતુથી{" "}
          <a
            href="https://atuljadav.blogspot.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-amber-200 hover:text-white"
          >
            atuljadav.blogspot.com
          </a>{" "}
          બ્લોગનું નિર્માણ અને સંચાલન કરવામાં આવેલ છે.
        </p>
      </div>

      {/* Strictly Verified Facts Only */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-[#0f2342] flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-teal-700" />
            બ્લોગ પર નોંધાયેલ શૈક્ષણિક પરિચય
          </h2>
          <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-teal-600 shrink-0" />
              <span>
                <strong>૩૩ વર્ષની શૈક્ષણિક કારકિર્દી:</strong> મૂળ બ્લોગના{" "}
                <Link
                  href="/resources/p-blog-page_16"
                  className="font-semibold text-teal-700 hover:underline"
                >
                  &ldquo;મારી શાળા&rdquo;
                </Link>{" "}
                પૃષ્ઠ પર પ્રકાશિત વિડિયો મુજબ <em>&ldquo;મારી શૈક્ષણિક કારકિર્દીના 33 વર્ષ પૂર્ણ થતાં નિવૃતિ વેળાની ક્ષણો&rdquo;</em> અને <em>&ldquo;શૈક્ષણિક વ્યાખ્યાનમાળા - સરસ્વતી વિદ્યાલય - ભચાઉ ખાતે&rdquo;</em> નો ઉલ્લેખ છે.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-teal-600 shrink-0" />
              <span>
                <strong>કચ્છ અને વાગડ શૈક્ષણિક ક્ષેત્ર સાથે જોડાણ:</strong> બ્લોગ પર{" "}
                {kutchSvsPage ? (
                  <Link
                    href={`/resources/${kutchSvsPage.slug}`}
                    className="font-semibold text-teal-700 hover:underline"
                  >
                    ચાણક્ય શાળા વિકાસ સંકુલ - ભચાઉ / રાપર
                  </Link>
                ) : (
                  "ચાણક્ય શાળા વિકાસ સંકુલ - ભચાઉ / રાપર"
                )}
                , કચ્છ કોર્નર, કચ્છ પ્રવાસન, વાગડ ઇ-મેગેઝીન, E-learning by DEO Kutch અને સમગ્ર કચ્છ જિલ્લાની શાળાઓની ડિરેક્ટરી જેવી વિશેષ સામગ્રી સંકલિત છે.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-teal-600 shrink-0" />
              <span>
                <strong>બ્લોગ પ્રવૃત્તિ (૨૦૧૪ – ૨૦૨૬):</strong> સપ્ટેમ્બર ૨૦૧૪ થી નવેમ્બર ૨૦૨૬ સુધીમાં કુલ{" "}
                <strong>{stats.postsCount} બ્લોગ પોસ્ટ્સ</strong> અને{" "}
                <strong>{stats.pagesCount} સ્થાયી વિભાગીય પેજીસ</strong> સહિત{" "}
                <strong>{stats.downloadsCount.toLocaleString()}+</strong> ઉપયોગી દસ્તાવેજ/વિડિયો લિંક્સ એકત્રિત કરેલ છે.
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-xl font-bold text-[#0f2342] flex items-center gap-2">
            <MapPin className="h-5 w-5 text-teal-700" />
            જાહેર સંપર્ક વિગતો (બ્લોગ પર પ્રકાશિત)
          </h2>
          <div className="space-y-3 text-sm text-slate-700">
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-teal-700 shrink-0" />
              <span>
                મોબાઇલ:{" "}
                <a
                  href="tel:9879040225"
                  className="font-semibold text-[#0f2342] hover:text-teal-700"
                >
                  9879040225
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-teal-700 shrink-0" />
              <span>
                ઈમેઇલ:{" "}
                <a
                  href="mailto:atuljadav16@gmail.com"
                  className="font-semibold text-[#0f2342] hover:text-teal-700"
                >
                  atuljadav16@gmail.com
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <ExternalLink className="h-4 w-4 text-teal-700 shrink-0" />
              <a
                href="https://www.facebook.com/atul.jadav.3?fref=ts&ref=br_tf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-700 hover:underline"
              >
                Facebook પ્રોફાઇલ (Meet Me On)
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <ExternalLink className="h-4 w-4 text-teal-700 shrink-0" />
              <a
                href="https://www.blogger.com/profile/03079860018556951123"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-700 hover:underline"
              >
                Blogger Author Profile (Atul Jadav)
              </a>
            </p>
          </div>

          {mySchoolPage && mySchoolPage.attachments.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <h3 className="text-sm font-bold text-[#0f2342] flex items-center gap-1.5">
                <Video className="h-4 w-4 text-amber-600" />
                &ldquo;મારી શાળા&rdquo; પૃષ્ઠ પરના વિડિયો
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {mySchoolPage.attachments.map((att, i) => (
                  <li key={i}>
                    <a
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-teal-700 font-medium hover:underline"
                    >
                      <span>{att.label}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {/* Non-fabrication & Editorial Integrity Notice */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2 text-sm text-slate-700">
        <h2 className="text-base font-bold text-[#0f2342] flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-teal-700" />
          પોર્ટલનું મિશન અને માહિતીની વિશ્વસનીયતા
        </h2>
        <p className="leading-relaxed">
          આ પોર્ટલ અતુલ જાદવ સરના મૂળ બ્લોગનું કોઈ પણ કાલ્પનિક જીવનચરિત્ર કે બિનચકાસાયેલ સત્તાવાર પદવી ઉમેર્યા વિના, બ્લોગમાં ઉપલબ્ધ તમામ શૈક્ષણિક યોગદાન, સહયોગી શિક્ષક મિત્રોના એક્સેલ સોફ્ટવેર (સતનામ પટેલ, જીતુભાઈ ગોઝારીયા, વિમલભાઈ વેકરીયા, પઠાણ ઇમતિયાઝખાન, મહેશ સાંઘાણી, પુરણ ગોંડલીયા, કલ્પેશ ચોટલીયા, નયન પરમાર વગેરેના યોગદાનના શ્રેય સહિત) અને સરકારી પરિપત્રોને સરળ, ઝડપી અને મોબાઇલ-ફ્રેન્ડલી સ્વરૂપમાં રજૂ કરે છે.
        </p>
      </div>
    </div>
  );
}
