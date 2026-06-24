"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, Play, ShoppingBag, BarChart3, Users } from "lucide-react";
import RetailDashboardMockup from "./RetailDashboardMockup";
import type { Locale } from "@/i18n/config";

const CONTENT = {
  uz: {
    badge: "Yangi avlod do'kon tizimi",
    headline1: "Do'koningizni",
    headline2: "raqamli boshqaring",
    headline3: "— bir tizimda",
    sub: "Kassa, ombor, mijozlar, hisobotlar — hammasi bitta platformada. Daftardan zamonaviy tizimga o'ting va savdoni ikki baravarga oshiring.",
    cta1: "14 kun bepul boshlash",
    cta2: "Demo ko'rish",
    stats: [
      { icon: ShoppingBag, value: "500+", label: "Do'kon" },
      { icon: BarChart3, value: "2M+", label: "Tranzaksiya/oy" },
      { icon: Users, value: "99.9%", label: "Ishlash vaqti" },
    ],
  },
  en: {
    badge: "Next-generation retail system",
    headline1: "Manage your",
    headline2: "store digitally",
    headline3: "— all in one",
    sub: "POS, inventory, customers, reports — all in one platform. Move from paper notebooks to a modern system and double your sales.",
    cta1: "Start 14-day free trial",
    cta2: "Watch demo",
    stats: [
      { icon: ShoppingBag, value: "500+", label: "Stores" },
      { icon: BarChart3, value: "2M+", label: "Transactions/mo" },
      { icon: Users, value: "99.9%", label: "Uptime" },
    ],
  },
  ar: {
    badge: "نظام البيع بالتجزئة من الجيل القادم",
    headline1: "أدر متجرك",
    headline2: "رقمياً",
    headline3: "— في منصة واحدة",
    sub: "نقاط البيع والمخزون والعملاء والتقارير — كل شيء في منصة واحدة. انتقل من الدفاتر الورقية إلى نظام حديث.",
    cta1: "ابدأ تجربة مجانية 14 يوماً",
    cta2: "مشاهدة العرض",
    stats: [
      { icon: ShoppingBag, value: "500+", label: "متجر" },
      { icon: BarChart3, value: "2M+", label: "معاملة/شهر" },
      { icon: Users, value: "99.9%", label: "وقت التشغيل" },
    ],
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Hero() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const c = CONTENT[lang] || CONTENT.uz;

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      {/* Retail store ambient photo — very low opacity for depth */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=30"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.04] pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-linear-to-b from-surface-950/60 via-transparent to-surface-950/80 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-225 h-150 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left: Text */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-sm font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              {c.badge}
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white"
            >
              {c.headline1}{" "}
              <span className="gradient-text">{c.headline2}</span>
              <br />
              <span className="text-surface-500 font-normal text-3xl sm:text-4xl lg:text-5xl">
                {c.headline3}
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-surface-400 text-lg leading-relaxed max-w-lg"
            >
              {c.sub}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-3"
            >
              <Link
                href={`/${lang}/login`}
                className="group relative overflow-hidden shine-effect flex items-center gap-2 px-6 py-3.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-[0_0_32px_rgba(245,158,11,0.45)] active:scale-95 text-sm"
              >
                {c.cta1}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <button className="group flex items-center gap-2.5 px-5 py-3.5 rounded-xl border border-surface-700 hover:border-brand-500/50 text-surface-300 hover:text-white bg-surface-900/50 hover:bg-surface-800/50 transition-all duration-200 text-sm font-medium">
                <span className="w-8 h-8 rounded-full border border-surface-600 group-hover:border-brand-500/50 flex items-center justify-center transition-colors">
                  <Play className="w-3 h-3 fill-current ms-0.5" />
                </span>
                {c.cta2}
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-6 pt-2"
            >
              {c.stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-800 border border-surface-700 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-brand-400" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm leading-none">{stat.value}</div>
                    <div className="text-surface-500 text-[11px] mt-0.5">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Dashboard Mockup */}
          <div className="relative">
            <RetailDashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
