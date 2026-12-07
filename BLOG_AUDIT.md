# Blog Audit Report — `https://atuljadav.blogspot.com/`

**Audit Date:** 2026-12-07  
**Target Website:** `https://atuljadav.blogspot.com/`  
**Feed Endpoints Inspected:**
- Homepage HTML (`https://atuljadav.blogspot.com/`)
- Posts Sitemap (`https://atuljadav.blogspot.com/sitemap.xml`)
- Pages Sitemap (`https://atuljadav.blogspot.com/sitemap-pages.xml`)
- Blogger Posts Atom/JSON Feed (`https://atuljadav.blogspot.com/feeds/posts/default?alt=json&max-results=150&start-index=1`)
- Blogger Pages Atom/JSON Feed (`https://atuljadav.blogspot.com/feeds/pages/default?alt=json&max-results=150&start-index=1`)
- Blogger Author Profile (`https://www.blogger.com/profile/03079860018556951123`)

---

## 1. Site Overview & Verified Identity

- **Blog Title:** `અતુલ જાદવ` (Atul Jadav)
- **Blog Subtitle:** `Mo- 9879040225`
- **Author Name:** `Atul Jadav` (active on Blogger since September 2014)
- **Public Contact Details Verified on Blog:**
  - Mobile: `9879040225` (in header subtitle & `CONTACT ME` page title)
  - Email: `atuljadav16@gmail.com` (in `CONTACT ME` page title)
  - Facebook: `https://www.facebook.com/atul.jadav.3?fref=ts&ref=br_tf` (`Meet Me On` sidebar widget)
- **Verified Career / School Context on Blog (`મારી શાળા` & regional pages):**
  - Video on `મારી શાળા` (`https://atuljadav.blogspot.com/p/blog-page_16.html`): *"મારી શૈક્ષણિક કારકિર્દીના 33 વર્ષ પૂર્ણ થતાં નિવૃતિ વેળાની ક્ષણો"* and *"શૈક્ષણિક વ્યાખ્યાનમાળા-સરસ્વતી વિધ્યાલય-ભચાઉ ખાતે"*.
  - Regional focus reflected across blog pages/posts: Kutch district, Vagad, and Bhachau–Rapar (`ચાણક્ય શાળા વિકાસ સંકુલ - ભચાઉ / રાપર`, `કચ્છ કોર્નર`, `કચ્છ પ્રવાસન`, `વાગડ ઇ મેગેઝીન`, `E-learning by DEO kutch`, `સમગ્ર કચ્છ જિલ્લા ની શાળાઓની ડિરેક્ટરી`).
- **Original Theme & Layout:** Blogger *Awesome Inc.* theme with top banner (`Header1`), multi-row static page navigation (`PageList1` with 78 entries), marquee announcement ticker (`HTML1`: *"ચાલતી પટ્ટી — ઉજવીએ આઝાદીનો અમૃત મહોત્સવ........... શિક્ષક કભી સાધારણ નહિ હોતા,નિર્માણ ઔર પ્રલય ઉસકી ગોદમે પલતે હૈ -"*), main post stream (`Blog1`), and 40+ sidebar widgets (`Image` banner links, `LinkList1`, `LinkList2`, `BlogArchive1`, Wikipedia search, clock/stats widgets).

---

## 2. Complete Quantitative Crawl Summary

| Source Type | Reported Total | Crawled & Verified | Missing from Feed | Destination in New Portal |
|---|---:|---:|---:|---|
| Blog Posts (`sitemap.xml` / posts feed) | 98 | 98 | 0 | `/resources/[slug]` + filtered section hubs |
| Static Pages (`sitemap-pages.xml` / pages feed) | 75 | 75 | 0 | `/resources/[slug]` + filtered section hubs |
| Homepage `LinkList2` ("Useful Websites") | 17 | 17 | 0 | `/downloads` & `/videos` |
| Homepage `LinkList1` ("ઉપયોગી વેબસાઇટ") | 68 | 68 | 0 | `/videos` & `/downloads` |
| Homepage `Image` Resource Cards | 24 | 24 | 0 | `/videos` (External Portals & Cards) |
| **Total Migrated Posts + Pages** | **173** | **173** | **0** | **100% mapped** |

- **Date Range of Posts & Pages:** September 4, 2014 through November 5, 2026 (`2026/11/9-12.html`).
- **Blogger Labels Used:** Only 1 explicit Blogger label (`પગાર`) was tagged across the 98 posts; the vast majority of organization on the original blog was done manually via **75 static pages** (`PageList1`) and **sidebar link widgets**.
- **Untitled Blogger Posts:** 44 out of 98 posts have an empty Blogger `<title>` field (`""`), with the actual Gujarati title placed inside the post body HTML. In the new portal, titles were cleanly extracted from the body text while preserving `originalTitle` metadata in `CONTENT_INVENTORY.json`.

---

## 3. Content & Domain Breakdown

1. **GSEB & Board Exam Resources (36 items):** `SSC/HSC Exam-2026`, `std-9-11 result`, `GSEB પરિપત્રો`, `પ્રશ્નપત્ર પરિરૂપ`, `પ્રશ્નબેંક 24-25`, `પ્રશ્નબેંક 24- Hall tictet`, `ઓપન સ્કૂલ: 23-24`, `ધો.10 Basic-Standard Maths`, `શાળાકીય પ્રવૃતિ કેલેન્ડર : 26-27`, `વર્ગ બઢતી`, `પરિણામ` result software links.
2. **Government Circulars, GRs & Rules (45+ items):** `પરીપત્રો`, `પરિપત્ર-ઠરાવો નું સંકલન 1/4/23 થી 31/3/24`, `નાણા વિભાગના ઠરાવો`, `Govt.Rules`, `ગુજરાત મુલ્કી સેવા GCSR નિયમોની બુક`, `ગુજરાત તિજોરી નિયમ-2000`, `કમિશ્નર શાળાઓની કચેરી - શિક્ષણ વિભાગ`, `રજા અંગેના પરિપત્રો`, `ફિક્સ પે - બધા જી.આર`, `L.C/GR`, `979 સરકારી પરિપત્રો અને ઠરાવો (1962-2019)`, `100+ કાયદાઓ ની મીની લાયબ્રેરી`.
3. **School Administration & Registers (25+ items):** `શાળા દફ્તર`, `શાળા ઉપયોગી ફાઈલ`, `S.M.D.C`, `વર્ગ રજીસ્ટર`, `કોરા ફોર્મ` (85 blank forms), `PFMS`, `ફાયર સેફ્ટી`, `E-GR`, `શાળા સમય`, `મહેકમ`, `માસિક કામગીરી`, `આચાર્યની ફરજો`, `ક્લાર્ક ની ફરજો`, `પટાવાળા ની ફરજો`, `ચાણક્ય શાળા વિકાસ સંકુલ - ભચાઉ / રાપર`.
4. **Gunotsav & Shala Siddhi (2 dedicated pages + 16 sub-resources):** `ગુણોત્સવ માધ્યમિક` (circular 24/12/24, guideline 24-25, samjuti 24-25, new grade system, checklist 24-25, Google Form link, primary guideline, upload book, learning outcomes 9-12, School Development Plan 1 & 2, baseline physical/academic assessments, Disaster Management Plan, and full preparation checklist) + `શાળા સિદ્ધી માર્ગદર્શિકા`.
5. **Teacher & Staff Corner (45+ items):** `પેન્શન-NPS માર્ગદર્શન`, `પેન્શનર હયાતી ની ખરાઈ`, `INCOME TAX 26-27`, `TA/DA માર્ગદર્શન`, `DA-મુસાફરી ભત્થુ`, `LTC`, `તબીબી સારવાર-મેડિકલ બિલ`, `સેવાપોથી`, `શિક્ષણ ખાતાકીય પરીક્ષા`, `કર્મયોગી પોર્ટલ`, `CCC / CCC+`, `આચાર્ય પગાર બાંધણી`, `શિક્ષકની ફરજો`, `ધો.૯ થી ૧૨ તાસ ફાળવણી`, `ગ્રાન્ટેડ રાજીનામું`, `શિક્ષણ સહાયક રાજીનામું`, `શ્રેયાન યાદી`.
6. **Student Corner (31+ items):** `ધોરણ-૯` (54 links), `ધોરણ-૧૦` (144 links), `ધોરણ-૧૧` (33 links), `ધોરણ-૧૨` (72 links), `પાઠ્યપુસ્તકો - વોકેશનલ અને રેગ્યુલર`, `સ્વ-અધ્યયન પોથી 25-26`, `જ્ઞાનસેતુ-પાઠ્યપુસ્તક`, `12 Sci Group A - B Ready reckoner`, `ધોરણ 12 વિજ્ઞાન પ્રવાહ પછી`, `કારકિર્દી માર્ગદર્શન`, `વિદેશ અભ્યાસ`, `સ્પર્ધાત્મક પરીક્ષા`, `વિજ્ઞાન મેળો: 26-27`, `પુસ્તકો ડાઉનલોડ કરો` (131 links).
7. **Tools, Excel Sheets & Software (26+ items):** `Software` (55 links: result analysis, timetable, E-GR, GPF, library register, salary slip, pension case, supervision), `Excel Sheets` (22 links: salary slip, age calculator, lifetime calendar, 6th Pay arrears, gratuity, loan EMI, teacher timetable/workload), `પરિણામ` (24 links), `INCOME TAX 26-27`, `ફોટો રિસાઈઝ`, `Font`.
8. **Videos, Audio & External Portals (45+ items + 96 widget links):** `વહીવટી વિડીયો`, `બ્લોગ વિડિયો`, `Science Video`, `Maths Video`, `BEST VIDEO`, `પ્રાર્થના ગીત MP3` (35 tracks), `ઉપયોગી ૮૦ વેબસાઈટૉ` (86 links in table), `સરકારી વિભાગોની વેબસાઇટ` (84 links in table), `News Papers`, `શૈક્ષણિક બ્લોગ`, `ગુજરાતી વેબ-જગત`.

---

## 4. Technical & Link Health Audit Findings

1. **Image Assets (82 unique URLs):**
   - 79 / 82 returned HTTP `200 OK` (primarily `blogger.googleusercontent.com`).
   - 1 legacy Blogger proxy image in footer `HTML6` widget returned `404`.
   - 2 minor widget icons (`gstv.jpg`, `icon_wikipedia_w.png`) timed out under parallel check; non-content icons are replaced by crisp SVG/Lucide icons in the portal.
2. **Defunct Third-Party Embeds:**
   - `CONTACT ME` (`https://atuljadav.blogspot.com/p/contact-me.html`) embeds `http://contactme.com/5407c26767259f000200a3d5/embed`, which is unreachable/defunct. Replaced by a native accessible `/contact` page displaying the verified phone (`9879040225`), email (`atuljadav16@gmail.com`), Facebook link, and a static feedback composer.
   - 3 legacy 2014–2015 posts (`2014/09/blog-post_11.html`, `2014/09/blog-post_65.html`, `2015/04/blog-post_64.html`) use `https://www.blogger.com/video.g?token=...` iframes (all returned HTTP `200` and are preserved with fallback links to the original post).
3. **Admin Edit URL Leak in Sidebar Widget:**
   - `LinkList2` ("Useful Websites") contained a Blogger admin edit URL (`https://www.blogger.com/blog/page/edit/1433393626284773444/1543794690196737330`) labeled `"સુવિચાર"`. In the migrated portal, this was corrected to point to the public `સુવિચારો` page (`https://atuljadav.blogspot.com/p/blog-page_55.html` / `/resources/p-blog-page_55`).
4. **Legacy Government Subdomain Warning:**
   - Older links referencing `http://gujarat-education.gov.in/...` failed DNS lookup (`EAI_AGAIN`) as Gujarat Education portals have moved to newer domains (`gseb.org`, `gsebeservice.com`, `samagrashiksha.ssagujarat.org`, `gcert.gujarat.gov.in`). These links are preserved for historical reference and clearly flagged with a source-verification notice.
5. **External Document Hosting (`drive.google.com` & `docs.google.com`):**
   - 568+ Google Drive links and 66 Google Sheets/Docs links are hosted externally by original creators (Atul Jadav, Satnam Patel, Jitu Gozaria, Vimal Vekariya, Imtiyaz Pathan, Mahesh Sangani, etc.). Rather than downloading and re-hosting third-party copyrighted/attributed spreadsheets without permission, the portal preserves the exact verified URLs, attributes the original contributors as listed on the blog, and provides direct open/preview actions.
6. **Sparse Content Page:**
   - `કમિશ્નર શાળાઓની કચેરી -શિક્ષણ વિભાગ` (`p/blog-page_52.html`) contains only the text `"પ્રમોશન ઓર્ડર વર્ગ-2 તા.28/6/22"` with no attached PDF/Drive link on the original Blogger page. Migrated faithfully without fabricating a PDF.
7. **Legacy MS Word Markup Clutter:**
   - Multiple 2014–2020 pages contained pasted MS Word XML (`Normal 0 false false false EN-US X-NONE GU`, `<o:p>`, inline font tags). Cleaned during migration while keeping 100% of the Gujarati text, tables, and hyperlinks intact.
