/* ===========================================================================
   ساختار ناوبری سایت — طبق دسته‌بندی رسمی شرکت
   ۱. خانه  ۲. محصولات  ۳. خدمات  ۴. آموزش  ۵. تیم (درباره ما / تماس با ما)
   =========================================================================== */

export interface NavChild {
  label: string;
  description?: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** زیرمجموعه‌ها به‌صورت منوی کشویی */
  children?: NavChild[];
}

export const MAIN_NAV: NavItem[] = [
  { label: "خانه", href: "/" },
  {
    label: "محصولات",
    href: "/products",
    children: [
      {
        label: "سکوی یکپارچه هوش مصنوعی سازمانی",
        description: "زیرساخت یکپارچه برای عملیاتی‌سازی هوش مصنوعی در سازمان",
        href: "/products/ai-platform",
      },
      {
        label: "جانا",
        description: "پلتفرم هوشمند تحلیل، داشبورد و گفتگو با داده",
        href: "/products/jana",
      },
      {
        label: "نکسوس",
        description: "پلتفرم هوش مصنوعی عاملیت‌محور",
        href: "/products/nexus",
      },
      {
        label: "آکسون",
        description: "محصول خانواده هوش مصنوعی سازمانی ISDS",
        href: "/products/axon",
      },
      {
        label: "دستیار مدیرعامل",
        description: "سازمان شما، همیشه در دسترس شما",
        href: "/products/ceo-assistant",
      },
    ],
  },
  { label: "خدمات", href: "/services" },
  {
    label: "آموزش",
    href: "/training",
    children: [
      {
        label: "آموزش سازمانی",
        description: "توانمندسازی تیم‌های سازمان با داده و هوش مصنوعی",
        href: "/training?track=organizational",
      },
      {
        label: "آموزش تخصصی",
        description: "مسیرهای عمیق برای متخصصان و پژوهشگران",
        href: "/training?track=specialized",
      },
      {
        label: "وبینار و رویداد",
        description: "نشست‌های علمی و وبینارهای تخصصی",
        href: "/training?track=webinars",
      },
    ],
  },
  {
    label: "تیم",
    href: "/about",
    children: [
      {
        label: "درباره ما",
        description: "داستان، مأموریت و ارزش‌های ISDS",
        href: "/about",
      },
      {
        label: "تماس با ما",
        description: "ارتباط با تیم ISDS",
        href: "/contact",
      },
    ],
  },
];
