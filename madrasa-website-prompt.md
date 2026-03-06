# Claude Code Prompt — Madarsa-E-Arabiya Shahidul-Uloom Website

## PROJECT OVERVIEW
Build a full multi-page React website for Madarsa-E-Arabiya Shahidul-Uloom,
a residential Islamic educational institution in Hubballi, Karnataka, India.

---

## TECH STACK
- React 18 + React Router v6 (multi-page routing)
- Tailwind CSS for styling
- Framer Motion for animations
- react-helmet-async for SEO meta tags
- Lucide React for all icons (NO emojis anywhere)
- localStorage for CMS (Events & Blog)
- Vite as build tool
- No backend server — fully static + localStorage CMS

---

## STRICT RULES — FOLLOW THROUGHOUT
1. NO emojis anywhere in the UI — use Lucide React SVG icons instead
2. FULLY MOBILE RESPONSIVE — every page, every component
3. RTL support when Urdu language is active
4. All content must be available in 3 languages (see Language System below)
5. Brand colors must be used consistently — no deviation

---

## BRAND IDENTITY

### Colors
- Primary Green:   #16663E  → navbar, buttons, footer, section headings
- Gold/Amber:      #E5AE65  → accents, borders, CTA highlights, hover states
- White:           #FFFFFF  → card backgrounds, page backgrounds
- Soft Green Tint: #f0f7f3  → alternating section backgrounds
- Dark Text:       #1a1a1a  → body text
- Mid Text:        #555555  → subtitles, descriptions
- Light Bg:        #faf9f6  → page background

### Typography
- Display/Headings: "Playfair Display" (Google Fonts) — elegant serif
- Body: "Nunito" (Google Fonts) — clean, readable sans-serif
- Arabic/Urdu: "Noto Nastaliq Urdu" (Google Fonts) — for Urdu language mode
- Arabic phrases: "Amiri" (Google Fonts) — for Bismillah, Arabic quotes

### Official Info
- Name: Madarsa-E-Arabiya Shahidul-Uloom
- Tagline: "Cultivating Knowledge, Nurturing Faith"
- Location: Hubballi, Karnataka - 580023
- Phone 1: +91 88679 47040
- Phone 2: +91 89048 64028
- Trust Name: Shahidul Uloom Social Welfare and Edu Trust
- Bank: Canara Bank
- Account No: 2949101003973
- IFSC: CNRB0002949
- Branch: Keshwapur, Hubli

### Logo Component (CircularLogo.jsx)
Build an SVG logo component with two variants (dark / light):
- Circular border ring
- Mosque dome + minarets silhouette in center
- Open book at base of mosque
- Text curved along top: "Madarsa-E-Arabiya Shahidul-Uloom"
- Arabic text: مدرسه عربيه شابد العلوم
- Dark variant: #16663E fill, white text (for light backgrounds)
- Light variant: white fill, #16663E text (for dark/green backgrounds)
- Gold (#E5AE65) used for dome highlights

---

## LANGUAGE SYSTEM — CRITICAL FEATURE

### Three Languages
1. English (default, LTR)
2. Urdu (RTL, Noto Nastaliq Urdu font, human-friendly conversational tone)
3. Roman English (LTR, phonetic transliteration of Urdu, e.g. "Taleem ka markaz")

### Language Switcher
- Dropdown button in Navbar (top right, before Donate button)
- Dropdown also in Footer
- Options: English | اردو | Roman English
- Active language stored in localStorage key: "madrasa_lang"
- On language change: entire website content updates instantly
- When Urdu is active: add dir="rtl" to <html>, switch to Noto Nastaliq Urdu font
- Smooth fade transition on language switch

### i18n Implementation
Create src/i18n/translations.js with a translations object:
```js
const translations = {
  en: { /* English content */ },
  ur: { /* Urdu content — conversational, not formal */ },
  ro: { /* Roman English content */ }
}
```
Create src/hooks/useLanguage.js hook that:
- Reads/writes language from localStorage
- Provides t(key) function to get translated string
- Provides lang, setLang, isRTL values

### Sample Translation Keys (implement ALL website content this way)
```js
{
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_education: "Education",
    nav_events: "Events",
    nav_blog: "Blog",
    nav_management: "Management",
    nav_facilities: "Facilities",
    nav_programs: "Special Programs",
    nav_gallery: "Gallery",
    nav_donate: "Donate",
    nav_contact: "Contact",
    nav_donate_btn: "Donate Now",
    hero_bismillah: "Bismillāhir-Raḥmānir-Raḥīm",
    hero_title: "Madarsa-E-Arabiya Shahidul-Uloom",
    hero_tagline: "Cultivating Knowledge, Nurturing Faith",
    hero_desc: "A Residential Islamic Educational Institution dedicated to nurturing orphan and underprivileged children since 2011, Hubballi, Karnataka.",
    hero_cta_donate: "Donate Now",
    hero_cta_learn: "Learn More",
    stats_students: "Students",
    stats_teachers: "Teachers",
    stats_years: "Years Serving",
    stats_courses: "Courses Offered",
    // ... all content keys
  },
  ur: {
    nav_home: "مرکزی صفحہ",
    nav_about: "ہمارے بارے میں",
    nav_education: "تعلیم",
    nav_events: "تقریبات",
    nav_blog: "مضامین",
    nav_management: "انتظامیہ",
    nav_facilities: "سہولیات",
    nav_programs: "خصوصی پروگرام",
    nav_gallery: "تصویر گیلری",
    nav_donate: "چندہ دیں",
    nav_contact: "رابطہ کریں",
    nav_donate_btn: "ابھی چندہ دیں",
    hero_bismillah: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم",
    hero_title: "مدرسہ عربیہ شاہد العلوم",
    hero_tagline: "علم کی روشنی، ایمان کی پرورش",
    hero_desc: "ہبلی، کرناٹک میں ایک رہائشی اسلامی تعلیمی ادارہ جو 2011 سے یتیم اور غریب بچوں کی تعلیم و تربیت میں مصروف ہے۔",
    hero_cta_donate: "ابھی چندہ دیں",
    hero_cta_learn: "مزید جانیں",
    stats_students: "طلباء",
    stats_teachers: "اساتذہ",
    stats_years: "سالوں سے خدمت میں",
    stats_courses: "کورسز",
    // ... all content keys in conversational Urdu
  },
  ro: {
    nav_home: "Murkazi Safha",
    nav_about: "Hamare Baare Mein",
    nav_education: "Taleem",
    nav_events: "Taqreebaat",
    nav_blog: "Mazameen",
    nav_management: "Intizamiya",
    nav_facilities: "Sahooliyaat",
    nav_programs: "Khasoosi Programs",
    nav_gallery: "Tasweer Gallery",
    nav_donate: "Chanda Dein",
    nav_contact: "Rabta Karein",
    nav_donate_btn: "Abhi Chanda Dein",
    hero_bismillah: "Bismillahir Rahmanir Raheem",
    hero_title: "Madarsa-E-Arabiya Shahidul-Uloom",
    hero_tagline: "Ilm Ki Roshni, Imaan Ki Parwarish",
    hero_desc: "Hubli, Karnataka mein ek rehayshi Islami taaleemi idara jo 2011 se yateem aur ghareeb bachon ki taleem aur tarbiyat mein masroof hai.",
    hero_cta_donate: "Abhi Chanda Dein",
    hero_cta_learn: "Mazeed Jaanein",
    stats_students: "Talaba",
    stats_teachers: "Asateza",
    stats_years: "Saalon Se Khidmat Mein",
    stats_courses: "Courses",
    // ... all content keys in Roman English
  }
}
```
Translate ALL content across ALL pages: headings, body text, button labels,
form labels, placeholders, error messages, footer text, CTA text, card text,
admin panel labels, FAQ questions and answers.

---

## MOBILE RESPONSIVENESS — STRICTLY ENFORCE

### Breakpoints (Tailwind)
- sm: 640px  (large mobile)
- md: 768px  (tablet)
- lg: 1024px (small desktop)
- xl: 1280px (desktop)
- 2xl: 1536px (large desktop)

### Rules
- Minimum supported width: 320px
- NO horizontal overflow at any breakpoint
- Navbar: hamburger menu on mobile (< md), slide-down drawer
- Hero: text scales down, buttons stack vertically on mobile
- Stats bar: 2 cols on mobile, 3 on tablet, 6 on desktop
- All card grids: 1 col mobile → 2 col tablet → 3-4 col desktop
- CTA banners: stack vertically (illustration below text) on mobile
- Footer: 1 col mobile → 2 col tablet → 4 col desktop
- All touch targets: minimum 44x44px
- Font sizes: scale down on mobile using clamp() or responsive classes
- Images: object-fit cover, responsive width
- Tables (daily routine): horizontal scroll wrapper on mobile
- Admin panel: full width forms on mobile
- Language switcher: accessible on mobile dropdown

---

## SVG ILLUSTRATION COMPONENTS
Create in src/components/illustrations/ — all pure SVG, no external images:

1. MosqueSilhouette.jsx
   - Large mosque with central dome, two minarets, smaller side domes
   - Used in: Hero background (right side, white/translucent)
   - Color prop: accepts any color, defaults to white

2. OpenQuran.jsx
   - Open book with radiating lines suggesting divine light
   - Used in: About section (left side)
   - Colors: #16663E pages, #E5AE65 light rays

3. StudentStudying.jsx
   - Simple flat illustration of a child sitting and reading
   - Used in: Education Programs CTA banner
   - Colors: white and #E5AE65 on dark green background

4. HandsDonating.jsx
   - Two open hands (cupped, giving gesture)
   - Used in: Donate page hero, Donate CTA banners
   - Colors: #E5AE65 gold

5. IslamicGeometricStar.jsx
   - 8-pointed Islamic star, ornamental
   - Used as: decorative element, card icons, section markers
   - Accepts size and color props

6. GeometricPatternBg.jsx
   - Repeating Islamic tile/geometric pattern (stars and polygons)
   - Used as: SVG background overlay on hero and CTA sections
   - Low opacity (5-10%) overlay

7. OrnamentalDivider.jsx
   - Horizontal arabesque/floral ornamental divider
   - Used between major sections
   - Color: #E5AE65 gold

8. SchoolBuildingIllustration.jsx
   - Simple flat building with arched windows and dome
   - Used in: Facilities page
   - Colors: #16663E and #E5AE65

9. CommunityPeopleIllustration.jsx
   - Row of 5 diverse silhouetted people standing together
   - Used in: Join Community CTA
   - Colors: white silhouettes on green background

---

## NAVIGATION — STICKY NAVBAR

Structure:
- Sticky top, white background, subtle bottom border
- Left: CircularLogo (40px height) + "Madarsa-E-Arabiya Shahidul-Uloom" text
- Center (desktop): nav links in Playfair Display
- Right: Language Switcher dropdown + "Donate Now" gold button

Language Switcher:
- Button shows current language flag/name: "EN" | "اردو" | "Roman"
- Dropdown: English / اردو / Roman English
- Clicking switches all content instantly

Mobile (below md):
- Logo + name on left
- Hamburger icon (Lucide Menu) on right
- Tap hamburger: full-width drawer slides down
- Drawer contains: all nav links + language switcher + Donate button
- Close button (X) at top of drawer

Scroll behavior:
- On scroll > 50px: add box-shadow to navbar
- Active page link: #E5AE65 gold color + underline

Nav Links: Home | About | Mission & Vision | Education | Events | Blog |
           Management | Facilities | Special Programs | Gallery | Donate | Contact

---

## PAGE 1 — HOME (/)

SEO:
- title: "Madarsa-E-Arabiya Shahidul-Uloom | Islamic Education Hubballi Karnataka"
- description: "A residential Islamic educational institution in Hubballi dedicated
  to nurturing knowledge, character and faith in orphan children since 2011."
- JSON-LD: Organization schema

### Section 1 — Hero
- Full viewport height (100vh)
- Background: #16663E solid with GeometricPatternBg SVG overlay at 7% opacity
- MosqueSilhouette SVG on right side (desktop) / hidden on mobile
- Left/Center content (animate with Framer Motion staggered reveal):
  * Arabic Bismillah in Amiri font, #E5AE65 gold, large centered
  * H1: "Madarsa-E-Arabiya Shahidul-Uloom" in Playfair Display, white
  * Tagline: "Cultivating Knowledge, Nurturing Faith" in Nunito, #E5AE65
  * Description paragraph in white
  * Two buttons side by side (stacked on mobile):
    - "Donate Now" → gold filled (#E5AE65 bg, #16663E text)
    - "Learn More" → white outlined (white border, white text)
- Bottom: animated scroll-down chevron icon (Lucide ChevronDown)

### Section 2 — Stats Bar
- Full width, #16663E background
- OrnamentalDivider SVG in gold above and below
- 6 stats, animated count-up when scrolled into view:
  * 200+ | Students
  * 21 | Teachers
  * 14+ | Years Serving
  * 8 | Courses Offered
  * 4 | Hifz Classes
  * 200+ | Graduates
- Layout: 2 cols mobile, 3 cols tablet, 6 cols desktop
- Each: large gold number (Playfair Display), white label (Nunito), vertical gold divider

### Section 3 — About Preview
- Background: white, max-width container
- Two columns (stack on mobile):
  Left: OpenQuran SVG illustration (large)
  Right:
  * Small gold label: "ESTABLISHED 2011"
  * H2: "Nurturing Young Minds in the Light of Islam"
  * Body: Full paragraph about founding (from document content above)
  * Stat pills: "200+ Students" "21 Teachers" "14+ Years"
  * "Read Our Full Story" button → /about

### Section 4 — CTA Banner 1: Support an Orphan Child
- Full width, #16663E background, GeometricPatternBg overlay at 5%
- Two columns (stack on mobile, illustration second on mobile):
  Left: HandsDonating SVG (large, #E5AE65 colored)
  Right:
  * Small label: "MAKE A DIFFERENCE" in gold
  * H2: "Your Donation Feeds, Educates and Shelters an Orphan Child" in white
  * Body text in white about donation impact
  * Two buttons: "Donate Now" (gold filled) + "View Bank Details" (white outline)

### Section 5 — Education Programs Preview
- Background: #f0f7f3
- H2: "Our Education Programs"
- 4 cards grid (1→2→4 cols):
  * Hifz Classes — Quran memorization (4 classes available)
  * Tajweed Classes — Correct Quran recitation (4 classes available)
  * 8-Year Aalim Course — Complete Islamic scholar program
  * Modern Subjects — English, Kannada, Hindi, Mathematics
- Each card: gold top border, Lucide BookOpen icon, title, description
- "View All Programs" button → /education

### Section 6 — CTA Banner 2: Enroll Your Child
- Split layout (stack on mobile):
  Left (#16663E bg):
  * H2: "Give Your Child the Gift of Islamic Education" in white
  * Body text about programs
  * Phone numbers with Lucide Phone icon
  * "Contact Us Today" gold button → /contact
  Right (white bg with GeometricPatternBg at 10%):
  * StudentStudying SVG illustration centered

### Section 7 — Upcoming Events (Dynamic)
- Background: white
- H2: "Upcoming Events"
- Load from localStorage key "madrasa_events", show latest 3
- EventCard component for each: gold date badge, title, time, description, category tag
- Empty state: SchoolBuildingIllustration + "No upcoming events. Check back soon."
- "View All Events" link → /events

### Section 8 — CTA Banner 3: Join Our Community
- Full width, #E5AE65 gold background
- Center content:
  * CommunityPeopleIllustration SVG (white, centered above text)
  * H2: "Be Part of Our Growing Community" in #16663E
  * Body text about joining
  * Two buttons: "Call Us Now" (#16663E filled) + "Visit Us in Hubballi" (#16663E outline)
  * Phone numbers displayed

### Section 9 — Latest Blog (Dynamic)
- Background: #f0f7f3
- H2: "Latest From Our Blog"
- Load from localStorage key "madrasa_blogs", show latest 3
- BlogCard component: gold category tag, date, title, excerpt, author, read time
- Empty state message
- "View All Articles" link → /blog

### Section 10 — Why Choose Us
- Background: white
- H2: "Why Choose Shahidul Uloom?"
- 3 feature cards (1→3 cols):
  * IslamicGeometricStar icon + "Authentic Islamic Education"
  * IslamicGeometricStar icon + "Modern Academic Integration"
  * IslamicGeometricStar icon + "Full Residential Care"
- Each card: gold top accent line, icon in green circle, heading, description

---

## PAGE 2 — ABOUT US (/about)

SEO:
- title: "About Us | Madarsa-E-Arabiya Shahidul-Uloom"
- description: "Founded in 2011 in Hubballi, Madarsa Arabiya Shahidul Uloom
  has grown to serve 200+ students with authentic Islamic and modern education."

Sections:
1. PageHero component: short banner, #16663E bg, H1 "About Us", breadcrumb
2. What is a Madrasa? — Two columns: text left, IslamicGeometricStar decorative right
   Full explanation from document including historical significance
3. Our Journey — Animated vertical timeline:
   * 2011: Founded with 8 students by Moulana Muhammad Salim Shahi Wa Mazahiri
   * 2013: First batch of Hifz students completed memorization
   * 2016: Expanded residential facilities to accommodate growing enrollment
   * 2020: Crossed 100+ students milestone, AlHamdulillah
   * 2023: Launched SSLC Preparation classes for modern academic integration
   * 2025: 200 students, 21 teachers, full 8-year Aalim curriculum
   (Timeline items animate in on scroll with Framer Motion)
4. Founder Featured Card:
   * Large card, #16663E left border accent, gold header
   * Name: Hazrat Moulana Muhammad Salim Shahi Wa Mazahiri
   * Role: Founder & Principal
   * Bio paragraph
5. Purpose of Madrasas (5 bullet points from document, with Lucide icons)
6. Modern Context section
7. CTA Banner: "Support Our Journey" with Donate button

---

## PAGE 3 — MISSION & VISION (/mission)

SEO:
- title: "Mission & Vision | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. Two large cards side by side (stack on mobile):
   * Mission card (#16663E bg, white text, Lucide Target icon):
     "To ensure that every masjid in the city and surrounding areas has
     qualified Aalim and Mufti scholars who can guide the Ummah and protect
     it from social and ideological challenges."
   * Vision card (white bg, #16663E border, gold icon):
     "To develop Madarsa-E-Arabiya Shahidul-Uloom into a respected Darul
     Uloom in Hubli, serving as a center for advanced Islamic education."
3. Core Values — 6 cards grid (2→3 cols):
   * Authentic Knowledge (Lucide BookOpen)
   * Moral Character (Lucide Heart)
   * Community Service (Lucide Users)
   * Academic Excellence (Lucide Award)
   * Underprivileged Support (Lucide HandHeart)
   * Cultural Preservation (Lucide Landmark)
4. Our Purpose — 5 aims from document, each with gold left border and Lucide icon
5. CTA: Donate banner

---

## PAGE 4 — EDUCATION & PROGRAMS (/education)

SEO:
- title: "Education & Programs | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. Courses Grid (2→3 cols, cards with gold top border):
   * Hifz Classes (4 classes) — Quran memorization
   * Tajweed Classes (4 classes) — Correct Quran recitation
   * 8-Year Aalim Course — Complete scholar program
   * Arabic Grammar Classes — Language of the Quran
   * SSLC Preparation — Modern board exam preparation
   * English, Kannada, Hindi, Mathematics — Core modern subjects
3. Core Islamic Subjects section:
   * 4 subjects with full descriptions from document
4. Modern Subjects section
5. Daily Routine — Visual timeline (horizontal scroll on mobile):
   Before Fajr: Wake up and prepare for prayer
   Fajr: Perform Fajr Salah in congregation
   Fajr to 8:00 AM: Lesson listening and Quran recitation
   8:00 - 8:30 AM: Breakfast
   8:45 - 9:00 AM: Prayer
   9:00 - 12:30 PM: Regular Classes
   12:30 - 1:00 PM: Lunch
   1:00 - 1:40 PM: Zuhr Prayer
   1:40 - 2:50 PM: Rest
   3:00 - 4:30 PM: Regular Classes
   4:30 - 6:30 PM: SSLC Student Preparation
   6:30 - 8:00 PM: Evening Tuition
   8:00 - 8:30 PM: Dinner
   9:00 - 10:30 PM: Revision and Self Study
   After 10:30 PM: Rest
6. Weekly Schedule card:
   Saturday-Wednesday: Full Day
   Thursday: Half Day
   Friday: Holiday
7. CTA: "Enroll Your Child" with contact numbers

---

## PAGE 5 — EVENTS (/events) — DYNAMIC CMS

SEO:
- title: "Events | Madarsa-E-Arabiya Shahidul-Uloom"
- JSON-LD: Event schema for each event

CMS Data Structure (localStorage key: "madrasa_events"):
```js
{
  id: "uuid",
  title: { en: "", ur: "", ro: "" },       // translated title
  description: { en: "", ur: "", ro: "" }, // translated description
  date: "YYYY-MM-DD",
  time: "HH:MM",
  category: "eid|milad|academic|sports|community|other",
  createdAt: timestamp
}
```

Public View:
1. PageHero
2. Category filter tabs: All | Eid | Milad | Academic | Sports | Community
3. Events grid (1→2→3 cols), sorted by date ascending
4. EventCard:
   * Gold date badge top-left
   * Category pill (colored by type)
   * Title (H3)
   * Date and Time with Lucide Calendar + Clock icons
   * Description (truncated to 100 chars)
   * "View Details" button
5. Empty state: illustration + message

Seed Data (pre-load if localStorage empty):
```js
[
  {
    id: "seed-1",
    title: { en: "Eid Ul Fitr Celebration", ur: "عید الفطر کی خوشیاں", ro: "Eid Ul Fitr Ka Jashn" },
    description: {
      en: "Eid prayer followed by a joyful celebration with students, staff and community members, thanking Allah for the blessings of Ramadan.",
      ur: "عید کی نماز کے بعد طلباء، اساتذہ اور خاندانوں کے ساتھ خوشی کا جشن، رمضان کی برکتوں پر اللہ کا شکر۔",
      ro: "Eid ki namaz ke baad talaba, asateza aur khandan ke saath khushi ka jashn, Ramadan ki barkatton par Allah ka shukar."
    },
    date: "2026-03-30",
    time: "07:00",
    category: "eid"
  },
  {
    id: "seed-2",
    title: { en: "Milad Un Nabi Gathering", ur: "میلاد النبی کی محفل", ro: "Milad Un Nabi Ki Mehfil" },
    description: {
      en: "A special gathering to remember the life, teachings and character of Prophet Muhammad (peace be upon him) through Quran recitation and Islamic talks.",
      ur: "حضرت محمد صلی اللہ علیہ وسلم کی سیرت اور تعلیمات کو یاد کرنے کے لیے ایک خاص محفل، قرآن خوانی اور دینی بیانات کے ساتھ۔",
      ro: "Hazrat Muhammad (sallallahu alaihi wasallam) ki seerat aur talimaat ko yaad karne ke liye ek khaas mehfil, Quran khwani aur deeni bayanat ke saath."
    },
    date: "2026-08-26",
    time: "18:30",
    category: "milad"
  },
  {
    id: "seed-3",
    title: { en: "Annual Sports Day", ur: "سالانہ کھیل کا دن", ro: "Salana Khel Ka Din" },
    description: {
      en: "Annual sports activities promoting fitness, teamwork and healthy competition among students, followed by prize distribution.",
      ur: "سالانہ کھیلوں کی سرگرمیاں جو طلباء میں صحت، ٹیم ورک اور صحت مند مقابلے کو فروغ دیتی ہیں، انعامات کی تقسیم کے ساتھ۔",
      ro: "Salana khelo ki sargarmiyaan jo talaba mein sehat, team work aur sehatmand muqable ko farogh deti hain, inaamaat ki taqseem ke saath."
    },
    date: "2026-06-15",
    time: "09:00",
    category: "sports"
  }
]
```

---

## PAGE 6 — BLOG (/blog) — DYNAMIC CMS

SEO:
- title: "Blog | Madarsa-E-Arabiya Shahidul-Uloom"
- Each post page: dynamic title and description from post data
- JSON-LD: BlogPosting schema per post

CMS Data Structure (localStorage key: "madrasa_blogs"):
```js
{
  id: "uuid",
  title: { en: "", ur: "", ro: "" },
  content: { en: "", ur: "", ro: "" },
  excerpt: { en: "", ur: "", ro: "" },
  author: { en: "", ur: "", ro: "" },
  category: "islamic-education|quran|hadith|fiqh|community|announcement",
  tags: [],
  readTime: "5 min read",
  publishedAt: "YYYY-MM-DD",
  createdAt: timestamp
}
```

Public View:
1. PageHero
2. Category filter tabs
3. Blog grid (1→2→3 cols)
4. BlogCard: category tag, date, title, excerpt, author, read time, "Read More"
5. Click → /blog/:id (full post page)
   Full post page: title, meta (author, date, read time, category), full content,
   back button, related posts (2 cards from same category)
6. Empty state

Seed Data (3 posts, all three languages):
Post 1: "The Importance of the Five Pillars of Islam"
  - Full content (3-4 paragraphs) about Shahada, Salah, Zakat, Sawm, Hajj
  - Urdu: "اسلام کے پانچ ارکان کی اہمیت"
  - Roman: "Islam Ke Paanch Arkaan Ki Ahmiyat"

Post 2: "How to Get Closer to Allah"
  - Full content about sincere prayer, dhikr, good character, consistency
  - Urdu: "اللہ کے قریب کیسے ہوں"
  - Roman: "Allah Ke Qareeb Kaise Hon"

Post 3: "The Significance of Hajj in Islam"
  - Full content about spiritual importance, unity, patience, sacrifice
  - Urdu: "اسلام میں حج کی اہمیت"
  - Roman: "Islam Mein Hajj Ki Ahmiyat"

---

## PAGE 7 — MANAGEMENT (/management)

SEO: title: "Management | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. Founder & Principal — Large featured card (#16663E border, prominent):
   Name: Hazrat Moulana Muhammad Salim Shahi Wa Mazahiri
   Role: Founder & Principal
   Full bio from document
3. Management Committee — Grid (1→2→4 cols):
   * President: Haji Muhammad Ali Sab Shaikh
   * Vice President: Haji Shajahan Sab
   * Secretary: Moulana Salim Muhammad Salim Shahi Wa Mazahiri
   * Treasurer: Haji Mukhtar Ahmed Shaikh
4. Board of Trustees — Grid:
   * Haji Daval Sab
   * Haji Afzal Sab
   * Member: Daughter of Muhammad Husain Contractor
   * Member: Wife of Muhammad Husain Contractor
5. Staff overview: "21 Dedicated Teachers Serving 200+ Students"

---

## PAGE 8 — FACILITIES (/facilities)

SEO: title: "Facilities | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. SchoolBuildingIllustration (large, centered, green and gold)
3. Facilities Grid (1→2→3 cols):
   Each card: Lucide icon, H3 title, description, gold top accent
   * Residential Accommodation (Lucide Home)
     "Students live on-campus in a safe, structured and caring residential
     environment with proper supervision and Islamic discipline."
   * Food and Daily Meals (Lucide UtensilsCrossed)
     "Three nutritious meals provided daily for all resident students,
     ensuring proper health and energy for learning."
   * Library (Lucide Library)
     "A well-stocked library with Islamic books, academic references and
     learning materials for research and independent study."
   * Laundry Services (Lucide Shirt)
     "Regular laundry services provided for all resident students,
     maintaining cleanliness and hygiene."
   * Medical Care (Lucide Stethoscope)
     "Health and medical treatment is arranged for students when needed,
     with care for their physical wellbeing."
   * Educational Outings (Lucide Bus)
     "Two educational outings every year for recreation, learning and
     broadening students' horizons beyond the madrasa."
4. What Donations Fund section — links to /donate
5. CTA Banner: "Help Maintain These Facilities" → Donate

---

## PAGE 9 — SPECIAL PROGRAMS (/special-programs)

SEO: title: "Special Programs | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. Programs — Large illustrated cards (1→2 cols):
   Each card: large Lucide icon (green circle), H3, full description
   * Thursday Public Speaking Sessions (Lucide Mic)
     "Every Thursday, students participate in structured public speaking
     practice to build confidence, remove stage fear and develop
     communication skills for da'wah and community service."
   * Village and Town Outreach (Lucide MapPin)
     "Students regularly visit nearby villages and towns to spread
     Islamic teachings, encourage the community to practice Quran and
     Hadith, and develop a sense of responsibility toward the Ummah."
   * Independence Day Celebration (Lucide Flag)
     "Annual Independence Day celebrations instilling patriotic values
     alongside Islamic identity, reminding students of their duty to
     their country and community."
   * Republic Day Celebration (Lucide Flag)
     "Annual Republic Day celebrations building civic awareness and
     national pride among students while upholding Islamic values."
   * Eid Celebrations (Lucide Star)
     "Community Eid celebrations bringing together students, staff,
     families and community members in joy, gratitude and togetherness."
   * Annual Sports Day (Lucide Trophy)
     "Annual sports activities promoting physical fitness, healthy
     competition, teamwork and sportsmanship among students."
   * Prize Distribution (Lucide Award)
     "Regular prize and encouragement programs to motivate students,
     reward academic excellence and recognize outstanding character."
3. CTA Banner: "Support These Programs" → Donate

---

## PAGE 10 — GALLERY (/gallery)

SEO: title: "Gallery | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. Category filter tabs: All | Events | Students | Facilities | Programs
3. Responsive masonry/grid (2 cols mobile, 3 cols tablet, 4 cols desktop)
4. Images: Use https://picsum.photos with relevant seeds for:
   - Islamic architecture images
   - Students studying / reading
   - Community gatherings
   - Classroom settings
   12 placeholder images total across categories
5. Custom lightbox on image click:
   - Dark overlay
   - Image centered with max height 80vh
   - Left/right arrow navigation (Lucide ChevronLeft/ChevronRight)
   - Close button (Lucide X) top right
   - Image counter (e.g. "3 / 12")
   - Close on overlay click or Escape key
6. Note: "Gallery images are placeholders. Real photos will be added."

---

## PAGE 11 — DONATE (/donate)

SEO:
- title: "Donate | Support Madarsa-E-Arabiya Shahidul-Uloom"
- description: "Support orphan and underprivileged children's Islamic education.
  Donate to Shahidul Uloom Social Welfare and Edu Trust, Canara Bank."

Sections:
1. PageHero with HandsDonating SVG
2. Impact Section — "Your Donation Provides":
   Grid of 8 cards (2→4 cols), each with Lucide icon + title + short description:
   * Food and Daily Meals (Lucide UtensilsCrossed)
   * Residential Accommodation (Lucide Home)
   * Educational Materials (Lucide BookOpen)
   * Medical Treatment (Lucide Stethoscope)
   * Electricity and Water Bills (Lucide Zap)
   * Laundry Expenses (Lucide Shirt)
   * Prize Distribution Programs (Lucide Award)
   * Educational Outings (Lucide Bus)
3. Bank Transfer Details — Prominent card (gold border, #16663E header):
   Header: "SHAHIDUL ULOOM SOCIAL WELFARE AND EDU TRUST"
   ┌─────────────────────────────────────────┐
   │  Account Number:  2949101003973         │
   │  IFSC Code:       CNRB0002949           │
   │  Bank:            Canara Bank           │
   │  Branch:          Keshwapur, Hubli      │
   │  Account Type:    Trust Account         │
   └─────────────────────────────────────────┘
   "Copy Account Number" button (Lucide Copy icon) — copies to clipboard
   Confirmation toast: "Account number copied!"
4. Contact for donations:
   Lucide Phone icons + numbers: +91 88679 47040 / +91 89048 64028
5. Islamic Giving section:
   "This donation qualifies as Sadaqah and may be given as Zakaat.
   Please consult a qualified scholar regarding Zakaat eligibility."
6. Closing: "JazakAllah Khair for your generosity and support."

---

## PAGE 12 — CONTACT (/contact)

SEO:
- title: "Contact Us | Madarsa-E-Arabiya Shahidul-Uloom"

Sections:
1. PageHero
2. Two columns (stack on mobile):
   Left — Contact Information:
   * Lucide MapPin: Hubballi, Karnataka - 580023
   * Lucide Phone: +91 88679 47040
   * Lucide Phone: +91 89048 64028
   * Lucide Building: Madarsa-E-Arabiya Shahidul-Uloom
   Social links (placeholder, Lucide icons for Facebook, Instagram, YouTube)

   Right — Contact Form:
   All fields labeled and accessible:
   * Full Name (required)
   * Phone Number
   * Email Address
   * Subject (select: General Inquiry | Admission Inquiry | Donation |
     Volunteer | Other)
   * Message (textarea, required)
   * "Send Message" button (#16663E filled)
   Form saves to localStorage key "madrasa_contact_submissions"
   Success state: Lucide CheckCircle + "Thank you, we will contact you soon."
   Validation: required fields, email format check

3. Map placeholder (styled div with Lucide MapPin + address, note about map)

4. FAQ Accordion (5 questions, smooth open/close animation):
   Q: How can I enroll my child in the madrasa?
   A: Please contact us directly on +91 88679 47040 or +91 89048 64028 to
      discuss the enrollment process and current availability.

   Q: Is residential accommodation provided for students?
   A: Yes, Madarsa-E-Arabiya Shahidul-Uloom is a fully residential institution.
      Students are provided with accommodation, food, laundry and care.

   Q: What age group do you accept for enrollment?
   A: Please contact us directly for information about current intake age
      requirements and available batches.

   Q: How can I make a donation to the madrasa?
   A: Donations can be made via bank transfer to Shahidul Uloom Social Welfare
      and Edu Trust. Full details are available on our Donate page.

   Q: Do you offer SSLC board exam preparation?
   A: Yes, SSLC preparation classes are offered alongside our Islamic curriculum,
      helping students achieve success in both religious and modern education.

---

## PAGE 13 — ADMIN PANEL (/admin)

Admin Password: madrasa2025

### Login Screen
- Centered card on #f0f7f3 background
- CircularLogo (large, centered)
- H2: "Admin Login"
- Password input (show/hide toggle with Lucide Eye/EyeOff)
- "Login" button (#16663E)
- Wrong password: card shake animation + red error message
- Session stored in localStorage key "madrasa_admin_session"

### Dashboard (post-login)
- Header: Logo + "Admin Dashboard" + Logout button
- Two tabs: "Events Manager" | "Blog Manager"

### Events Manager Tab

Add/Edit Form (card, white bg, gold border):
Fields:
- Event Title (text, required) — with EN/UR/RO tabs to enter all 3 languages
- Date (date input, required)
- Time (time input, required)
- Category (select: Eid | Milad | Academic | Sports | Community | Other)
- Description (textarea) — with EN/UR/RO tabs

"Add Event" / "Update Event" button

Events List (below form):
- All events from localStorage as cards
- Each: title, date, category badge
- "Edit" button (Lucide Pencil) — populates form
- "Delete" button (Lucide Trash2) — confirmation dialog before delete
- Empty state: "No events yet. Add your first event above."

### Blog Manager Tab

Add/Edit Form:
Fields:
- Post Title (text, required) — EN/UR/RO tabs
- Author (text, default "Admin") — EN/UR/RO tabs
- Category (select: Islamic Education | Quran | Hadith | Fiqh | Community | Announcement)
- Read Time (text, e.g. "5 min read")
- Excerpt (textarea, short summary) — EN/UR/RO tabs
- Content (large textarea) — EN/UR/RO tabs
- Publish Date (date input)

"Publish Post" / "Update Post" button

Blog Posts List (below form):
- All posts as cards
- Title, date, category badge, author
- "Edit" + "Delete" with confirmation

---

## FOOTER — ALL PAGES

Background: #16663E
Top: OrnamentalDivider SVG in #E5AE65

4 columns (1 col mobile, 2 cols tablet, 4 cols desktop):

Col 1 — Brand:
- CircularLogo (light variant, white)
- Tagline: "Cultivating Knowledge, Nurturing Faith"
- Short description
- Language Switcher (same as navbar dropdown, repeated here)

Col 2 — Quick Links:
Home, About Us, Mission and Vision, Education, Events, Blog, Gallery, Contact

Col 3 — Programs:
Hifz Classes, Tajweed Classes, 8-Year Aalim Course,
Arabic Grammar, SSLC Preparation, Special Programs

Col 4 — Contact and Donate:
- Lucide MapPin: Hubballi, Karnataka - 580023
- Lucide Phone: +91 88679 47040
- Lucide Phone: +91 89048 64028
- "Donate Now" gold button → /donate
- Bank: Canara Bank | CNRB0002949

Bottom bar (dark green, slightly darker):
Left: "2026 Madarsa-E-Arabiya Shahidul-Uloom. All Rights Reserved."
Right: "Shahidul Uloom Social Welfare and Edu Trust"

---

## SEO — ALL PAGES

Use react-helmet-async:
- Unique title per page (format: "Page Name | Madarsa-E-Arabiya Shahidul-Uloom")
- Unique meta description per page (150-160 chars)
- Keywords meta tag with relevant Islamic/education/Hubballi keywords
- Open Graph tags: og:title, og:description, og:type, og:url, og:locale
- Twitter Card: summary_large_image
- Canonical URL on every page
- robots: index, follow
- JSON-LD schemas:
  * Organization (Home): name, url, address, telephone, description
  * Event (each event): name, startDate, location, description
  * BlogPosting (each blog): headline, author, datePublished, description
- Semantic HTML: main, article, section, header, footer, nav, aside
- All images: descriptive alt text
- Heading hierarchy: one H1 per page, logical H2 to H3
- aria-label on all interactive elements
- lang attribute updates dynamically: "en" | "ur" | "en" (Roman)

---

## ANIMATIONS — FRAMER MOTION

- Page transitions: fade in (opacity 0 to 1) on route change, 0.3s
- Hero text: staggered reveal — each line delays by 0.15s
- Stats: count-up animation triggered by Intersection Observer when in view
- Section headings: slide up 20px + fade in on scroll
- Cards: staggered fade-in — each card delays 0.1s from previous
- CTA banners: slide in from left/right on scroll
- Timeline items: sequential reveal top to bottom
- Navbar shadow: smooth CSS transition on scroll
- Language switch: opacity fade transition on content
- Accordion (FAQ): smooth height animation on open/close
- Admin form: shake animation on wrong password

---

## FILE STRUCTURE

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          (sticky, responsive, language switcher)
│   │   ├── Footer.jsx          (4-col, responsive, language switcher)
│   │   └── PageHero.jsx        (reusable short banner for inner pages)
│   ├── ui/
│   │   ├── CircularLogo.jsx    (SVG logo, dark/light variants)
│   │   ├── StatCounter.jsx     (animated count-up)
│   │   ├── EventCard.jsx       (event display card)
│   │   ├── BlogCard.jsx        (blog preview card)
│   │   ├── CTABanner.jsx       (reusable full-width CTA)
│   │   ├── OrnamentalDivider.jsx
│   │   └── LanguageSwitcher.jsx
│   └── illustrations/
│       ├── MosqueSilhouette.jsx
│       ├── OpenQuran.jsx
│       ├── StudentStudying.jsx
│       ├── HandsDonating.jsx
│       ├── IslamicGeometricStar.jsx
│       ├── GeometricPatternBg.jsx
│       ├── SchoolBuildingIllustration.jsx
│       └── CommunityPeopleIllustration.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Mission.jsx
│   ├── Education.jsx
│   ├── Events.jsx
│   ├── Blog.jsx
│   ├── BlogPost.jsx
│   ├── Management.jsx
│   ├── Facilities.jsx
│   ├── SpecialPrograms.jsx
│   ├── Gallery.jsx
│   ├── Donate.jsx
│   ├── Contact.jsx
│   └── Admin.jsx
├── hooks/
│   ├── useCMS.js        (localStorage CRUD for events and blogs)
│   ├── useLanguage.js   (language state, t() function, isRTL)
│   └── useScrollAnim.js (Intersection Observer for scroll animations)
├── i18n/
│   └── translations.js  (ALL content in EN, UR, RO)
├── data/
│   └── seedData.js      (default events and blog posts)
├── App.jsx              (React Router v6 setup, HelmetProvider)
└── main.jsx
```

---

## FINAL CHECKLIST

- No emojis anywhere — use Lucide React icons only
- All 13 pages built and routed
- Full mobile responsiveness (320px to 1920px)
- 3 languages (EN / UR / RO) with RTL support for Urdu
- Language switcher in Navbar and Footer
- Events CMS with localStorage + Admin panel
- Blog CMS with localStorage + Admin panel + individual post pages
- Seed data preloaded for Events and Blog
- Admin panel password protected (madrasa2025)
- All SVG illustrations built from scratch
- All brand colors used consistently (#16663E + #E5AE65)
- CircularLogo SVG component (dark and light variants)
- Framer Motion animations throughout
- SEO: react-helmet-async, JSON-LD, OG tags on all pages
- Sticky navbar with mobile hamburger drawer
- 3 strong CTA sections on homepage
- Donate page with bank details + copy button
- Contact form saving to localStorage
- FAQ accordion on Contact page
- Gallery with lightbox
- OrnamentalDivider and GeometricPatternBg used throughout
- Footer with language switcher, all links, donate button, bank info
