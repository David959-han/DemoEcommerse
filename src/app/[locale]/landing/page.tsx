import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import FeaturesBento from "@/components/landing/FeaturesBento";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";
import CTABanner from "@/components/landing/CTABanner";
import Testimonials from "@/components/landing/Testimonials";

const META: Record<string, { title: string; description: string }> = {
  uz: {
    title: "Yanchar Mega Tahlil — Do'konlar uchun CRM + POS",
    description: "Retail do'konlar uchun zamonaviy CRM, POS terminal, ombor va hisobot tizimi. 14 kun bepul sinab ko'ring.",
  },
  en: {
    title: "Yanchar Mega Tahlil — CRM + POS for Retail Stores",
    description: "Modern CRM, POS terminal, inventory and reporting system for retail stores. Try free for 14 days.",
  },
  ar: {
    title: "Yanchar Mega Tahlil — نظام CRM + POS للمتاجر",
    description: "نظام CRM وPOS ومخزون وتقارير حديث لمتاجر التجزئة. جرّبه مجانًا لمدة 14 يومًا.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = META[locale] ?? META.uz;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      type: "website",
    },
  };
}

export default function LandingPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturesBento />
      <Testimonials />
      <CTABanner />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
