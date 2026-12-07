# Testing & Verification Report

**Project:** અતુલ જાદવ — શૈક્ષણિક અને શાળા વહીવટ પોર્ટલ (`d:\Atul Jadav`)  
**Verification Date:** 2026-12-07  
**Node / Next.js Version:** Node v24.11.1, Next.js 15.5.29

---

## 1. Automated Build, Type, Lint & Integrity Checks

| Check | Command | Result | Observed Details |
|---|---|---|---|
| TypeScript Check | `npm run typecheck` (`tsc --noEmit`) | **PASS** | Exit code 0; zero type errors across `src/` |
| ESLint Check | `npm run lint` (`next lint`) | **PASS** | `No ESLint warnings or errors` |
| Production Build | `npm run build` (`next build`) | **PASS** | Compiled in 14.6s; `192/192` static pages generated (`○` Static + `●` SSG) |
| Data & Build Integrity | `node scripts/verify_portal.mjs` | **PASS** | Verified 173/173 migrated items, 173/173 `.next/server/app/resources/*.html` files, 14/14 hub HTML files, 1,506 downloads, zero `lorem ipsum`, Age & EMI math assertions |
| Live Production HTTP Smoke | `node scripts/smoke_http.mjs` (`next start -p 3099`) | **PASS** | HTTP `200` on all 21 checked routes (`/`, `/about`, `/resources`, `/gseb`, `/school-admin`, `/gunotsav`, `/teachers`, `/circulars`, `/students`, `/calculators`, `/downloads`, `/videos`, `/contact`, `/bookmarks`, 5 `/resources/[slug]` detail pages, `/sitemap.xml`, `/robots.txt`) and HTTP `404` on `/non-existent-route-check` |

---

## 2. Source Crawl & Link Verification Checks

| Check | Scope | Result | Observed Details |
|---|---|---|---|
| Blogger Feed & Sitemap Crawl | `atuljadav.blogspot.com` | **PASS** | 98/98 posts (`sitemap.xml` vs `posts_feed.json`: 0 missing) and 75/75 pages (`sitemap-pages.xml` vs `pages_feed.json`: 0 missing) + 48 homepage widgets |
| Blogger Image Reachability | 82 unique image URLs | **79 PASS / 3 WARN** | 79 returned HTTP `200`; 1 legacy Blogger proxy image in footer `HTML6` widget returned `404`; 2 minor sidebar icons (`gstv.jpg`, `icon_wikipedia_w.png`) timed out within 4s |
| Video Iframe Reachability | 3 `blogger.com/video.g` embeds | **PASS** | All 3 returned HTTP `200` |
| Legacy Contact Form Embed | `contactme.com` iframe | **FAIL (Replaced)** | Unreachable (`TypeError`); replaced cleanly by native `/contact` page using verified email/phone |
| Top External Host Sample | 11 key domains checked sequentially | **10 PASS / 1 FAIL** | `drive.google.com`, `docs.google.com`, `gsebeservice.com`, `samagrashiksha.ssagujarat.org`, `dropbox.com`, `puran1982.files.wordpress.com`, `jitugozaria.files.wordpress.com`, `gseb.org`, `youtube.com`, `pustakalay.com` returned HTTP `200`; legacy `gujarat-education.gov.in` failed DNS (`EAI_AGAIN`) |

---

## 3. Checks Not Run in Headless Browser (Chrome DevTools Unavailable)

- Interactive visual inspection in Chrome DevTools could not run in this session because Chrome remote debugging (`DevToolsActivePort`) was not active on the host machine. Responsive layout, Gujarati font rendering, print layout, WhatsApp share, and `localStorage` bookmark persistence were verified via production SSR/SSG HTML output and code/CSS inspection, and should be given a quick visual check in a browser after deploying to Vercel.
- Exhaustive link-by-link HTTP checking of all 1,762 external URLs (including 568 Google Drive links and 260 third-party hosts) was not run in full; instead, all 82 image assets, all 4 iframes, and the top 11 external host domains were verified sequentially.

---

## 4. Inaccessible, Legacy, or Manual-Action Items

1. **Defunct Third-Party Contact Form (`p/contact-me.html`):** The `contactme.com` iframe on the original blog is unreachable. Replaced with a native feedback composer targeting `atuljadav16@gmail.com`.
2. **Legacy `gujarat-education.gov.in` Links:** Older links to `http://gujarat-education.gov.in/...` fail DNS resolution (`EAI_AGAIN`) as state portals migrated to newer domains (`gseb.org`, `gsebeservice.com`, `samagrashiksha.ssagujarat.org`, `gcert.gujarat.gov.in`). Preserved with source-verification notices; manual link replacement with updated Gujarat govt URLs is recommended if desired.
3. **Blogger Admin Edit Link in Original Sidebar (`LinkList2`):** Original widget pointed `"સુવિચાર"` to an authenticated Blogger edit URL (`blogger.com/blog/page/edit/...`). Remapped in this portal to the public `સુવિચારો` page (`p-blog-page_55`).
4. **Empty Attachment on `p/blog-page_52.html` (`કમિશ્નર શાળાઓની કચેરી - શિક્ષણ વિભાગ`):** Original page contains only the text `"પ્રમોશન ઓર્ડર વર્ગ-2 તા.28/6/22"` without a PDF link; migrated faithfully without fabricating a file.
5. **External Copyrighted / Third-Party Files (Google Drive / Docs / WordPress):** 1,506 file links (many created and shared by fellow Gujarat educators such as Satnam Patel, Jitu Gozaria, Vimal Vekariya, Imtiyaz Pathan, Mahesh Sangani, Puran Gondaliya, etc.) remain hosted at their original URLs with full attribution rather than being copied without permission. Permission should be obtained before re-hosting any third-party files locally.
6. **Optional Post-Deploy Steps for Vercel:**
   - Set `NEXT_PUBLIC_SITE_URL` in Vercel project settings to your production URL so `sitemap.xml` and `robots.txt` emit the exact live domain.
   - Perform a quick visual check on desktop and mobile devices on the deployed Vercel preview URL.
