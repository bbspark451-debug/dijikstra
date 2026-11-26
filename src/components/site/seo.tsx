import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  إعدادات الموقع: عدّل هالقيم فقط                                    */
/* ------------------------------------------------------------------ */

// بدون سلاش بالآخر
export const SITE_URL = "https://uae-consumer.com";
export const SITE_NAME = "اكتب هون اسم الموقع الحقيقي";
const SITE_LOGO = `${SITE_URL}/logo1.png`;
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`; // 1200x630
const LOCALE = "ar_AE";
const LANG = "ar-AE";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

// ينظف المسار: يشيل query و hash والسلاشات الزيادة
const cleanPath = (p: string): string => {
  const noQuery = p.split("?")[0].split("#")[0];
  const withSlash = noQuery.startsWith("/") ? noQuery : `/${noQuery}`;
  const collapsed = withSlash.replace(/\/{2,}/g, "/");
  return collapsed.length > 1 ? collapsed.replace(/\/+$/, "") : "";
};

export const absoluteUrl = (p: string): string => `${SITE_URL}${cleanPath(p)}` || SITE_URL;

const absoluteImage = (img?: string): string => {
  if (!img) return DEFAULT_OG_IMAGE;
  if (img.startsWith("http")) return img;
  return `${SITE_URL}${img.startsWith("/") ? img : `/${img}`}`;
};

// يمنع كسر الـ script إذا النص فيه "<"
const safeJson = (obj: unknown): string => JSON.stringify(obj).replace(/</g, "\\u003c");

/* ------------------------------------------------------------------ */
/*  Schema جاهزة (استخدمها بالصفحة الرئيسية)                           */
/* ------------------------------------------------------------------ */

export const organizationSchema = (extra: JsonLd = {}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: SITE_LOGO,
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  inLanguage: "ar",
  // أضف بيانات التواصل الحقيقية هون:
  // contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "...", telephone: "...", availableLanguage: ["Arabic"] },
  // sameAs: ["https://x.com/...", "https://www.instagram.com/..."],
  ...extra,
});

export const websiteSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "ar",
});

export const faqSchema = (items: Array<{ q: string; a: string }>): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

/* ------------------------------------------------------------------ */
/*  buildHead                                                          */
/* ------------------------------------------------------------------ */

interface SeoProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  jsonLd?: JsonLd | JsonLd[];
  breadcrumbs?: Array<{ name: string; path: string }>;
}

export function buildHead({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
  noindex = false,
  jsonLd,
  breadcrumbs,
}: SeoProps) {
  const fullUrl = absoluteUrl(path);
  const ogImage = absoluteImage(image);

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1",
    },

    // Open Graph
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: fullUrl },
    { property: "og:image", content: ogImage },
    { property: "og:image:alt", content: imageAlt ?? title },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: LOCALE },

    // Twitter / X
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];

  // ملاحظة: الخط Tajawal مستضاف محلياً بالـ CSS، فما في داعي لروابط Google Fonts
  const links: Array<Record<string, string>> = [
    { rel: "canonical", href: fullUrl },
    ...(noindex ? [] : [{ rel: "alternate", hrefLang: LANG, href: fullUrl }]),
  ];

  const schemas: JsonLd[] = [];
  if (jsonLd) {
    if (Array.isArray(jsonLd)) schemas.push(...jsonLd);
    else schemas.push(jsonLd);
  }

  if (breadcrumbs && breadcrumbs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: absoluteUrl(b.path),
      })),
    });
  }

  const scripts: Array<{ type: string; children: string }> = schemas.map((s) => ({
    type: "application/ld+json",
    children: safeJson(s),
  }));

  return { meta, links, scripts };
}

/* ------------------------------------------------------------------ */
/*  PageHeader (بدون تغيير)                                            */
/* ------------------------------------------------------------------ */

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="gradient-hero border-b border-border">
      <div className="container-page py-16 md:py-20">
        {eyebrow && (
          <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-primary">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  أمثلة استخدام                                                      */
/* ------------------------------------------------------------------ */
/*
// الصفحة الرئيسية
head: () =>
  buildHead({
    title: "عنوان واضح للصفحة | اسم الموقع",          // حتى 60 حرف تقريباً
    description: "وصف مفيد ومباشر للصفحة...",          // 120–160 حرف
    path: "/",
    jsonLd: [organizationSchema(), websiteSchema()],
  }),

// صفحة داخلية
head: () =>
  buildHead({
    title: "من نحن | اسم الموقع",
    description: "...",
    path: "/about",
    breadcrumbs: [
      { name: "الرئيسية", path: "/" },
      { name: "من نحن", path: "/about" },
    ],
  }),

// صفحة الشكر (لا تُفهرس)
head: () =>
  buildHead({
    title: "شكراً لك | اسم الموقع",
    description: "تم استلام طلبك.",
    path: "/thank-you",
    noindex: true,
  }),
*/
