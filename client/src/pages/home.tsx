import { Hero } from "@/components/landing/hero";
import { IphoneForParentsSection } from "@/components/landing/iphone-for-parents-section";
import { ProblemSection } from "@/components/landing/problem";
import { FeaturesTeaser } from "@/components/landing/features-teaser";
import { HowItWorks } from "@/components/landing/how-it-works";
import { HomeFaq, homeFaqJsonLd } from "@/components/landing/home-faq";
import { Reviews, TrialSection, CTASection } from "@/components/landing/testimonials";
import { JsonLd } from "@/components/JsonLd";
import { subscriptionPlans } from "@/content/subscriptionPlans";
import { APP_RUSTORE_URL, DEVELOPER_NAME, MIN_ANDROID_VERSION, SUPPORT_EMAIL, TRIAL_DAYS } from "@/lib/links";
import { absUrl } from "@/lib/siteOrigin";

export default function HomePage() {
  const org = {
    "@type": "Organization",
    "@id": absUrl("/#organization"),
    name: DEVELOPER_NAME,
    url: absUrl("/"),
    email: SUPPORT_EMAIL,
  };
  const website = {
    "@type": "WebSite",
    "@id": absUrl("/#website"),
    name: "AltaKid",
    url: absUrl("/"),
    inLanguage: "ru-RU",
    publisher: { "@id": org["@id"] },
  };
  const app = {
    "@type": "SoftwareApplication",
    "@id": absUrl("/#application"),
    name: "AltaKid",
    applicationCategory: "SecurityApplication",
    operatingSystem: `Android ${MIN_ANDROID_VERSION} и новее`,
    description: `Родительский контроль для Android ребёнка. У родителя приложение Android и веб-кабинет. Пробный период — ${TRIAL_DAYS} дней.`,
    url: absUrl("/"),
    installUrl: APP_RUSTORE_URL,
    offers: subscriptionPlans.map(({ name, duration, price }) => ({
      "@type": "Offer",
      name,
      url: absUrl("/#tarify"),
      price,
      priceCurrency: "RUB",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "RUB",
        billingDuration: duration,
      },
    })),
    publisher: { "@id": org["@id"] },
  };

  return (
    <>
      <JsonLd data={[{ "@context": "https://schema.org", "@graph": [org, website, app] }, homeFaqJsonLd()]} />
      <Hero />
      <IphoneForParentsSection />
      <ProblemSection />
      <FeaturesTeaser />
      <HowItWorks />
      <TrialSection />
      <Reviews />
      <HomeFaq />
      <CTASection />
    </>
  );
}
