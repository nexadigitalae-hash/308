
import type { ReactNode } from "react";

// الدومين الأساسي للموقع - استخدمه نفسه في جميع ملفات SEO
const SITE_URL = "https://Tajawob-uae.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
  breadcrumbs?: Array<{ name: string; path: string }>;
}

export function buildHead({
  title,
  description,
  path,
  type = "website",
  image,
  noindex = false,
  jsonLd,
  breadcrumbs,
}: SeoProps) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  const fullUrl =
    normalizedPath === "/"
      ? SITE_URL
      : `${SITE_URL}${normalizedPath}`;

  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
    : DEFAULT_OG_IMAGE;

  const meta: Array<Record<string, string>> = [
    // Basic SEO
    {
      title,
    },

    {
      name: "description",
      content: description,
    },

    // Robots
    {
      name: "robots",
      content: noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },

    // Open Graph
    {
      property: "og:title",
      content: title,
    },

    {
      property: "og:description",
      content: description,
    },

    {
      property: "og:type",
      content: type,
    },

    {
      property: "og:url",
      content: fullUrl,
    },

    {
      property: "og:image",
      content: ogImage,
    },

    {
      property: "og:image:alt",
      content: "منصة تجاوب - رفع شكوى في الإمارات",
    },

    {
      property: "og:site_name",
      content: "منصة تجاوب",
    },

    {
      property: "og:locale",
      content: "ar_AE",
    },

    // Twitter / X
    {
      name: "twitter:card",
      content: "summary_large_image",
    },

    {
      name: "twitter:title",
      content: title,
    },

    {
      name: "twitter:description",
      content: description,
    },

    {
      name: "twitter:image",
      content: ogImage,
    },

    {
      name: "twitter:image:alt",
      content: "منصة تجاوب - رفع شكوى في الإمارات",
    },

    {
      name: "twitter:url",
      content: fullUrl,
    },
  ];

  const links: Array<Record<string, string>> = [
    // Canonical
    {
      rel: "canonical",
      href: fullUrl,
    },

    // Performance
    {
      rel: "preconnect",
      href: "https://fonts.googleapis.com",
    },

    {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossOrigin: "anonymous",
    },

    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap",
    },
  ];

  const scripts: Array<{
    type: string;
    children: string;
  }> = [];

  const schemas: Array<Record<string, unknown>> = [];

  // Custom JSON-LD schemas
  if (jsonLd) {
    if (Array.isArray(jsonLd)) {
      schemas.push(...jsonLd);
    } else {
      schemas.push(jsonLd);
    }
  }

  // Breadcrumb Schema
  if (breadcrumbs && breadcrumbs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: `${SITE_URL}${b.path.startsWith("/") ? b.path : `/${b.path}`
          }`,
      })),
    });
  }

  // Convert JSON-LD schemas to script tags
  for (const schema of schemas) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    });
  }

  return {
    meta,
    links,
    scripts,
  };
}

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
    <section
      className="gradient-hero border-b border-border"
      aria-labelledby="page-title"
    >
      <div className="container-page py-16 md:py-20">
        {eyebrow && (
          <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-primary">
            {eyebrow}
          </span>
        )}

        <h1
          id="page-title"
          className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl"
        >
          {title}
        </h1>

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

