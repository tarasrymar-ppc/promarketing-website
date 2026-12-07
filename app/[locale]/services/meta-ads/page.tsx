import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MetaHero from "@/components/sections/meta-ads/MetaHero";
import MetaHow from "@/components/sections/meta-ads/MetaHow";
import MetaDeliverables from "@/components/sections/meta-ads/MetaDeliverables";
import MetaProcess from "@/components/sections/meta-ads/MetaProcess";
import MetaPricing from "@/components/sections/meta-ads/MetaPricing";
import MetaTimeline from "@/components/sections/meta-ads/MetaTimeline";
import MetaSpecialist from "@/components/sections/meta-ads/MetaSpecialist";
import MetaFAQ from "@/components/sections/meta-ads/MetaFAQ";
import MetaForm from "@/components/sections/meta-ads/MetaForm";
import Clients from "@/components/sections/Clients";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { metaAdsFaq } from "@/lib/serviceFaq";
import { isLocale, pageSeo } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";

const meta = {
  uk: {
    title: "Таргетована реклама Ужгород: від 15 000 грн/міс",
    description:
      "Таргетована реклама у Facebook та Instagram від 15 000 грн/міс: перші заявки в день запуску, без обов'язкового контракту, ретаргетинг і Lookalike.",
  },
  en: {
    title: "Facebook & Instagram ads from UAH 15,000/mo",
    description:
      "Targeted ads on Facebook and Instagram from UAH 15,000/mo: first leads on launch day, no mandatory contract, retargeting and Lookalike audiences.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isLocale(locale) ? locale : "uk";

  return {
    title: meta[safeLocale].title,
    description: meta[safeLocale].description,
    ...pageSeo(safeLocale, "/services/meta-ads"),
  };
}

export default async function MetaAdsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const safeLocale = isLocale(locale) ? locale : "uk";

  return (
    <>
      <JsonLd
        data={serviceSchema({
          locale: safeLocale,
          path: "/services/meta-ads",
          name: "Meta Ads",
          description: meta[safeLocale].description,
          price: 15000,
        })}
      />
      <JsonLd data={faqSchema([...metaAdsFaq[safeLocale].items])} />
      <JsonLd
        data={breadcrumbSchema(safeLocale, "Meta Ads", "/services/meta-ads")}
      />
      <Header />
      <main className="bg-white pt-16 md:pt-[68px]">

        <MetaHero />
        <MetaHow />
        <MetaDeliverables />
        <MetaProcess />
        <MetaPricing />
        <MetaTimeline />
        <MetaSpecialist />
        <MetaFAQ />
        <MetaForm />
        <Clients />

      </main>
      <Footer />
    </>
  );
}
