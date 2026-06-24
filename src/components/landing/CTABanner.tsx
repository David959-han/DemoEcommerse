"use client";

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";

const CONTENT = {
  uz: { title: "Bugun boshlab ko'ring", sub: "14 kun bepul · Kredit karta shart emas · O'rnatish kerak emas", btn: "Bepul boshlash" },
  en: { title: "Start today", sub: "14 days free · No credit card · No installation needed", btn: "Start for free" },
  ar: { title: "ابدأ اليوم", sub: "14 يوماً مجاناً · بدون بطاقة ائتمان · بدون تثبيت", btn: "ابدأ مجاناً" },
};

export default function CTABanner() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const c = CONTENT[lang] || CONTENT.uz;

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-brand-500/25 bg-gradient-to-br from-brand-500/10 via-surface-900 to-surface-900 p-12 text-center overflow-hidden"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-cyan-500/5 pointer-events-none" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 text-brand-400 mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Hozirgi foydalanuvchilar: 500+ do'kon</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">{c.title}</h2>
            <p className="text-surface-400 mb-8 text-base">{c.sub}</p>
            <Link
              href={`/${lang}/login`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-black font-bold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-[0_0_48px_rgba(245,158,11,0.5)] active:scale-95 text-base"
            >
              {c.btn}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
