<div dir="rtl">

# ISDS — وب‌سایت مرکز سیستم‌های اطلاعات و علوم داده شریف

وب‌سایت رسمی مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS)، دانشگاه صنعتی شریف — ساختار **مونوریپو** با تفکیک کامل فرانت‌اند و بک‌اند:

```
isds/
├── frontend/    ← Next.js 16 + TypeScript 5 (وب‌سایت)
└── backend/     ← Express + Prisma (سرویس API؛ مسیر مهاجرت: NestJS)
```

> جوهر برند: «هوشمندسازی یکپارچه و امن، همسو با مرزهای علم و فناوری جهان»

## فرانت‌اند

| لایه | فناوری |
| --- | --- |
| فریم‌ورک | Next.js 16 (App Router) + TypeScript 5 + React 19 |
| رابط کاربری | Tailwind CSS 4 + shadcn/ui + Lucide Icons + Framer Motion |
| روتر | React Router (HashRouter) — SPA با انتقال نرم بین صفحات |
| دیتابیس (فرم تماس) | Prisma ORM + SQLite |
| اعتبارسنجی | Zod |

### ویژگی‌ها

- **هویت برند رسمی**: لوگوی رسمی ISDS (فارسی/انگلیسی) به‌صورت برداری لوکال؛ فونت وزیرمتن لوکال — **صفر وابستگی خارجی (CDN)**
- **زبان طراحی حرفه‌ای سازمانی**: زمینه روشن، پالت سرمه‌ای شریف با یک رنگ تأکیدی منضبط، کارت‌های تخت، تایپوگرافی متعادل و واکنش‌گرا
- **SEO کامل**: متادیتا، Open Graph، Twitter Card، JSON-LD، robots.txt، favicon و apple-icon
- **فرم تماس امن**: اعتبارسنجی Zod + محدودیت نرخ + SQLite خودترمیم در محیط سرورلس
- **دسترس‌پذیری**: HTML معنایی، ARIA، پیمایش کیبورد، احترام به `prefers-reduced-motion`
- **موبایل**: طراحی Mobile-First + **نوار ناوبری پایین** با رعایت Safe Area

### اجرا

```bash
cd frontend
bun install       # نصب وابستگی‌ها (کلاینت Prisma خودکار ساخته می‌شود)
bun run db:push   # ساخت دیتابیس SQLite
bun run dev       # اجرای توسعه روی پورت 3000
```

### متغیرهای محیطی

از `.env.example` کپی کنید (هیچ رمزی در مخزن نیست):

| متغیر | توضیح | پیش‌فرض توسعه |
| --- | --- | --- |
| `DATABASE_URL` | مسیر SQLite (نسبت به `prisma/`) | `file:../db/custom.db` |
| `NEXT_PUBLIC_SITE_URL` | آدرس عمومی سایت | `https://isds-v1.vercel.app` |

> روی Vercel: `DATABASE_URL` = `file:/tmp/custom.db` و Root Directory = `frontend`

## بک‌اند

سرویس Express با ساختار ماژولاری آماده ارتقا به NestJS — جزئیات کامل در [`backend/README.md`](backend/README.md).

```bash
cd backend
bun install && bun run db:push
bun run dev       # پورت 3001
```

## انتشار روی Vercel

1. مخزن را در [vercel.com/new](https://vercel.com/new) Import کنید
2. در تنظیمات پروژه، **Root Directory** را روی `frontend` بگذارید
3. متغیر محیطی: `DATABASE_URL` = `file:/tmp/custom.db`
4. Deploy — فرمان `postinstall` کلاینت Prisma را می‌سازد

> نکته: در محیط سرورلس Vercel دیتابیس SQLite پایداری دائمی ندارد؛ برای تولید واقعی، فرم تماس به بک‌اند (این مخزن، پوشه backend) یا دیتابیس مدیریت‌شده متصل می‌شود.

## امنیت

- هیچ کلید، رمز یا توکنی در مخزن نگهداری نمی‌شود
- اعتبارسنجی سخت‌گیرانه ورودی با Zod در فرانت و بک
- محدودیت نرخ روی API تماس در هر دو لایه
- CORS سفارشی و هدرهای امن در بک‌اند
- بدون هیچ وابستگی خارجی در مرورگر (کاهش سطح حمله)

## مجوز

© مرکز سیستم‌های اطلاعات و علوم داده شریف (ISDS) — تمامی حقوق محفوظ است.

</div>
