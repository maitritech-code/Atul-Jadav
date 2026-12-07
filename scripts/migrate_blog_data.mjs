import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'data', 'raw');
const OUT_DATA_DIR = path.join(ROOT, 'src', 'data');
fs.mkdirSync(OUT_DATA_DIR, { recursive: true });

const postsData = JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'posts_feed.json'), 'utf8'));
const pagesData = JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'pages_feed.json'), 'utf8'));
const widgetsData = JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'widgets.json'), 'utf8'));

function decodeEntities(str) {
  return str
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripHtml(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * Clean legacy MS Word XML / Blogger inline style clutter while keeping
 * semantic paragraphs, headings, tables, lists, links, images, and safe iframes.
 */
function sanitizeBloggerHtml(rawHtml) {
  let html = rawHtml || '';
  // Remove MS Word conditional comments and XML blocks
  html = html.replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, '');
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/<\/?(?:o:p|w:[^>]+|m:[^>]+|st1:[^>]+|xml)[^>]*>/gi, '');
  // Remove "Normal 0 false false false EN-US X-NONE GU ..." text artifact from pasted Word docs
  html = html.replace(/Normal\s+0\s+false\s+false\s+false\s+[A-Z0-9\-\s]{4,30}/gi, '');
  // Remove script/style tags
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<style[\s\S]*?<\/style>/gi, '');
  // Remove defunct contactme.com iframe
  html = html.replace(/<iframe[^>]*contactme\.com[^>]*>[\s\S]*?<\/iframe>/gi, '');
  // Upgrade http:// links on blogger.googleusercontent.com to https://
  html = html.replace(/http:\/\/blogger\.googleusercontent\.com/gi, 'https://blogger.googleusercontent.com');
  // Strip inline style and class attributes that carry dark/tiny Blogger theme styles or giant Word spans
  html = html.replace(/\s(?:style|class|face|color|size|align|bgcolor|bordercolor|cellpadding|cellspacing|valign)=["'][^"']*["']/gi, '');
  html = html.replace(/\s(?:style|class|face|color|size|align|bgcolor)=[^\s>]+/gi, '');
  // Replace empty spans/fonts
  html = html.replace(/<\/?font[^>]*>/gi, '');
  html = html.replace(/<span[^>]*>\s*<\/span>/gi, '');
  // Rewrite internal Blogger admin edit link for સુવિચાર if encountered
  html = html.replace(
    /https?:\/\/www\.blogger\.com\/blog\/page\/edit\/1433393626284773444\/1543794690196737330/gi,
    'https://atuljadav.blogspot.com/p/blog-page_55.html'
  );
  // Ensure external links open safely in new tab
  html = html.replace(/<a\s+([^>]*href=["']https?:\/\/[^"']+["'][^>]*)>/gi, (m, attrs) => {
    const cleanAttrs = attrs.replace(/\s*target=["'][^"']*["']/gi, '').replace(/\s*rel=["'][^"']*["']/gi, '');
    return `<a ${cleanAttrs} target="_blank" rel="noopener noreferrer">`;
  });
  return html.trim();
}

function classifyFileType(url, text = '') {
  const u = (url || '').toLowerCase();
  const t = (text || '').toLowerCase();
  if (/\.pdf(\?|$)/.test(u)) return 'pdf';
  if (/\.xlsx?(\?|$)/.test(u) || /docs\.google\.com\/spreadsheets/.test(u)) return 'excel';
  if (/\.docx?(\?|$)/.test(u) || /docs\.google\.com\/document/.test(u)) return 'doc';
  if (/\.pptx?(\?|$)|\.pps(\?|$)/.test(u) || /docs\.google\.com\/presentation/.test(u)) return 'ppt';
  if (/\.mp3(\?|$)|\.wav(\?|$)/.test(u)) return 'audio';
  if (/youtube\.com|youtu\.be|blogger\.com\/video\.g|\.mp4(\?|$)/.test(u)) return 'video';
  if (/drive\.google\.com/.test(u)) return 'google-drive';
  if (/docs\.google\.com\/forms/.test(u)) return 'form';
  if (/script\.google\.com/.test(u)) return 'web-tool';
  if (/\.(exe|zip|rar|apk)(\?|$)/.test(u)) return 'software';
  if (/\.(jpg|jpeg|png|gif|webp)(\?|$)/.test(u) || /blogger\.googleusercontent\.com\/img/.test(u)) return 'image';
  if (t.includes('pdf')) return 'pdf';
  if (t.includes('excel') || t.includes('એક્સેલ')) return 'excel';
  return 'webpage';
}

function deriveSlug(entry, type, usedSlugs) {
  const url = (entry.link || []).find(l => l.rel === 'alternate')?.href || '';
  let base = '';
  try {
    const u = new URL(url);
    base = u.pathname
      .replace(/^\/+/, '')
      .replace(/\.html?$/i, '')
      .replace(/[^a-zA-Z0-9/_-]+/g, '-')
      .replace(/\//g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase();
  } catch {
    base = '';
  }
  if (!base) {
    base = `${type}-${(entry.published?.$t || '').slice(0, 10)}`;
  }
  let slug = `${type === 'page' ? 'p' : 'b'}-${base.replace(/^p-/, '')}`;
  let i = 2;
  const orig = slug;
  while (usedSlugs.has(slug)) {
    slug = `${orig}-${i++}`;
  }
  usedSlugs.add(slug);
  return slug;
}

function deriveTitle(rawTitle, plainText, links, url) {
  const t = decodeEntities((rawTitle || '').trim()).replace(/\s+/g, ' ');
  if (t) return t;
  // Clean plainText candidate
  const cleaned = plainText
    .replace(/Normal\s+0\s+false\s+false\s+false\s+[A-Z0-9\-\s]{4,30}/gi, '')
    .trim();
  if (cleaned) {
    // Take first line break, or full cleaned text up to 95 chars (avoid splitting Gujarati abbreviations like સી.સી.સી.)
    const firstLine = cleaned.split(/\n|\r/)[0].trim();
    if (firstLine.length >= 6 && firstLine.length <= 95) return firstLine;
    return firstLine.slice(0, 92).trim() + (firstLine.length > 92 ? '…' : '');
  }
  if (links.length && links[0].text) {
    return links[0].text.slice(0, 88).trim();
  }
  return `બ્લોગ પોસ્ટ (${url.split('/').pop()?.replace('.html', '') || 'Archive'})`;
}

function classifySections(item) {
  const hay = `${item.title} ${item.plainText.slice(0, 800)} ${item.originalUrl} ${item.categories.join(' ')}`.toLowerCase();
  const sections = new Set();

  // Gunotsav & Shala Siddhi
  if (/ગુણોત્સવ|gunotsav|શાળા સિદ્ધી|shala siddhi|બેઝ લાઇન એસેસમેંટ|અધ્યયન નિષ્પતી|શાળા વિકાસ યોજના|ડિઝાસ્ટર મેનેજમેંટ/i.test(hay)) {
    sections.add('gunotsav');
  }
  // GSEB & Board
  if (/gseb|ssc|hsc|બોર્ડ|પ્રશ્નપત્ર|પરિણામ|result|ઓપન સ્કૂલ|open school|પ્રશ્નબેંક|hall tic|વર્ગ બઢતી|basic-standard|9 થી 12|ધોરણ 9 થી 12|તાસ ફાળવણી|કેલેન્ડર|માસવાર|std-9/i.test(hay)) {
    sections.add('gseb');
  }
  // School Administration
  if (/શાળા દફ્તર|શાળા ઉપયોગી|s\.m\.d\.c|smdc|વર્ગ રજીસ્ટર|કોરા ફોર્મ|શાળા સમય|મહેકમ|માસિક કામગીરી|pfms|ફાયર સેફ્ટી|e-gr|આચાર્યની ફરજો|ક્લાર્ક|પટાવાળા|ચાણક્ય શાળા વિકાસ|l\.c\/gr|ડિરેક્ટરી|શાળા પ્રવેશ|રમત ગમત મેદાન|kutch|કચ્છ|વહીવટી ડીક્ષનરી|પાર્થ સારથી/i.test(hay)) {
    sections.add('school-admin');
  }
  // Teacher Corner
  if (/શિક્ષક|આચાર્ય|પગાર|income tax|incone tax|પેન્શન|nps|ta\/da|tada|મુસાફરી ભથ્થુ|મુસાફરી ભત્થુ|da-|ltc|રજા|મેડિકલ|તબીબી|સેવાપોથી|ફિક્સ પે|કર્મયોગી|ccc|સી\.સી\.સી|ખાતાકીય પરીક્ષા|શ્રેયાન|શિક્ષણ સહાયક|ગ્રાન્ટેડ|પ્રવાસી|સતનામ પટેલ|માધ્યમિક સંદેશ|ઓફિસ બંધુ|સલાહ અને માર્ગદર્શન|સેલેરી|વિભાગીય|gpf|gratuity|વહીવટી ડીક્ષનરી/i.test(hay)) {
    sections.add('teachers');
  }
  // Government Circulars & Rules
  if (/પરિપત્ર|પરીપત્ર|ઠરાવ|નિયમ|gcsr|તિજોરી|govt\.rules|નાણા વિભાગ|કમિશ્નર શાળાઓ|કાયદાઓ|l\.c\/gr|મહેકમ|રાજીનામું|ફિક્સ પે|મુક્તિ|સરકારી યોજના/i.test(hay)) {
    sections.add('circulars');
  }
  // Student Corner
  if (/ધોરણ-૯|ધોરણ-૧૦|ધોરણ-૧૧|ધોરણ-૧૨|ધોરણ 12|પાઠ્યપુસ્તક|textbook|cbsc|સ્વ-અધ્યયન|જ્ઞાનસેતુ|પ્રશ્નબેંક|question bank|ready reck|કારકિર્દી|વિદેશ અભ્યાસ|સ્પર્ધાત્મક|વિજ્ઞાન મેળો|ગણિત ગમ્મત|ગણિત મોડેલ|સફારી|english grammer|e-learning|હોમલર્નિંગ|વર્ચુયલ શાળા|ધો\.10|પ્રિલિમ|નાપાસ|પુસ્તકો ડાઉનલોડ|વાગડ ઇ મેગેઝીન|યોગ દિવસ/i.test(hay)) {
    sections.add('students');
  }
  // Calculators & Software Tools
  if (/software|excel|એક્સેલ|કેલ્ક્યુલેટર|calculator|income tax|incone tax|ફોટો રિસાઈઝ|રિસાઇઝર|font|ફોન્ટ|શ્રુતિ|અંતર સારણી|લાઈફ ટાઇમ|પરિણામ.*સૉફ્ટવેર|સૉફ્ટવેર|ટાઈમ ટેબલ|મારી શાળા|ms office|કોમ્પ્યુટર ટીપ્સ|pdf ફાઈલ/i.test(hay)) {
    sections.add('calculators');
  }
  // Videos & External Portals
  if (/વિડીયો|વિડિયો|video|youtube|film|ફિલ્મ|પ્રાર્થના ગીત|વેબસાઇટ|વેબસાઈટ|બ્લોગ|news paper|વેબ-જગત|ગરબા|રામાયણ|ગીતો|ચાણક્ય|ગાંધી|રાણીની વાવ|કચ્છ.*સૈર/i.test(hay)) {
    sections.add('videos');
  }
  // About / Contact
  if (/મારી શાળા|contact me|photo galary/i.test(hay)) {
    sections.add('about');
  }

  if (sections.size === 0) {
    sections.add('general');
  }

  // Determine primary section order of priority
  const priority = ['gunotsav', 'circulars', 'gseb', 'school-admin', 'teachers', 'students', 'calculators', 'videos', 'about', 'general'];
  const primary = priority.find(s => sections.has(s)) || 'general';
  return { primary, sections: [...sections] };
}

const SECTION_LABELS = {
  'gunotsav': { gu: 'ગુણોત્સવ અને શાળા સિદ્ધિ', en: 'Gunotsav & Accreditation' },
  'circulars': { gu: 'સરકારી પરિપત્રો અને નિયમો', en: 'Circulars & Govt Rules' },
  'gseb': { gu: 'GSEB અને બોર્ડ પરીક્ષા', en: 'GSEB & Board Updates' },
  'school-admin': { gu: 'શાળા વહીવટ અને દફ્તર', en: 'School Administration' },
  'teachers': { gu: 'શિક્ષક અને કર્મચારી કોર્નર', en: 'Teacher & Staff Corner' },
  'students': { gu: 'વિદ્યાર્થી અને અભ્યાસ કોર્નર', en: 'Student Corner' },
  'calculators': { gu: 'કેલ્ક્યુલેટર, એક્સેલ અને સોફ્ટવેર', en: 'Tools, Excel & Software' },
  'videos': { gu: 'વિડિયો અને ઉપયોગી વેબસાઇટ્સ', en: 'Videos & External Portals' },
  'about': { gu: 'પરિચય અને સંપર્ક', en: 'About & Contact' },
  'general': { gu: 'સામાન્ય શૈક્ષણિક માહિતી', en: 'General Educational' },
};

const usedSlugs = new Set();
const allItems = [];
const allAttachments = [];

function processEntry(entry, sourceType) {
  const originalUrl = (entry.link || []).find(l => l.rel === 'alternate')?.href || '';
  const rawHtml = entry.content?.$t || entry.summary?.$t || '';
  const sanitizedHtml = sanitizeBloggerHtml(rawHtml);
  const plainText = stripHtml(sanitizedHtml);
  const categories = (entry.category || []).map(c => c.term).filter(Boolean);

  const rawLinks = [...sanitizedHtml.matchAll(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m => ({
    url: decodeEntities(m[1]).trim(),
    label: stripHtml(m[2]) || decodeEntities(m[1]).trim(),
  }));

  const images = [...new Set([...sanitizedHtml.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(m => decodeEntities(m[1]).trim()))];
  const iframes = [...new Set([...sanitizedHtml.matchAll(/<iframe[^>]+src=["']([^"']+)["']/gi)].map(m => decodeEntities(m[1]).trim()))];

  const originalTitle = decodeEntities((entry.title?.$t || '').trim());
  const title = deriveTitle(originalTitle, plainText, rawLinks, originalUrl);
  const slug = deriveSlug(entry, sourceType, usedSlugs);
  const published = entry.published?.$t || '';
  const updated = entry.updated?.$t || published;
  const year = published.slice(0, 4) || 'Unknown';

  // Build deduplicated attachment list (skip pure image self-links that duplicate inline images)
  const seenAttachmentUrls = new Set();
  const attachments = [];
  for (const l of rawLinks) {
    if (!l.url || l.url.startsWith('#') || l.url.startsWith('javascript:')) continue;
    const fileType = classifyFileType(l.url, l.label);
    if (fileType === 'image' && images.some(img => img.split('/').pop() === l.url.split('/').pop())) {
      continue;
    }
    const key = `${l.url}::${l.label}`;
    if (seenAttachmentUrls.has(key)) continue;
    seenAttachmentUrls.add(key);
    attachments.push({
      url: l.url,
      label: l.label || title,
      fileType,
    });
  }

  const draftItem = {
    slug,
    sourceType,
    id: entry.id?.$t || slug,
    originalTitle,
    title,
    titleDerivedFromBody: !originalTitle,
    originalUrl,
    published,
    updated,
    year,
    author: entry.author?.[0]?.name?.$t || 'Atul Jadav',
    categories,
    summary: plainText.slice(0, 220) + (plainText.length > 220 ? '…' : ''),
    plainText,
    sanitizedHtml,
    attachments,
    images,
    iframes,
    hasTable: /<table/i.test(sanitizedHtml),
  };

  const { primary, sections } = classifySections(draftItem);
  const isOfficialCircular =
    sections.includes('circulars') ||
    /પરિપત્ર|પરીપત્ર|ઠરાવ|g\.r\.|gcsr|નાણા વિભાગ|નિયમ/i.test(`${title} ${plainText.slice(0, 300)}`);

  const finalItem = {
    ...draftItem,
    section: primary,
    sections,
    categoryLabel: SECTION_LABELS[primary],
    isOfficialCircular,
  };

  allItems.push(finalItem);

  for (const att of attachments) {
    if (att.fileType !== 'webpage' || /drive\.google|docs\.google|dropbox|script\.google|\.pdf|\.xls|\.doc|\.ppt/i.test(att.url)) {
      allAttachments.push({
        id: `att-${allAttachments.length + 1}`,
        label: att.label,
        url: att.url,
        fileType: att.fileType,
        sourceTitle: title,
        sourceSlug: slug,
        sourceType,
        originalPostUrl: originalUrl,
        section: primary,
        year,
      });
    }
  }
}

for (const entry of pagesData.entries) processEntry(entry, 'page');
for (const entry of postsData.entries) processEntry(entry, 'post');

// Sort newest first
allItems.sort((a, b) => (b.published || '').localeCompare(a.published || ''));

// Process homepage widgets (Marquee, Useful Websites, Resource Cards)
const marqueeWidget = widgetsData.find(w => w.id === 'HTML1');
const usefulWebsites2 = widgetsData.find(w => w.id === 'LinkList2');
const usefulWebsites1 = widgetsData.find(w => w.id === 'LinkList1');
const imageWidgets = widgetsData.filter(w => w.type === 'Image');

const cleanWidgetLink = (l) => {
  let href = l.href;
  if (href.startsWith('//')) href = 'https:' + href;
  if (href.includes('blogger.com/blog/page/edit/1433393626284773444/1543794690196737330')) {
    href = 'https://atuljadav.blogspot.com/p/blog-page_55.html';
  }
  return { href, text: l.text };
};

const widgetsExport = {
  marqueeText: marqueeWidget?.snippet?.replace(/^HTML'\s*data-version='1'\s*id='HTML1'>\s*ચાલતી પટ્ટી\s*/i, '').trim() || '',
  usefulWebsitesHighlight: (usefulWebsites2?.links || []).map(cleanWidgetLink),
  usefulWebsitesDirectory: (usefulWebsites1?.links || []).map(cleanWidgetLink),
  sidebarCards: imageWidgets
    .filter(w => w.links?.[0]?.href && !w.links[0].href.startsWith('#'))
    .map(w => ({
      id: w.id,
      title: w.title,
      href: w.links[0].href.startsWith('//') ? 'https:' + w.links[0].href : w.links[0].href,
      imageUrl: (w.imgs?.[0] || '').trim(),
    })),
};

fs.writeFileSync(path.join(OUT_DATA_DIR, 'migrated-content.json'), JSON.stringify(allItems, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DATA_DIR, 'downloads-index.json'), JSON.stringify(allAttachments, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DATA_DIR, 'widgets-links.json'), JSON.stringify(widgetsExport, null, 2), 'utf8');

// Also ensure custom-resources.json exists (editable without touching code)
const customResPath = path.join(OUT_DATA_DIR, 'custom-resources.json');
if (!fs.existsSync(customResPath)) {
  fs.writeFileSync(customResPath, JSON.stringify([], null, 2), 'utf8');
}

// Write CONTENT_INVENTORY.json and CONTENT_INVENTORY.csv in project root
const inventory = [
  ...allItems.map((item, i) => ({
    inventoryId: `RES-${String(i + 1).padStart(3, '0')}`,
    sourceType: item.sourceType,
    originalTitle: item.originalTitle || '(Untitled in Blogger feed)',
    displayTitle: item.title,
    originalUrl: item.originalUrl,
    destinationRoute: `/resources/${item.slug}`,
    primarySection: item.section,
    allSections: item.sections.join('|'),
    publishedDate: item.published.slice(0, 10),
    categories: item.categories.join('|'),
    attachmentCount: item.attachments.length,
    imageCount: item.images.length,
    hasTable: item.hasTable,
    migrationStatus: item.originalUrl.includes('contact-me')
      ? 'migrated_with_replacement (contactme.com embed defunct; replaced by native /contact)'
      : item.title.includes('કમિશ્નર શાળાઓની કચેરી') && item.attachments.length === 0
      ? 'migrated_text_only (no attachment present on original page)'
      : 'migrated',
  })),
  ...widgetsExport.usefulWebsitesHighlight.map((w, i) => ({
    inventoryId: `WDG-A-${String(i + 1).padStart(2, '0')}`,
    sourceType: 'widget_linklist2',
    originalTitle: w.text,
    displayTitle: w.text,
    originalUrl: w.href,
    destinationRoute: '/downloads',
    primarySection: 'downloads',
    allSections: 'downloads|videos',
    publishedDate: 'homepage',
    categories: 'Useful Websites Widget',
    attachmentCount: 1,
    imageCount: 0,
    hasTable: false,
    migrationStatus: 'migrated',
  })),
  ...widgetsExport.usefulWebsitesDirectory.map((w, i) => ({
    inventoryId: `WDG-B-${String(i + 1).padStart(2, '0')}`,
    sourceType: 'widget_linklist1',
    originalTitle: w.text,
    displayTitle: w.text,
    originalUrl: w.href,
    destinationRoute: '/videos',
    primarySection: 'videos',
    allSections: 'videos|downloads',
    publishedDate: 'homepage',
    categories: 'ઉપયોગી વેબસાઇટ Widget',
    attachmentCount: 1,
    imageCount: 0,
    hasTable: false,
    migrationStatus: 'migrated',
  })),
  ...widgetsExport.sidebarCards.map((w, i) => ({
    inventoryId: `WDG-C-${String(i + 1).padStart(2, '0')}`,
    sourceType: 'widget_image_card',
    originalTitle: w.title,
    displayTitle: w.title,
    originalUrl: w.href,
    destinationRoute: '/videos',
    primarySection: 'videos',
    allSections: 'videos',
    publishedDate: 'homepage',
    categories: 'Sidebar Resource Card',
    attachmentCount: 1,
    imageCount: w.imageUrl ? 1 : 0,
    hasTable: false,
    migrationStatus: 'migrated',
  })),
];

fs.writeFileSync(path.join(ROOT, 'CONTENT_INVENTORY.json'), JSON.stringify(inventory, null, 2), 'utf8');

const csvEscape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csvHeaders = Object.keys(inventory[0]);
const csvRows = [
  csvHeaders.join(','),
  ...inventory.map(row => csvHeaders.map(h => csvEscape(row[h])).join(',')),
];
fs.writeFileSync(path.join(ROOT, 'CONTENT_INVENTORY.csv'), '\uFEFF' + csvRows.join('\n'), 'utf8');

// Print distribution summary
const bySec = {};
for (const item of allItems) {
  for (const s of item.sections) bySec[s] = (bySec[s] || 0) + 1;
}
console.log('MIGRATION COMPLETE:');
console.log({
  totalPostsAndPages: allItems.length,
  posts: allItems.filter(i => i.sourceType === 'post').length,
  pages: allItems.filter(i => i.sourceType === 'page').length,
  downloadableAssets: allAttachments.length,
  widgetDirectoryLinks: widgetsExport.usefulWebsitesHighlight.length + widgetsExport.usefulWebsitesDirectory.length + widgetsExport.sidebarCards.length,
  inventoryTotalRows: inventory.length,
  itemsPerSection: bySec,
});
