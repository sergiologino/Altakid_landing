import { Hero } from "@/components/landing/hero";
import { IphoneForParentsSection } from "@/components/landing/iphone-for-parents-section";
import { ProblemSection } from "@/components/landing/problem";
import { FeaturesTeaser } from "@/components/landing/features-teaser";
import { HowItWorks } from "@/components/landing/how-it-works";
import { HomeFaq, homeFaqJsonLd } from "@/components/landing/home-faq";
import { Testimonials, CTASection } from "@/components/landing/testimonials";
import { JsonLd } from "@/components/JsonLd";
import { TRIAL_DAYS } from "@/lib/links";
import { absUrl } from "@/lib/siteOrigin";

export default function HomePage() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AltaKid",
    url: absUrl("/"),
    description: "Родительский контроль: веб-кабинет для iPhone, детский клиент на Android, лимиты, гео и безопасность.",
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AltaKid",
    url: absUrl("/"),
    inLanguage: "ru-RU",
    publisher: { "@type": "Organization", name: "AltaKid" },
  };
  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AltaKid",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Android (ребёнок), iOS/веб (родитель)",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "RUB",
      description: `${TRIAL_DAYS} дней полного доступа для проверки совместимости; далее подписка`,
    },
  };

  return (
    <>
      <JsonLd data={[org, website, app, homeFaqJsonLd()]} />
      <Hero />
      <IphoneForParentsSection />
      <ProblemSection />
      <FeaturesTeaser />
      <HowItWorks />
      <Testimonials />
      <HomeFaq />
      <CTASection />
    </>
  );
}
