
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, lazy, Suspense } from "react";
import { buildHead } from "@/components/site/seo";

// تحسين LCP: تحميل القسم الأول ونموذج الشكوى فوراً
import { HeroSection } from "@/sections/HeroSection";
import { ComplaintFormSection } from "@/sections/ComplaintFormSection";
import { faqPreview } from "@/sections/FaqSection";

// تحسين TBT و Unused JS: تحميل باقي الأقسام كسولياً (Lazy Loading)
const CategoriesSection = lazy(() =>
  import("@/sections/CategoriesSection").then((m) => ({
    default: m.CategoriesSection,
  }))
);

const HowItWorksSection = lazy(() =>
  import("@/sections/HowItWorksSection").then((m) => ({
    default: m.HowItWorksSection,
  }))
);

const WhyUsSection = lazy(() =>
  import("@/sections/WhyUsSection").then((m) => ({
    default: m.WhyUsSection,
  }))
);

const FaqSection = lazy(() =>
  import("@/sections/FaqSection").then((m) => ({
    default: m.FaqSection,
  }))
);

const CtaSection = lazy(() =>
  import("@/sections/CtaSection").then((m) => ({
    default: m.CtaSection,
  }))
);

/* ==========================================================================
   TanStack Router Route Definition (Home Page - /)
   ========================================================================== */

export const Route = createFileRoute("/")({
  head: () => {
    const baseHead = buildHead({
      // الكلمة الرئيسية الأساسية: رفع شكوى
      title: "منصة تجاوب | رفع شكوى في الإمارات",

      description:
        "ارفع شكوى إلكترونية في الإمارات ضد شركة أو متجر إلكتروني بسهولة، ووثّق شكواك وتابع طلبك عبر منصة تجاوب.",

      path: "/",

      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "منصة تجاوب",
          alternateName: "تجاوب",
          inLanguage: "ar",
          url: "https://Tajawob-uae.com",
        },

        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "منصة تجاوب",
          url: "https://Tajawob-uae.com",
          logo: "https://Tajawob-uae.comlogo.png",
          image: "https://Tajawob-uae.comlogo.png",
        },

        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "رفع الشكاوى التجارية",
          serviceType: "تقديم وتوثيق شكاوى المستهلكين",
          provider: {
            "@type": "Organization",
            name: "منصة تجاوب",
            url: "https://Tajawob-uae.com",
          },
          areaServed: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
        },

        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqPreview.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        },
      ],
    });

    return {
      ...baseHead,

      links: [
        ...(baseHead.links || []),

        {
          rel: "preload",
          href: "/fonts/tajawal-v12-latin-regular.woff2",
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },

        {
          rel: "preload",
          href: "/fonts/tajawal-v12-latin-700.woff2",
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
      ],
    };
  },

  component: HomePage,
});

/* ==========================================================================
   Main HomePage Component
   ========================================================================== */

function HomePage() {
  // دالة للتمرير الانسيابي والتركيز على نموذج رفع الشكوى
  const scrollToForm = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();

      requestAnimationFrame(() => {
        const el = document.getElementById("complaint-form");

        if (el) {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });

          const firstInput = el.querySelector<HTMLElement>(
            "input:not([type='hidden']), select, textarea"
          );

          if (firstInput) {
            setTimeout(
              () => firstInput.focus({ preventScroll: true }),
              350
            );
          }
        }
      });
    },
    []
  );

  return (
    <>
      {/* القسم الأساسي - مهم للـSEO وLCP */}
      <HeroSection onPrimaryClick={scrollToForm} />

      {/* نموذج رفع الشكوى */}
      <ComplaintFormSection />

      {/* الأقسام الثانوية عبر Lazy Loading */}
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <CategoriesSection />

        <HowItWorksSection />

        <WhyUsSection onPrimaryClick={scrollToForm} />

        <FaqSection />

        <CtaSection onPrimaryClick={scrollToForm} />
      </Suspense>
    </>
  );
}

