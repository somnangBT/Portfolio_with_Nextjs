export type Lang = "en" | "km";

export type ThemePreset = {
  id: string;
  name: string;
  primary: string;
  hover: string;
  soft: string;
  border: string;
  glow: string;
  gradFrom: string;
  gradTo: string;
};

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "cyan",
    name: "Cyber Cyan",
    primary: "#0891b2",
    hover: "#0e7490",
    soft: "#ecfeff",
    border: "#a5f3fc",
    glow: "rgba(8, 145, 178, 0.16)",
    gradFrom: "#0891b2",
    gradTo: "#06b6d4",
  },
  {
    id: "orange",
    name: "Signal Orange",
    primary: "#ea580c",
    hover: "#c2410c",
    soft: "#fff7ed",
    border: "#fed7aa",
    glow: "rgba(234, 88, 12, 0.16)",
    gradFrom: "#ea580c",
    gradTo: "#f97316",
  },
  {
    id: "cobalt",
    name: "Electric Cobalt",
    primary: "#2563eb",
    hover: "#1d4ed8",
    soft: "#eff6ff",
    border: "#bfdbfe",
    glow: "rgba(37, 99, 235, 0.16)",
    gradFrom: "#2563eb",
    gradTo: "#3b82f6",
  },
  {
    id: "emerald",
    name: "Jade Emerald",
    primary: "#059669",
    hover: "#047857",
    soft: "#ecfdf5",
    border: "#a7f3d0",
    glow: "rgba(5, 150, 105, 0.16)",
    gradFrom: "#059669",
    gradTo: "#10b981",
  },
  {
    id: "violet",
    name: "Royal Violet",
    primary: "#7c3aed",
    hover: "#6d28d9",
    soft: "#f5f3ff",
    border: "#ddd6fe",
    glow: "rgba(124, 58, 237, 0.16)",
    gradFrom: "#7c3aed",
    gradTo: "#8b5cf6",
  },
  {
    id: "rose",
    name: "Crimson Rose",
    primary: "#e11d48",
    hover: "#be123c",
    soft: "#fff1f2",
    border: "#fecdd3",
    glow: "rgba(225, 29, 72, 0.16)",
    gradFrom: "#e11d48",
    gradTo: "#f43f5e",
  },
  {
    id: "gold",
    name: "Artisan Gold",
    primary: "#d97706",
    hover: "#b45309",
    soft: "#fffbeb",
    border: "#fde68a",
    glow: "rgba(217, 119, 6, 0.16)",
    gradFrom: "#d97706",
    gradTo: "#f59e0b",
  },
  {
    id: "onyx",
    name: "Midnight Onyx",
    primary: "#18181b",
    hover: "#09090b",
    soft: "#f4f4f5",
    border: "#d4d4d8",
    glow: "rgba(24, 24, 27, 0.14)",
    gradFrom: "#18181b",
    gradTo: "#3f3f46",
  },
];

export const PROFILE = {
  brandFirst: "YORN",
  brandLast: "Somnang",
  fullName: "YORN SOMNANG",
  fullNameKm: "យ៉ន សំណាង",
  handle: "@somnangBT",
  roleEn: "Software Engineer & Full-Stack Developer",
  roleKm: "វិស្វករសូហ្វវែរ & អ្នកអភិវឌ្ឍន៍ Full-Stack",
  email: "younsomnang4@gmail.com",
  phone: "+855 92 984 731",
  telegramHandle: "@yorn_somnnag",
  telegramUrl: "https://t.me/yorn_somnnag",
  locationEn: "Phnom Penh, Cambodia",
  locationKm: "រាជធានីភ្នំពេញ, កម្ពុជា",
  hoursEn: "Mon - Sat: 08:00 AM - 06:00 PM",
  hoursKm: "ចន្ទ - សៅរ៍: 08:00 ព្រឹក - 06:00 ល្ងាច",
  githubUrl: "https://github.com/somnangBT",
  akuruhiRepoUrl: "https://github.com/somnangBT/akuruhi-japanese-shop",
  frontendRepoUrl: "https://github.com/somnangBT/fronend_react_Shop",
  backendRepoUrl: "https://github.com/somnangBT/Backend_Laravel_Shop",
  kotlinNewsRepoUrl: "https://github.com/somnangBT/News-Android-App-With-kotlin",
  flutterBookRepoUrl: "https://github.com/somnangBT/School-Project-With-Dart_Programming",
  liveStoreUrl: "https://luckshop-kh.vercel.app/",
  liveBackendUrl: "https://backend-laravel-shop.vercel.app/",
  avatarUrl: "/images/yorn-somnang.webp",
  cutoutAvatarUrl: "/images/yorn-somnang-cutout.webp",
  cutoutLaptopAvatarUrl: "/images/yorn-somnang-cutout-2.webp",
  cutoutCasualAvatarUrl: "/images/yorn-somnang-cutout-3.webp",
  cvPdfUrl: "/CV_YORN_Somnang_SE.pdf",
};

export type BilingualText = {
  en: string;
  km: string;
};

export type ServiceItem = {
  id: string;
  iconName: "layout" | "server" | "qr";
  title: BilingualText;
  summary: BilingualText;
  deliverablesCount: BilingualText;
  scopeTitle: BilingualText;
  deliverables: BilingualText[];
  stackTags: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    id: "frontend-nextjs",
    iconName: "layout",
    title: {
      en: "Web & Cross-Platform Apps",
      km: "អភិវឌ្ឍន៍ Web & Mobile App",
    },
    summary: {
      en: "Architect fast, SEO-ready web apps with Next.js & React, plus cross-platform mobile apps powered by Kotlin Multiplatform and Flutter.",
      km: "រចនា និងសរសេរកម្មវិធីវេបសាយ Next.js / React ស្តង់ដារ SEO និងកម្មវិធីទូរស័ព្ទឆ្លង Platform ដោយ Kotlin Multiplatform និង Flutter។",
    },
    deliverablesCount: {
      en: "4 Core Deliverables",
      km: "៤ មុខងារស្នូល",
    },
    scopeTitle: {
      en: "Modern Web & Cross-Platform Mobile Interfaces",
      km: "ប្រព័ន្ធ Web & Mobile App ទំនើប និងមានប្រសិទ្ធភាពខ្ពស់",
    },
    deliverables: [
      {
        en: "Next.js 16 App Router, React 19 & TypeScript UI Architecture",
        km: "រចនាសម្ព័ន្ធ Next.js 16 App Router, React 19 និង TypeScript",
      },
      {
        en: "Kotlin Multiplatform (KMP) & Flutter Mobile App Development",
        km: "អភិវឌ្ឍកម្មវិធីទូរស័ព្ទឆ្លង Platform ដោយ Kotlin Multiplatform & Flutter",
      },
      {
        en: "Technical SEO: Dynamic Canonical, Open Graph, JSON-LD & Sitemap",
        km: "បច្ចេកទេស SEO: Dynamic Canonical, JSON-LD និង Google Search Indexing",
      },
      {
        en: "Khmer + English Bilingual UI & Persistent State Architecture",
        km: "UI ពីរភាសា (ខ្មែរ/អង់គ្លេស) និងការរក្សាទុក State ទោះ Reload ទំព័រ",
      },
    ],
    stackTags: ["Next.js", "React 19", "Kotlin Multiplatform", "Flutter", "TypeScript"],
  },
  {
    id: "backend-laravel",
    iconName: "server",
    title: {
      en: "Backend APIs & JWT Security",
      km: "Backend API & សុវត្ថិភាព JWT",
    },
    summary: {
      en: "Engineer scalable REST APIs with Java Spring Boot, C# (ASP.NET), and Laravel — secured via JWT auth, RBAC, and atomic DB locks.",
      km: "បង្កើត RESTful API ដោយប្រើ Java Spring Boot, C# (ASP.NET) និង Laravel ជាមួយ JWT Token Auth, RBAC និងសុវត្ថិភាព Database។",
    },
    deliverablesCount: {
      en: "4 Core Deliverables",
      km: "៤ មុខងារស្នូល",
    },
    scopeTitle: {
      en: "Multi-Stack Enterprise APIs, JWT Auth & Concurrency Guards",
      km: "ប្រព័ន្ធ Backend API ស្តង់ដារខ្ពស់ និងសុវត្ថិភាព JWT Token",
    },
    deliverables: [
      {
        en: "Enterprise REST APIs in Java Spring Boot, C# (ASP.NET) & Laravel 12",
        km: "អភិវឌ្ឍ REST API ដោយ Java Spring Boot, C# (ASP.NET) និង Laravel 12",
      },
      {
        en: "Stateless JWT Bearer Authentication, Refresh Flows & Sanctum Guards",
        km: "ប្រព័ន្ធការពារសុវត្ថិភាព JWT Token Auth, RBAC និង Laravel Sanctum",
      },
      {
        en: "Server-Side Order Price Verification & Atomic MySQL Row Locks",
        km: "ផ្ទៀងផ្ទាត់តម្លៃនៅ Server និងប្រើ DB Transaction / Row Locks ការពារ Oversell",
      },
      {
        en: "Soft Deletes, Admin CRUD Suites & Cloud Serverless Deployment",
        km: "គ្រប់គ្រង Soft Deletes, Ajax Admin CRUD និង Deploy លើ Cloud",
      },
    ],
    stackTags: ["Java Spring Boot", "C# (ASP.NET)", "Laravel 12", "JWT Auth", "MySQL"],
  },
  {
    id: "fintech-khqr",
    iconName: "qr",
    title: {
      en: "KHQR FinTech & Bot Automation",
      km: "ប្រព័ន្ធទូទាត់ KHQR & Telegram Bot",
    },
    summary: {
      en: "Implement EMVCo KHQR generation (TLV, CRC-16, MD5), NBC Bakong real-time verification, ABA Dual P2P, and live Telegram webhooks.",
      km: "តភ្ជាប់ប្រព័ន្ធទូទាត់ KHQR តាមស្តង់ដារ EMVCo ជាមួយ NBC Bakong Open API, ABA Direct និង Telegram Bot Real-time។",
    },
    deliverablesCount: {
      en: "4 Core Deliverables",
      km: "៤ មុខងារស្នូល",
    },
    scopeTitle: {
      en: "End-to-End Cambodia FinTech Payment & Operations Sync",
      km: "ដំណោះស្រាយទូទាត់ KHQR និងការជូនដំណឹងប្រតិបត្តិការស្វ័យប្រវត្តិ",
    },
    deliverables: [
      {
        en: "Pure JS EMVCo TLV Builder, CRC-16/CCITT & RFC 1321 MD5 Engine",
        km: "សរសេរ EMVCo TLV Builder, CRC-16 និង MD5 Hash ដោយផ្ទាល់",
      },
      {
        en: "NBC Bakong Open API Polling & Replay/Underpayment Guards",
        km: "ផ្ទៀងផ្ទាត់ការបង់ប្រាក់តាម Bakong API + ការពារ Replay & Underpayment",
      },
      {
        en: "ABA Dual-Currency Tag 40 P2P Support (Eliminating [Q0625] Errors)",
        km: "គាំទ្រ ABA Dual-Currency Tag 40 ដោះស្រាយបញ្ហាស្កេនឆ្លងធនាគារ [Q0625]",
      },
      {
        en: "1-Order-1-Live-Message Telegram Bot + Secure Secret Webhook",
        km: "Telegram Bot ១ Order = ១ សារ (editMessageText) + Secret Webhook",
      },
    ],
    stackTags: ["EMVCo KHQR", "NBC Bakong API", "ABA P2P", "Telegram Bot", "ImgBB Proxy"],
  },
];

export type ProjectCategory =
  | "All Projects"
  | "Full-Stack"
  | "Mobile Apps"
  | "FinTech / KHQR"
  | "Backend API"
  | "Frontend / UI"
  | "Automation & Bot";

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: BilingualText }[] = [
  { id: "All Projects", label: { en: "All Projects", km: "គម្រោងទាំងអស់" } },
  { id: "Full-Stack", label: { en: "Full-Stack", km: "Full-Stack" } },
  { id: "Mobile Apps", label: { en: "Mobile Apps", km: "កម្មវិធី Mobile" } },
  { id: "FinTech / KHQR", label: { en: "FinTech / KHQR", km: "FinTech / KHQR" } },
  { id: "Backend API", label: { en: "Backend API", km: "Backend API" } },
  { id: "Frontend / UI", label: { en: "Frontend / UI", km: "Frontend / UI" } },
  { id: "Automation & Bot", label: { en: "Automation & Bot", km: "Automation & Bot" } },
];

export type ProjectItem = {
  id: string;
  title: BilingualText;
  category: Exclude<ProjectCategory, "All Projects">;
  year: string;
  featured: boolean;
  clientOrScope: BilingualText;
  shortDesc: BilingualText;
  caseStudy: BilingualText;
  images: { src: string; caption: BilingualText }[];
  deliverables: BilingualText[];
  architecturePalette: { label: string; color: string }[];
  disciplineTags: string[];
  liveUrl?: string;
  githubUrl?: string;
  initialViews: number;
  initialLikes: number;
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "bakong-aba-khqr-engine",
    title: {
      en: "Bakong & ABA Dual-Mode EMVCo KHQR Engine",
      km: "ប្រព័ន្ធទូទាត់ Bakong & ABA KHQR តាមស្តង់ដារ EMVCo",
    },
    category: "FinTech / KHQR",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "LuckShop FinTech Core • NBC & ABA",
      km: "ប្រព័ន្ធទូទាត់ LuckShop • NBC & ABA",
    },
    shortDesc: {
      en: "Pure JS EMVCo TLV, CRC-16, MD5 KHQR generator paired with 3s NBC Bakong API verification and strict Laravel anti-fraud locks.",
      km: "បង្កើតកូដ KHQR តាមស្តង់ដារ EMVCo (TLV, CRC-16, MD5) ផ្ទៀងផ្ទាត់ប្រាក់ចូលស្វ័យប្រវត្តិតាម Bakong API រៀងរាល់ 3s និងការពារការបន្លំនៅ Backend។",
    },
    caseStudy: {
      en: "Engineered a dual-rail KHQR checkout module inside src/utils/khqr.js, Checkout.jsx, and OrderController.php. Solves cross-bank [Q0625] rejections by pairing NBC Bakong Dynamic Individual QR (@bkrt) with automatic check_transaction_by_md5 verification alongside Static ABA Dual-Currency P2P (Tag 29 + Tag 40). On the Laravel backend, implemented 4-layer anti-fraud protection: server-side price recalculation, toAccountId verification, USD/KHR underpayment checks, and DB::transaction lockForUpdate() replay guards.",
      km: "អភិវឌ្ឍប្រព័ន្ធទូទាត់ KHQR ពីរជម្រើសក្នុង khqr.js, Checkout.jsx និង OrderController.php។ ដោះស្រាយបញ្ហា Error [Q0625] ពេលស្កេនឆ្លងធនាគារដោយប្រើ Dynamic Bakong KHQR (@bkrt) សម្រាប់ Auto-verify តាម NBC API រៀងរាល់ 3 វិនាទី និង Static ABA Dual-Currency P2P (Tag 29 + Tag 40)។ នៅ Backend Laravel បានដាក់ការការពារ ៤ ជាន់៖ គណនាតម្លៃពី Database ផ្ទាល់, ផ្ទៀងផ្ទាត់ toAccountId, ឆែកលុយមិនគ្រប់ (USD/KHR) និង lockForUpdate() ការពារ Replay Attack។",
    },
    images: [
      {
        src: "/projects/khqr-cover.jpg",
        caption: {
          en: "Customer scanning a KHQR code to pay at checkout (photo: iMin Technology / Pexels)",
          km: "អតិថិជនស្កេនកូដ KHQR ដើម្បីទូទាត់នៅកន្លែងគិតលុយ",
        },
      },
      {
        src: "/projects/khqr-architecture.svg",
        caption: {
          en: "4-Step Backend Security & Concurrency Guard Pipeline",
          km: "ដំណើរការការពារសុវត្ថិភាព ៤ ជំហាននៅ Backend Laravel",
        },
      },
      {
        src: "/projects/luckshop-hero-live.webp",
        caption: {
          en: "Live LuckShop Hero Highlighting Bakong & ABA KHQR Checkout",
          km: "រូបភាពពិត LuckShop Hero បង្ហាញការទូទាត់ Bakong & ABA KHQR",
        },
      },
      {
        src: "/projects/admin-orders-live.webp",
        caption: {
          en: "Laravel Admin Order Requests Showing Already Paid Sync",
          km: "ផ្ទាំង Laravel Admin បង្ហាញស្ថានភាព Already Paid & Delivery Sync",
        },
      },
    ],
    deliverables: [
      { en: "EMVCo TLV + CRC-16/CCITT + RFC 1321 MD5", km: "EMVCo TLV + CRC-16 + MD5 (Pure JS)" },
      { en: "ABA Tag 40 Dual-Currency P2P Fix", km: "ដោះស្រាយ [Q0625] ដោយ ABA Tag 40 Dual P2P" },
      { en: "3s Auto-Poll via Server Bearer Proxy", km: "Polling 3s តាម Backend Proxy លាក់ Token" },
      { en: "Replay, Amount & Receiver Validation", km: "ការពារ Replay, Underpayment & Wrong Account" },
    ],
    architecturePalette: [
      { label: "EMVCo TLV", color: "#0891B2" },
      { label: "CRC-16/CCITT", color: "#EA580C" },
      { label: "RFC1321 MD5", color: "#10B981" },
      { label: "lockForUpdate", color: "#1E293B" },
    ],
    disciplineTags: ["#EMVCo", "#BakongAPI", "#ABA_KHQR", "#AntiFraud"],
    liveUrl: PROFILE.liveStoreUrl,
    githubUrl: PROFILE.frontendRepoUrl,
    initialViews: 420,
    initialLikes: 64,
  },
  {
    id: "luckshop-ecommerce",
    title: {
      en: "LuckShop Cambodia Full-Stack E-Commerce",
      km: "គេហទំព័រលក់ទំនិញអនឡាញ LuckShop Cambodia",
    },
    category: "Full-Stack",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Production Storefront • Vercel Cloud",
      km: "ប្រព័ន្ធពាណិជ្ជកម្មអេឡិចត្រូនិក Live លើ Vercel",
    },
    shortDesc: {
      en: "Live React + Laravel e-commerce store featuring dual USD/KHR pricing, searchable category directory, and 3-stage delivery tracker.",
      km: "វេបសាយលក់ទំនិញអនឡាញពេញលេញ (React + Laravel) គាំទ្រតម្លៃដុល្លារ/រៀល កន្ត្រកទំនិញ ប្រូម៉ូកូដ និងតាមដានការដឹកជញ្ជូន ៣ ដំណាក់កាល។",
    },
    caseStudy: {
      en: "Built and deployed a complete online retail platform (luckshop-kh.vercel.app) backed by serverless Laravel 12 APIs (backend-laravel-shop.vercel.app). Includes Sanctum token authentication, persistent sessionStorage checkout drafts, auto-filled saved delivery profiles, live 5-second order status tracking (Admin Approve -> Delivering -> Completed), and verified Technical SEO with dynamic per-route canonical links, sitemap.xml, and Store JSON-LD structured data.",
      km: "សាងសង់ និង Deploy ប្រព័ន្ធលក់ទំនិញអនឡាញពេញលេញ (luckshop-kh.vercel.app) ភ្ជាប់ជាមួយ Laravel 12 Serverless API (backend-laravel-shop.vercel.app)។ រួមមាន Sanctum Auth, ការរក្សាទុក Draft Checkout, តាមដានដឹកជញ្ជូន Live រៀងរាល់ 5 វិនាទី និងកែលម្អ Technical SEO (Dynamic Canonical, Sitemap, JSON-LD និង Googlebot Hero Visibility)។",
    },
    images: [
      {
        src: "/projects/luckshop-hero-live.webp",
        caption: {
          en: "Live Homepage & 3-Slide Showcase Carousel (luckshop-kh.vercel.app)",
          km: "ទំព័រដើមពិត & Hero Showcase Carousel លើ luckshop-kh.vercel.app",
        },
      },
      {
        src: "/projects/luckshop-product-detail-live.webp",
        caption: {
          en: "Live Product Detail Gallery with Dual USD/KHR Pricing",
          km: "ទំព័រលម្អិតទំនិញពិត ជាមួយតម្លៃដុល្លារ/រៀល & Add-to-Cart",
        },
      },
      {
        src: "/projects/luckshop-about-founder-live.webp",
        caption: {
          en: "Live About & Founder Section (/about)",
          km: "ទំព័រស្ថាបនិក & អ្នកអភិវឌ្ឍន៍ (/about)",
        },
      },
      {
        src: "/projects/luckshop-seo.svg",
        caption: {
          en: "Dynamic Canonical, JSON-LD & Googlebot Indexing Optimization",
          km: "ការរៀបចំ Technical SEO, JSON-LD និង Google Search Console",
        },
      },
    ],
    deliverables: [
      { en: "Dual-Currency USD & KHR Pricing", km: "គណនាតម្លៃជាដុល្លារ (USD) & រៀល (KHR)" },
      { en: "Live 3-Stage Delivery Progress Tracker", km: "តាមដានការដឹកជញ្ជូន ៣ ដំណាក់កាល Live" },
      { en: "Dynamic Route Meta, Canonical & JSON-LD", km: "Dynamic SEO Meta, Canonical & JSON-LD" },
      { en: "Persistent Auth, Cart & Delivery Profile", km: "រក្សាទុក Auth, Cart & អាសយដ្ឋានស្វ័យប្រវត្តិ" },
    ],
    architecturePalette: [
      { label: "React 19", color: "#06B6D4" },
      { label: "Laravel 12", color: "#EA580C" },
      { label: "Vercel CI/CD", color: "#0F172A" },
      { label: "JSON-LD SEO", color: "#10B981" },
    ],
    disciplineTags: ["#FullStack", "#React19", "#Laravel", "#Vercel"],
    liveUrl: PROFILE.liveStoreUrl,
    githubUrl: PROFILE.frontendRepoUrl,
    initialViews: 518,
    initialLikes: 79,
  },
  {
    id: "laravel-admin-rest-api",
    title: {
      en: "Laravel 12 REST API & Admin Operations Suite",
      km: "ប្រព័ន្ធ Laravel 12 REST API & Admin Dashboard",
    },
    category: "Backend API",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Backend Architecture • PHP 8.2 / MySQL",
      km: "ស្ថាបត្យកម្ម Backend • PHP 8.2 / MySQL",
    },
    shortDesc: {
      en: "Role-protected Laravel admin panel and Sanctum API with single-page product modals, SoftDeletes integrity, and atomic stock control.",
      km: "ប្រព័ន្ធគ្រប់គ្រងហាង Backend ប្រើ Laravel Sanctum ជាមួយ Modal បង្កើតទំនិញដោយមិន Reload ទំព័រ SoftDeletes ការពារទិន្នន័យ និងកាត់ស្តុកក្នុង Transaction។",
    },
    caseStudy: {
      en: "Designed a unified backend serving both web Blade Admin views and external REST API consumers. Eliminated page-reload interruptions by refactoring Product Creation into reusable shared Bootstrap/CSS modals across products, categories, and dashboard views while preserving contextual cat_id preselection. Protected product history via SoftDeletes so historical order items never break foreign-key constraints, and implemented throttle middleware + Sanctum ownership authorization across cart and order cancellation endpoints.",
      km: "រចនា Backend តែមួយសម្រាប់បម្រើទាំង Admin Dashboard និង React REST API។ បង្កើត Modal បញ្ចូលទំនិញរួមគ្នានៅលើទំព័រ Index/Dashboard/Category ដោយរក្សា cat_id ស្វ័យប្រវត្តិ ប្រើ SoftDeletes ការពារ Foreign Key ពេលលុបទំនិញ និងដាក់ Rate Limiting + Sanctum Ownership Guard លើ Endpoints ទាំងអស់។",
    },
    images: [
      {
        src: "/projects/admin-orders-live.webp",
        caption: {
          en: "Live Laravel Order Requests & Payment Verification Queue (/orders)",
          km: "ផ្ទាំងគ្រប់គ្រងការបញ្ជាទិញ និងផ្ទៀងផ្ទាត់ការបង់ប្រាក់ពិត (/orders)",
        },
      },
      {
        src: "/projects/admin-dashboard-live.webp",
        caption: {
          en: "Live Admin Dashboard KPIs & Cambodia Time Widget (/dashboard)",
          km: "ផ្ទាំង Dashboard បង្ហាញស្ថិតិស្តុក និងម៉ោងប្រទេសកម្ពុជាពិត (/dashboard)",
        },
      },
      {
        src: "/projects/admin-products-live.webp",
        caption: {
          en: "Live Inventory Table & Product Management (/products)",
          km: "តារាងគ្រប់គ្រងទំនិញ និងស្តុកពិត (/products)",
        },
      },
      {
        src: "/projects/admin-modal-live.webp",
        caption: {
          en: "Single-Page Add New Product Modal (Zero Page Reload)",
          km: "ប្រព័ន្ធ Modal បង្កើតទំនិញថ្មីដោយមិន Reload ទំព័រ",
        },
      },
      {
        src: "/projects/laravel-api.svg",
        caption: {
          en: "Laravel 12 Admin Console & Verified Sanctum API Routes",
          km: "ផ្ទាំងគ្រប់គ្រង Admin និងបញ្ជី REST API Endpoints",
        },
      },
    ],
    deliverables: [
      { en: "Laravel Sanctum Token & Ownership Auth", km: "សុវត្ថិភាព API ដោយ Sanctum + Policy" },
      { en: "Atomic Inventory Decrement & Cancel Restock", km: "កាត់ស្តុក និងបូកស្តុកវិញក្នុង Transaction" },
      { en: "Unified In-Page CRUD Modal System", km: "ប្រព័ន្ធ Modal បង្កើតទំនិញមិន Reload ទំព័រ" },
      { en: "Rate-Limited Auth, Recovery & Contact APIs", km: "ដាក់ Throttle ការពារ Brute-force & Spam" },
    ],
    architecturePalette: [
      { label: "PHP 8.2+", color: "#7C3AED" },
      { label: "Sanctum Auth", color: "#0891B2" },
      { label: "SoftDeletes", color: "#EA580C" },
      { label: "MySQL ACID", color: "#0F172A" },
    ],
    disciplineTags: ["#Laravel12", "#PHP8", "#MySQL", "#RESTAPI"],
    liveUrl: PROFILE.liveBackendUrl,
    githubUrl: PROFILE.backendRepoUrl,
    initialViews: 365,
    initialLikes: 52,
  },
  {
    id: "telegram-order-webhook-bot",
    title: {
      en: "Telegram Live Order Bot & Webhook Pipeline",
      km: "ប្រព័ន្ធ Telegram Bot គ្រប់គ្រងការបញ្ជាទិញ Real-time",
    },
    category: "Automation & Bot",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Operations Automation • Webhook + Proxy",
      km: "ស្វ័យប្រវត្តិកម្មប្រតិបត្តិការ • Webhook",
    },
    shortDesc: {
      en: "1-Order-1-Live-Message Telegram bot using in-place editMessageText, secret-token callback approval, and ImgBB slip proxy upload.",
      km: "Telegram Bot ដែលប្រើ ១ សារកែសម្រួលដដែល (editMessageText) ដោយមិន Spam, អនុម័តការដឹកជញ្ជូនពី Telegram និង Proxy បង្ហោះវិក្កយបត្រដោយសុវត្ថិភាព។",
    },
    caseStudy: {
      en: "Built syncTelegramOrderMessage() in OrderController.php so every order creates one unified Telegram message and persists its telegram_message_id. Whenever status shifts via the Admin dashboard, delivery approval, customer cancellation, or Telegram inline buttons, the bot edits the same card in place via editMessageText. Secured /api/telegram/webhook with hash_equals verification against X-Telegram-Bot-Api-Secret-Token and chat ID checks, plus proxied ABA payment slip uploads through Laravel to keep ImgBB API credentials off the browser.",
      km: "បង្កើតមុខងារ syncTelegramOrderMessage() ដែលរក្សាទុក telegram_message_id សម្រាប់ Order នីមួយៗ រួចកែប្រែសារចាស់ដដែលតាម editMessageText ពេល Admin អនុម័ត ឬអតិថិជន Cancel។ ការពារ Webhook ដោយផ្ទៀងផ្ទាត់ X-Telegram-Bot-Api-Secret-Token (hash_equals) និង Chat ID ព្រមទាំងបង្កើត /api/upload-slip Proxy លាក់ ImgBB API Key នៅ Backend។",
    },
    images: [
      {
        src: "/projects/telegram-bot.svg",
        caption: {
          en: "Interactive Telegram Inline Button Approval Card",
          km: "កាតបញ្ជាទិញ Telegram ជាមួយប៊ូតុង Approve ផ្ទាល់",
        },
      },
      {
        src: "/projects/admin-orders-live.webp",
        caption: {
          en: "Synced Laravel Admin Order Requests Panel",
          km: "ផ្ទាំងបញ្ជាទិញ Laravel Admin ដែល Sync ជាមួយ Telegram Bot",
        },
      },
      {
        src: "/projects/laravel-api.svg",
        caption: {
          en: "Webhook Secret Verification & Slip Proxy Architecture",
          km: "សុវត្ថិភាព Telegram Webhook និង API Slip Upload Proxy",
        },
      },
    ],
    deliverables: [
      { en: "1-Order-1-Message editMessageText Sync", km: "កែសារចាស់ដដែល (No Chat Spam)" },
      { en: "Timing-Safe Webhook Secret Validation", km: "ផ្ទៀងផ្ទាត់ Secret Token ដោយ hash_equals" },
      { en: "Inline Callback Buttons (Approve / Complete)", km: "ចុច Approve ការដឹកជញ្ជូនផ្ទាល់ក្នុង Telegram" },
      { en: "Authenticated Laravel-to-ImgBB Slip Proxy", km: "API Proxy បង្ហោះរូប Slip លាក់ API Key" },
    ],
    architecturePalette: [
      { label: "Telegram API", color: "#0284C7" },
      { label: "hash_equals", color: "#10B981" },
      { label: "Webhook Guard", color: "#F59E0B" },
      { label: "ImgBB Proxy", color: "#1E293B" },
    ],
    disciplineTags: ["#TelegramBot", "#Webhook", "#Automation", "#Security"],
    githubUrl: PROFILE.backendRepoUrl,
    initialViews: 294,
    initialLikes: 48,
  },
  {
    id: "interactive-showcase-catalog-ui",
    title: {
      en: "Multi-Media Hero Carousel & Paginated Directory UI",
      km: "ប្រព័ន្ធ Hero Carousel និងតារាង Pagination ទំនិញ",
    },
    category: "Frontend / UI",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Frontend Architecture • Custom React UI",
      km: "Frontend UI Engineering • React",
    },
    shortDesc: {
      en: "Custom 3-slot auto-advancing showcase carousel supporting MP4/images/embeds, paired with a searchable /categories & 4x2 grid.",
      km: "ប្រព័ន្ធ Carousel ៣ ទម្រង់ (វីដេអូ MP4, រូបភាព, Embed) ជាមួយទំព័រស្វែងរកប្រភេទទំនិញ (/categories) និង Pagination 4x2។",
    },
    caseStudy: {
      en: "Engineered Hero.jsx and shared src/utils/pagination.js to deliver fluid discovery without bloating bundle size. The showcase carousel coordinates video playback completion, iframe fallbacks, mute state, Ken Burns motion, and interactive thumbnails cleanly. On the catalog side, built a dedicated /categories view and controlled CardProduct component fixed to 8 items per page (4x2 desktop grid) with instant client-side filtering and Googlebot visibility optimization (reduced animation delay + prefers-reduced-motion fallback).",
      km: "សរសេរ Hero Carousel ផ្ទាល់ខ្លួនក្នុង Hero.jsx និងបណ្ណាល័យ pagination.js ដោយមិនពឹង Library ធំៗ។ គាំទ្រការចាក់វីដេអូ MP4 បន្តបន្ទាប់ ការផ្អាកពេល Hover, Mute/Unmute, ទំព័រស្វែងរក /categories, Grid 4x2 ត្រឹម 8 ផលិតផលក្នុង ១ ទំព័រ និងកែសម្រួល CSS ឱ្យ Googlebot មើលឃើញ Hero ច្បាស់។",
    },
    images: [
      {
        src: "/projects/luckshop-categories-live.webp",
        caption: {
          en: "Live Searchable Categories Directory (/categories)",
          km: "ទំព័រស្វែងរកប្រភេទទំនិញពិត (/categories)",
        },
      },
      {
        src: "/projects/luckshop-products-live.webp",
        caption: {
          en: "Live Category Filter Pills & 4x2 Products Grid",
          km: "របារ Filter តាមប្រភេទទំនិញ និង Grid 4x2",
        },
      },
      {
        src: "/projects/luckshop-pagination-live.webp",
        caption: {
          en: "Live Client Pagination Bar (Page 1 / 2 • 8 Items per Page)",
          km: "ប្រព័ន្ធ Pagination ពិតនៅខាងក្រោមតារាងទំនិញ",
        },
      },
      {
        src: "/projects/hero-pagination-ui.svg",
        caption: {
          en: "Carousel & Pagination Component Architecture",
          km: "ស្ថាបត្យកម្ម Component Carousel និង Pagination",
        },
      },
    ],
    deliverables: [
      { en: "Video / Image / Embed 3-Slot Carousel", km: "Carousel ចាក់ Video MP4 / Image / Embed" },
      { en: "Controlled & Standalone Category Filtering", km: "Filter តាម Category ទាំង Home និង /categories" },
      { en: "Reusable React Pagination Controls", km: "Pagination Utility ប្រើរួមគ្នាបាន" },
      { en: "Googlebot Zero-Delay Hero Visibility", km: "កែ SEO CSS ឱ្យ Crawler Render ឃើញ Hero" },
    ],
    architecturePalette: [
      { label: "React Hooks", color: "#0891B2" },
      { label: "CSS Motion", color: "#EA580C" },
      { label: "A11y / Motion", color: "#059669" },
      { label: "CRA Build", color: "#18181B" },
    ],
    disciplineTags: ["#React", "#CSS", "#Pagination", "#UIEngineering"],
    liveUrl: `${PROFILE.liveStoreUrl}categories`,
    githubUrl: PROFILE.frontendRepoUrl,
    initialViews: 248,
    initialLikes: 41,
  },
  {
    id: "akuruhi-japanese-shop",
    title: {
      en: "Akuruhi Japanese Food & Beverage Store",
      km: "ប្រព័ន្ធលក់ម្ហូបអាហារជប៉ុន Akuruhi Japanese Shop",
    },
    category: "Full-Stack",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Next.js 16 • Supabase • Gemini AI",
      km: "Next.js 16 • Supabase • Gemini AI",
    },
    shortDesc: {
      en: "Japanese F&B retail & supply store built with Next.js 16, Supabase, Motion, Gemini AI, 18-page Quotation PDF modal, and QR/Telegram checkout.",
      km: "ប្រព័ន្ធផ្គត់ផ្គង់អាហារជប៉ុនសាងសង់ដោយ Next.js 16, Supabase, Gemini AI, Quotation PDF ១៨ ទំព័រ, Export Excel និងទូទាត់ QR / Telegram។",
    },
    caseStudy: {
      en: "Built the full-stack Akuruhi Japanese Shop platform (github.com/somnangBT/akuruhi-japanese-shop) on Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Supabase database & cloud storage. Implemented AuthGate role-protected AdminDashboard, CustomerOrdersView, client-side image optimization, interactive 18-page wholesale QuotationPdfModal, xlsx spreadsheet exports, Gemini AI API integration (@google/genai), and QR code + Telegram order checkout.",
      km: "អភិវឌ្ឍប្រព័ន្ធ Akuruhi Japanese Shop ដោយប្រើ Next.js 16, React 19, TypeScript, Tailwind v4 និង Supabase (Database & Storage)។ រួមមានប្រព័ន្ធ AuthGate Admin Dashboard, កន្លែងមើលបញ្ជីតម្លៃ Quotation PDF ១៨ ទំព័រ, ការនាំចេញទិន្នន័យ Excel (xlsx), Gemini AI API និងការទូទាត់ QR / Telegram Checkout។",
    },
    images: [
      {
        src: "/projects/akuruhi-storefront.svg",
        caption: {
          en: "Akuruhi Japanese Shop Next.js 16 + Supabase + Gemini AI Architecture",
          km: "ស្ថាបត្យកម្ម Next.js 16, Supabase និង Gemini AI របស់ Akuruhi Shop",
        },
      },
      {
        src: "/projects/akuruhi-hero-asset.webp",
        caption: {
          en: "Japanese Culinary & Beverage Spread Visual Asset",
          km: "រូបភាព Hero ម្ហូបអាហារ និងភេសជ្ជៈជប៉ុន",
        },
      },
      {
        src: "/projects/akuruhi-wagyu-asset.webp",
        caption: {
          en: "Premium A5 Wagyu Catalog Asset from Repository",
          km: "រូបភាពផលិតផល Wagyu A5 ក្នុងប្រព័ន្ធ",
        },
      },
      {
        src: "/projects/akuruhi-quotation-p1.webp",
        caption: {
          en: "18-Page Wholesale Quotation PDF Modal Cover (page_01.jpg)",
          km: "គម្របតារាងតម្លៃ Quotation PDF ១៨ ទំព័រ",
        },
      },
    ],
    deliverables: [
      { en: "Next.js 16 + Supabase DB & Cloud Storage", km: "Next.js 16 + Supabase DB & Storage" },
      { en: "QR Code + Telegram Checkout Workflow", km: "ប្រព័ន្ធទូទាត់ QR & Telegram Checkout" },
      { en: "18-Page Quotation PDF & Excel Export", km: "Quotation PDF ១៨ ទំព័រ & Export Excel" },
      { en: "Role-Based AdminDashboard & AuthGate", km: "ប្រព័ន្ធ AuthGate & Real-time Admin UI" },
    ],
    architecturePalette: [
      { label: "Next.js 16", color: "#18181B" },
      { label: "Supabase", color: "#10B981" },
      { label: "Gemini AI", color: "#2563EB" },
      { label: "Akuruhi Rose", color: "#E11D48" },
    ],
    disciplineTags: ["#NextJS16", "#Supabase", "#GeminiAI", "#TypeScript"],
    githubUrl: PROFILE.akuruhiRepoUrl,
    initialViews: 384,
    initialLikes: 62,
  },
  {
    id: "kotlin-football-news-android",
    title: {
      en: "Football Live Score & Sports News Android App",
      km: "កម្មវិធី Android ព័ត៌មាន & លទ្ធផលបាល់ទាត់ (Kotlin)",
    },
    category: "Mobile Apps",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Native Android • Kotlin & Jetpack Compose",
      km: "កម្មវិធី Android • Kotlin & Jetpack Compose",
    },
    shortDesc: {
      en: "Jetpack Compose Android app built with MVVM architecture, Retrofit live football scores & sports news APIs, Coroutines, and Firebase Auth/Firestore.",
      km: "កម្មវិធី Android ដោយប្រើ Kotlin Jetpack Compose, ស្ថាបត្យកម្ម MVVM, Retrofit API លទ្ធផលបាល់ទាត់ & ព័ត៌មាន និង Firebase Auth/Firestore។",
    },
    caseStudy: {
      en: "Built a native Android application in Kotlin and Jetpack Compose (Material 3, minSdk 24, compileSdk 36). Architected using clean MVVM + Repository separation across FootballViewModel, NewsViewModel, LoginViewModel, and Navigation Compose animated screen transitions (Welcome, Login, Register, VerifyEmail, Home, MatchDetail, News, NewsDetail, and Profile). Consumes dual REST endpoints (FootBallApi live scores and NewsApi sports headlines) via Retrofit 2.11 + Gson + Kotlin Coroutines, paired with Firebase Authentication and Cloud Firestore persistence.",
      km: "អភិវឌ្ឍកម្មវិធី Android ដើមដោយប្រើ Kotlin និង Jetpack Compose (Material 3)។ រចនាតាមស្ថាបត្យកម្ម MVVM + Repository (FootballViewModel, NewsViewModel, LoginViewModel) និង Navigation Compose ភ្ជាប់ Screen ជាច្រើនដូចជា Login, VerifyEmail, Home (MatchCard), MatchDetail, News, NewsDetail និង Profile។ តភ្ជាប់ API ពីរ (FootBallApi លទ្ធផលបាល់ទាត់ & NewsApi ព័ត៌មានកីឡា) តាម Retrofit 2.11 + Coroutines និងគ្រប់គ្រងគណនីដោយ Firebase Auth & Cloud Firestore។",
    },
    images: [
      {
        src: "/projects/kotlin-football-news-ui.svg",
        caption: {
          en: "Jetpack Compose Live MatchCard, News Feed & Firebase Verification UI",
          km: "ទម្រង់ Jetpack Compose MatchCard, ព័ត៌មានកីឡា និង Firebase Auth",
        },
      },
      {
        src: "/projects/kotlin-football-mvvm-arch.svg",
        caption: {
          en: "Kotlin MVVM Clean Architecture: Compose → ViewModel → Repository → Retrofit/Firebase",
          km: "ស្ថាបត្យកម្ម MVVM ក្នុង Kotlin: Compose → ViewModel → Repository → API",
        },
      },
    ],
    deliverables: [
      { en: "Jetpack Compose M3 + Animated NavHost", km: "Jetpack Compose M3 & NavHost Transitions" },
      { en: "MVVM + Dual Retrofit 2 / Coroutines APIs", km: "MVVM + Retrofit 2 & Coroutines (Live/News)" },
      { en: "Firebase Auth, Email Verify & Firestore", km: "Firebase Auth, Verify Email & Firestore" },
    ],
    architecturePalette: [
      { label: "Kotlin 11", color: "#7C3AED" },
      { label: "Compose M3", color: "#6200EE" },
      { label: "Retrofit 2", color: "#0284C7" },
      { label: "Firebase", color: "#D97706" },
    ],
    disciplineTags: ["#Kotlin", "#JetpackCompose", "#MVVM", "#Firebase"],
    githubUrl: PROFILE.kotlinNewsRepoUrl,
    initialViews: 312,
    initialLikes: 49,
  },
  {
    id: "flutter-bookstore-dart",
    title: {
      en: "Cross-Platform Book Store Mobile App (Flutter)",
      km: "កម្មវិធីទូរស័ព្ទលក់សៀវភៅអនឡាញ (Flutter & Dart)",
    },
    category: "Mobile Apps",
    year: "2026",
    featured: true,
    clientOrScope: {
      en: "Cross-Platform Mobile • Flutter & SQLite",
      km: "កម្មវិធី Mobile ឆ្លង Platform • Flutter & SQLite",
    },
    shortDesc: {
      en: "Cross-platform Android/iOS book store application in Flutter & Dart featuring GetX state management, local SQLite persistence, and Khmer typography.",
      km: "កម្មវិធីលក់សៀវភៅលើ Android/iOS បង្កើតដោយ Flutter & Dart ប្រើ GetX state management, SQLite (sqflite) និងពុម្ពអក្សរខ្មែរផ្ទាល់។",
    },
    caseStudy: {
      en: "Engineered a complete cross-platform mobile Book Store application targeting Android and iOS using Flutter and Dart SDK 3.10. Implemented a 12-screen shopping & account journey (Startup, Main, Home, BookDetail, Search, Favorite, Cart with real-time count badges, Checkout total aggregation, Account, Login, Register, and ForgetPassword) driven by GetX reactive controllers (CategoryController, ProductController, OrderController). Built offline-capable data persistence via sqflite (book.db managed by DbManager & OrderService), SharedPreferences, FileStorageManager, and bundled Khmer variable fonts (Hanuman, KantumruyPro, NotoSansKhmer).",
      km: "អភិវឌ្ឍកម្មវិធីទូរស័ព្ទលក់សៀវភៅពេញលេញសម្រាប់ Android & iOS ដោយប្រើ Flutter & Dart 3.10។ មាន ១២ Screen សំខាន់ៗរួមមាន Home (បែងចែកប្រភេទ ប្រលោមលោក, បច្ចេកវិទ្យា, សាសនា), BookDetail, Search, Favorite, Cart, Checkout និង Auth គ្រប់គ្រង State ដោយ GetX (OrderController, ProductController)។ រក្សាទុកទិន្នន័យក្នុង SQLite (book.db តាម sqflite) & SharedPreferences ព្រមទាំងភ្ជាប់ពុម្ពអក្សរខ្មែរ Hanuman, KantumruyPro និង NotoSansKhmer។",
    },
    images: [
      {
        src: "/projects/flutter-bookstore-ui.svg",
        caption: {
          en: "Flutter Book Store UI (#570742 Theme) with Cart Badges & Categories",
          km: "ទម្រង់ UI កម្មវិធី Book Store Flutter (#570742) & Cart Checkout",
        },
      },
      {
        src: "/projects/flutter-bookstore-arch.svg",
        caption: {
          en: "Flutter GetX Controllers, OrderService & sqflite Local Database Flow",
          km: "ស្ថាបត្យកម្ម GetX Controllers និងការផ្ទុកទិន្នន័យ SQLite (book.db)",
        },
      },
    ],
    deliverables: [
      { en: "Flutter 12-Screen Storefront & Auth Flow", km: "១២ Screen ពេញលេញ (Home, Cart, Checkout, Auth)" },
      { en: "GetX State & SQLite (sqflite book.db)", km: "GetX Controllers & SQLite Local DB (book.db)" },
      { en: "Khmer Fonts (Hanuman & KantumruyPro)", km: "គាំទ្រ Font ខ្មែរ (Hanuman, KantumruyPro)" },
    ],
    architecturePalette: [
      { label: "Flutter / Dart", color: "#0284C7" },
      { label: "Plum #570742", color: "#570742" },
      { label: "GetX State", color: "#9333EA" },
      { label: "SQLite DB", color: "#10B981" },
    ],
    disciplineTags: ["#Flutter", "#Dart", "#GetX", "#SQLite"],
    githubUrl: PROFILE.flutterBookRepoUrl,
    initialViews: 295,
    initialLikes: 47,
  },
];

export type ExperienceCard = {
  id: string;
  badge: string;
  organization: BilingualText;
  role: BilingualText;
  period: string;
  summary: BilingualText;
};

export const EXPERIENCES: ExperienceCard[] = [
  {
    id: "luckshop-founder",
    badge: "LS",
    organization: {
      en: "LuckShop Cambodia",
      km: "LuckShop Cambodia",
    },
    role: {
      en: "Founder & Full-Stack Engineer",
      km: "ស្ថាបនិក & អ្នកអភិវឌ្ឍន៍ Full-Stack",
    },
    period: "2025 – Present",
    summary: {
      en: "Architected & deployed React 19 storefront and Laravel 12 serverless backend with full order lifecycle & SEO.",
      km: "រចនា និង Deploy ប្រព័ន្ធលក់ទំនិញអនឡាញ React 19 + Laravel 12 ពេញលេញលើ Vercel Cloud។",
    },
  },
  {
    id: "khqr-fintech",
    badge: "KH",
    organization: {
      en: "Bakong & ABA KHQR Systems",
      km: "ប្រព័ន្ធទូទាត់ Bakong & ABA KHQR",
    },
    role: {
      en: "FinTech Payment Developer",
      km: "អ្នកអភិវឌ្ឍន៍ប្រព័ន្ធទូទាត់ KHQR",
    },
    period: "2025 – 2026",
    summary: {
      en: "Built EMVCo KHQR TLV/CRC-16/MD5 generator, 3s NBC Bakong polling, ABA Tag 40 P2P, and server anti-fraud guards.",
      km: "បង្កើត EMVCo KHQR, ផ្ទៀងផ្ទាត់ NBC Bakong Real-time, ABA P2P Tag 40 និងការពារការបន្លំនៅ Server។",
    },
  },
  {
    id: "akuruhi-nextjs-system",
    badge: "AK",
    organization: {
      en: "Akuruhi Japanese Shop",
      km: "Akuruhi Japanese Shop",
    },
    role: {
      en: "Next.js & Supabase Engineer",
      km: "វិស្វករ Next.js & Supabase",
    },
    period: "2026",
    summary: {
      en: "Built Next.js 16 F&B supply store with Supabase, Gemini AI, Motion, 18-page Quotation PDF, Excel exports, and QR/Telegram checkout.",
      km: "សាងសង់ប្រព័ន្ធ Next.js 16 + Supabase + Gemini AI ជាមួយ Quotation PDF, Excel Export និង QR / Telegram Checkout។",
    },
  },
  {
    id: "beltei-web-developer-intern",
    badge: "BI",
    organization: {
      en: "BELTEI International University",
      km: "សាកលវិទ្យាល័យអន្តរជាតិ ប៊ែលធី",
    },
    role: {
      en: "Web Developer Intern",
      km: "និស្សិតហាត់ការ Web Developer",
    },
    period: "3 Months",
    summary: {
      en: "Completed a 3-month web development internship at BELTEI International University, building and maintaining university web pages.",
      km: "ហាត់ការផ្នែកអភិវឌ្ឍន៍គេហទំព័ររយៈពេល ៣ ខែ នៅសាកលវិទ្យាល័យអន្តរជាតិ ប៊ែលធី សាងសង់ និងថែទាំទំព័រគេហទំព័រសាកលវិទ្យាល័យ។",
    },
  },
];

export const TECH_STACK_GROUPS = [
  {
    group: { en: "Web Frontend & UI", km: "ផ្នែក Web Frontend" },
    items: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Motion / Tailwind v4",
      "Quotation PDF UI",
      "Responsive UI & SEO",
    ],
  },
  {
    group: { en: "Mobile Cross-Platform", km: "ផ្នែក Mobile App (ឆ្លង Platform)" },
    items: [
      "Kotlin Multiplatform (KMP)",
      "Flutter",
      "Cross-Platform App UI",
      "Shared Business Logic",
      "REST & JWT Client Sync",
      "Persistent Offline State",
    ],
  },
  {
    group: { en: "Backend APIs & Auth", km: "ផ្នែក Backend & សុវត្ថិភាព API" },
    items: [
      "Java Spring Boot",
      "C# (ASP.NET)",
      "Laravel 12 (PHP 8.2+)",
      "JWT Authentication",
      "Laravel Sanctum",
      "MySQL & Supabase DB",
      "DB Transactions & Row Locks",
    ],
  },
  {
    group: { en: "FinTech, AI & Cloud Ops", km: "FinTech, AI & DevOps" },
    items: [
      "EMVCo KHQR (TLV / CRC16)",
      "NBC Bakong Open API",
      "Google Gemini AI SDK",
      "Telegram Bot Webhook",
      "Git & GitHub",
      "Vercel / Netlify",
    ],
  },
];

export const COPY = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      work: "Work",
      experience: "Experience",
      about: "About",
      contact: "Contact",
      cv: "CV",
      cms: "Dev CMS",
      letsTalk: "Let's Talk",
      shareTooltip: "Copy view-only link",
      copied: "Link copied!",
      readonlyBadge: "View-only preview",
    },
    hero: {
      statusPill: "OPEN FOR SOFTWARE ENGINEERING ROLES",
      titleLine1: "YORN SOMNANG",
      titleLine2: "Junior Developer",
      subtitle:
        "Full-Stack Software Engineer building Next.js web platforms, Kotlin Multiplatform & Flutter mobile apps, Java Spring Boot / C# ASP.NET / Laravel APIs with JWT security, and NBC Bakong KHQR FinTech integrations.",
      exploreBtn: "Explore Projects",
      talkBtn: "Let's Talk",
      downloadCvBtn: "Download CV",
      expLabel: "Full-Stack",
      expSub: "Web • Mobile • Multi-Backend",
      tag1: "Next.js, React & Flutter / KMP",
      tag2: "Spring Boot, C# ASP.NET & Laravel",
      tag3: "JWT Security & Bakong KHQR",
      ratingBadge: "Production Deployed",
      excellenceTitle: "Software Engineering",
      excellenceSub: "Web, Mobile & Enterprise APIs",
    },
    services: {
      eyebrow: "CAPABILITIES & ARCHITECTURE",
      title: "Engineering Services Built for",
      titleEnd: "Growth.",
      rightSummary:
        "End-to-end execution spanning Next.js, Kotlin Multiplatform & Flutter, Java Spring Boot / C# ASP.NET / Laravel APIs with JWT, and Bakong KHQR.",
    },
    projects: {
      eyebrow: "SELECTED WORK",
      title: "Featured Engineering",
      titleEnd: "Archives.",
      featured: "Featured",
      noResults: "No projects match this filter yet.",
    },
    experience: {
      eyebrow: "EXPERIENCE & TECH STACK",
      title: "Built Systems &",
      titleEnd: "Core Stack.",
      subtitle:
        "Hands-on experience shipping live full-stack web systems, cross-platform mobile architecture, FinTech KHQR clearing workflows, and enterprise APIs.",
      stackHeading: "Technical Stack & Engineering Tools",
      badgeHeading: "Course Completion Badge",
      badgeTitle: "Claude Code 101 — Claude Academy",
      badge2Title: "Claude Code in Action — Claude Academy",
      badge3Title: "Python Essentials 1 — Cisco Networking Academy",
      badge3Sub: "Verified badge issued by Cisco · December 21, 2026",
      badge4Title: "SQL (Basic) — HackerRank",
      badge4Sub: "Skill certification earned December 22, 2026",
      badge5Title: "Frontend Developer (React) — HackerRank",
      badge5Sub: "Skill certification earned December 22, 2026",
      badge6Title: "Introduction to Cybersecurity — Cisco Networking Academy",
      badge6Sub: "Verified badge issued by Cisco · December 27, 2026",
      badgeSub: "Course completion badge issued December 21, 2026",
      badgeVerify: "Verify badge",
    },
    about: {
      eyebrow: "ABOUT ME",
      title: "Engineering Reliable Software from",
      titleEnd: "UI to Database.",
      bio: "I'm Yorn Somnang, a Software Engineer in Phnom Penh focused on shipping complete, dependable applications end-to-end. My daily engineering work spans Next.js and React web platforms, cross-platform mobile apps with Kotlin Multiplatform and Flutter, and secure backend APIs in Java Spring Boot, C# (ASP.NET), and Laravel with JWT authentication. Across real deployments like LuckShop Cambodia and Akuruhi Japanese Shop, I've solved practical problems from EMVCo KHQR payment clearing and server-side anti-fraud row locks to live Telegram webhooks.",
      highlights: [
        "Based in Phnom Penh, Cambodia",
        "Khmer (Native) & English",
        "Open to Full-Time & Engineering Consulting",
      ],
      stats: [
        { value: "8+", label: "Core Systems Built", sub: "Web, Mobile & Enterprise API" },
        { value: "2", label: "Live Deployments", sub: "Frontend & Serverless API" },
        { value: "2", label: "KHQR Payment Rails", sub: "Bakong API & ABA P2P" },
        { value: "100%", label: "Server-Verified", sub: "JWT Auth & DB Row Locks" },
      ],
      cvFileName: "CV_YORN_Somnang_SE.pdf",
      cvSub: "Software Engineer · Next.js, Flutter/KMP, Spring Boot, C# ASP.NET, Laravel & JWT · Phnom Penh",
      downloadPdfBtn: "Download .PDF",
      cvBtn: "Preview CV",
    },
    cta: {
      eyebrow: "LET'S BUILD TOGETHER",
      title: "Hiring a Software Engineer or planning a web system?",
      sub: "Available for full-time Software Engineer roles across Web, Mobile (KMP/Flutter), and Backend (Spring Boot / ASP.NET / Laravel).",
      btn: "Let's Discuss Your Project",
      replyNote: "Usually replies within 24 hours",
    },
    contact: {
      eyebrow: "CONTACT & INQUIRIES",
      title: "Ready to engineer reliable software together?",
      sub: "Hiring a Full-Stack, Mobile (Kotlin Multiplatform / Flutter), or Backend Engineer (Spring Boot, C# ASP.NET, Laravel + JWT), or need Bakong KHQR integration? Let's connect.",
      emailLabel: "Direct Email",
      phoneLabel: "Direct Phone",
      githubLabel: "GitHub",
      fastTrackEyebrow: "FAST-TRACK ENGINEERING BRIEF",
      fastTrackTitle: "Send a Project or Job Inquiry",
      fastTrackDesc:
        "Fill out the quick intake form with your team role, system requirements, or mobile/backend integration scope to start a conversation.",
      fastTrackBtn: "Open Intake Form",
    },
    footer: {
      bio: "Software Engineer specializing in Next.js, Kotlin Multiplatform, Flutter, Java Spring Boot, C# (ASP.NET), Laravel, JWT security, and Bakong KHQR FinTech integrations in Phnom Penh.",
      quickLinksTitle: "QUICK LINKS",
      inquiriesTitle: "DIRECT INQUIRIES",
      viewCv: "View / Print CV",
      copyright: "© 2026 YORN Somnang — Software Engineering Portfolio. Built with Next.js.",
      powered: "Powered by Dev CMS",
      adminDash: "Admin Dashboard",
    },
  },
  km: {
    nav: {
      home: "ទំព័រដើម",
      services: "សេវាកម្ម",
      work: "ស្នាដៃ",
      experience: "បទពិសោធន៍",
      about: "អំពីខ្ញុំ",
      contact: "ទំនាក់ទំនង",
      cv: "ប្រវត្តិរូប (CV)",
      cms: "Dev CMS",
      letsTalk: "ពិភាក្សាការងារ",
      shareTooltip: "ចម្លងតំណសម្រាប់មើល",
      copied: "បានចម្លងតំណ!",
      readonlyBadge: "ទម្រង់មើលប៉ុណ្ណោះ",
    },
    hero: {
      statusPill: "កំពុងបើកទទួលការងារជា Software Engineer",
      titleLine1: "យ៉ន សំណាង",
      titleLine2: "Junior Developer",
      subtitle:
        "ខ្ញុំជាវិស្វករសូហ្វវែរ Full-Stack — អភិវឌ្ឍគេហទំព័រដោយ Next.js / React, កម្មវិធីទូរស័ព្ទដោយ Kotlin Multiplatform និង Flutter, និងប្រព័ន្ធ API ដោយ Java Spring Boot, C# (ASP.NET) និង Laravel ដោយមានសុវត្ថិភាព JWT និងការទូទាត់តាម Bakong KHQR។",
      exploreBtn: "ទស្សនាស្នាដៃ",
      talkBtn: "ទាក់ទងមកខ្ញុំ",
      downloadCvBtn: "ទាញយក CV",
      expLabel: "Full-Stack",
      expSub: "Web • Mobile • Multi-Backend",
      tag1: "Next.js, React & Flutter / KMP",
      tag2: "Spring Boot, C# ASP.NET & Laravel",
      tag3: "JWT Security & Bakong KHQR",
      ratingBadge: "ដំណើរការពិតលើ Cloud",
      excellenceTitle: "Software Engineering",
      excellenceSub: "Web, Mobile & Enterprise APIs",
    },
    services: {
      eyebrow: "សមត្ថភាព & ស្ថាបត្យកម្ម",
      title: "សេវាកម្មបច្ចេកទេសសម្រាប់",
      titleEnd: "ភាពជោគជ័យ.",
      rightSummary:
        "អភិវឌ្ឍប្រព័ន្ធពេញលេញ៖ Next.js, Kotlin Multiplatform & Flutter, ប្រព័ន្ធ Java Spring Boot / C# ASP.NET / Laravel API ជាមួយ JWT និង NBC Bakong KHQR។",
    },
    projects: {
      eyebrow: "ស្នាដៃជ្រើសរើស",
      title: "បណ្តុំគម្រោង Software",
      titleEnd: "សំខាន់ៗ.",
      featured: "ពិសេស",
      noResults: "មិនមានគម្រោងក្នុងប្រភេទនេះទេ។",
    },
    experience: {
      eyebrow: "បទពិសោធន៍ & បច្ចេកវិទ្យា",
      title: "ប្រព័ន្ធដែលបានសាងសង់ &",
      titleEnd: "ជំនាញបច្ចេកទេស.",
      subtitle:
        "បទពិសោធន៍ជាក់ស្តែងក្នុងការសាងសង់ប្រព័ន្ធ Web E-Commerce, Mobile Cross-Platform, Enterprise APIs និងប្រតិបត្តិការទូទាត់ KHQR។",
      stackHeading: "ជំនាញ និងបច្ចេកវិទ្យាស្នូល (Tech Stack)",
      badgeHeading: "Badge បញ្ចប់វគ្គសិក្សា",
      badgeTitle: "Claude Code 101 — Claude Academy",
      badge2Title: "Claude Code in Action — Claude Academy",
      badge3Title: "Python Essentials 1 — Cisco Networking Academy",
      badge3Sub: "Badge ផ្ទៀងផ្ទាត់ដោយ Cisco · 21 ខែធ្នូ 2026",
      badge4Title: "SQL (Basic) — HackerRank",
      badge4Sub: "វិញ្ញាបនបត្រជំនាញ ទទួលបានថ្ងៃទី 22 ខែធ្នូ 2026",
      badge5Title: "Frontend Developer (React) — HackerRank",
      badge5Sub: "វិញ្ញាបនបត្រជំនាញ ទទួលបានថ្ងៃទី 22 ខែធ្នូ 2026",
      badge6Title: "Introduction to Cybersecurity — Cisco Networking Academy",
      badge6Sub: "Badge ផ្ទៀងផ្ទាត់ដោយ Cisco · 27 ខែធ្នូ 2026",
      badgeSub: "Badge បញ្ចប់វគ្គសិក្សា ចេញថ្ងៃទី 21 ខែធ្នូ ឆ្នាំ 2026",
      badgeVerify: "ផ្ទៀងផ្ទាត់ badge",
    },
    about: {
      eyebrow: "អំពីខ្ញុំ",
      title: "អភិវឌ្ឍប្រព័ន្ធ Software ពី",
      titleEnd: "UI ដល់ Database.",
      bio: "ខ្ញុំឈ្មោះ យ៉ន សំណាង (Yorn Somnang) ជាវិស្វករសូហ្វវែរនៅរាជធានីភ្នំពេញ ដែលផ្តោតលើការសាងសង់ប្រព័ន្ធ Software ពេញលេញពី Frontend ដល់ Backend។ ជំនាញស្នូលរបស់ខ្ញុំគ្របដណ្តប់លើវេបសាយ Next.js / React, កម្មវិធីទូរស័ព្ទ Kotlin Multiplatform & Flutter, និងប្រព័ន្ធ API ដោយ Java Spring Boot, C# (ASP.NET) និង Laravel ជាមួយសុវត្ថិភាព JWT។ តាមរយៈគម្រោងជាក់ស្តែងដូចជា LuckShop Cambodia និង Akuruhi Japanese Shop ខ្ញុំបានដោះស្រាយបញ្ហាបច្ចេកទេសសំខាន់ៗរាប់ចាប់ពីប្រព័ន្ធទូទាត់ EMVCo KHQR ការការពារ Transaction នៅ Server រហូតដល់ Telegram Bot ស្វ័យប្រវត្តិ។",
      highlights: [
        "រស់នៅ & ធ្វើការនៅ ភ្នំពេញ",
        "ភាសា៖ ខ្មែរ & អង់គ្លេស",
        "ទទួលការងារពេញម៉ោង & គម្រោងពិសេស",
      ],
      stats: [
        { value: "8+", label: "ប្រព័ន្ធបានសាងសង់", sub: "Web, Mobile & Enterprise API" },
        { value: "2", label: "Deploy ពិតលើ Cloud", sub: "Storefront & API Server" },
        { value: "2", label: "ប្រព័ន្ធទូទាត់ KHQR", sub: "Bakong API & ABA P2P" },
        { value: "100%", label: "ផ្ទៀងផ្ទាត់នៅ Server", sub: "JWT Auth & DB Row Locks" },
      ],
      cvFileName: "CV_YORN_Somnang_SE.pdf",
      cvSub: "វិស្វករសូហ្វវែរ Full-Stack · Next.js, Flutter/KMP, Spring Boot, C# ASP.NET, Laravel & JWT · ភ្នំពេញ",
      downloadPdfBtn: "ទាញយក PDF",
      cvBtn: "មើលគំរូ CV",
    },
    cta: {
      eyebrow: "សហការបង្កើតប្រព័ន្ធថ្មី",
      title: "កំពុងស្វែងរក Software Engineer ឬចង់សាងសង់ប្រព័ន្ធវេបសាយ?",
      sub: "ខ្ញុំត្រៀមខ្លួនសម្រាប់ការងារពេញម៉ោង និងគម្រោងអភិវឌ្ឍ Web, Mobile (KMP/Flutter) ឬ Backend (Spring Boot / ASP.NET / Laravel)។",
      btn: "ពិភាក្សាពីគម្រោងរបស់អ្នក",
      replyNote: "ឆ្លើយតបរហ័សក្នុងរយៈពេល ២៤ ម៉ោង",
    },
    contact: {
      eyebrow: "ទំនាក់ទំនង & សាកសួរព័ត៌មាន",
      title: "ត្រៀមខ្លួនសាងសង់ប្រព័ន្ធដែលសុវត្ថិភាពជាមួយគ្នាហើយឬនៅ?",
      sub: "ប្រសិនបើអ្នកកំពុងជ្រើសរើសបុគ្គលិក Full-Stack, Mobile (Kotlin Multiplatform / Flutter), Backend (Spring Boot, C# ASP.NET, Laravel + JWT) ឬត្រូវការ Bakong KHQR សូមទាក់ទងមកខ្ញុំ។",
      emailLabel: "អ៊ីមែលផ្ទាល់",
      phoneLabel: "លេខទូរស័ព្ទផ្ទាល់",
      githubLabel: "GitHub",
      fastTrackEyebrow: "ផ្ញើសំណើរហ័ស",
      fastTrackTitle: "ផ្ញើព័ត៌មានការងារ ឬគម្រោងថ្មី",
      fastTrackDesc:
        "បំពេញទម្រង់ខាងក្រោមដើម្បីប្រាប់ខ្ញុំពីតួនាទីការងារ ឬតម្រូវការបច្ចេកទេសរបស់ប្រព័ន្ធដែលអ្នកចង់បាន។",
      fastTrackBtn: "បើកទម្រង់ទំនាក់ទំនង",
    },
    footer: {
      bio: "វិស្វករសូហ្វវែរជំនាញខាង Next.js, Kotlin Multiplatform, Flutter, Java Spring Boot, C# (ASP.NET), Laravel, JWT និងប្រព័ន្ធទូទាត់ Bakong KHQR នៅរាជធានីភ្នំពេញ។",
      quickLinksTitle: "តំណភ្ជាប់រហ័ស",
      inquiriesTitle: "ព័ត៌មានទំនាក់ទំនង",
      viewCv: "មើល / Print CV",
      copyright: "© 2026 YORN Somnang — Software Engineering Portfolio. បង្កើតដោយ Next.js។",
      powered: "គ្រប់គ្រងដោយ Dev CMS",
      adminDash: "ផ្ទាំង Admin Dashboard",
    },
  },
} as const;
