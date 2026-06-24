"use client";

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { Check, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";

const PLANS = {
  uz: [
    {
      name: "Start",
      price: "199 000",
      period: "oylik",
      desc: "Kichik do'konlar uchun",
      features: ["1 filial", "2 foydalanuvchi", "POS Terminal", "Mahsulotlar va ombor", "Asosiy hisobotlar"],
      cta: "Boshlash",
      popular: false,
    },
    {
      name: "Pro",
      price: "499 000",
      period: "oylik",
      desc: "O'rta biznes uchun",
      features: ["5 filial", "10 foydalanuvchi", "Barcha modullar", "CRM + Bonus tizimi", "Kengaytirilgan hisobotlar", "Yetkazib beruvchilar", "SMS bildirishnomalar"],
      cta: "Pro ni tanlash",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Muzokarali",
      period: "",
      desc: "Katta tarmoqlar uchun",
      features: ["Cheksiz filiallar", "Cheksiz foydalanuvchilar", "Barcha Pro imkoniyatlar", "API integratsiya", "Maxsus sozlamalar", "24/7 qo'llab-quvvatlash", "Shaxsiy menejer"],
      cta: "Bog'lanish",
      popular: false,
    },
  ],
  en: [
    {
      name: "Start",
      price: "$19",
      period: "/month",
      desc: "For small stores",
      features: ["1 branch", "2 users", "POS Terminal", "Products & inventory", "Basic reports"],
      cta: "Get started",
      popular: false,
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      desc: "For growing businesses",
      features: ["5 branches", "10 users", "All modules", "CRM + Loyalty system", "Advanced reports", "Supplier management", "SMS notifications"],
      cta: "Choose Pro",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "For large networks",
      features: ["Unlimited branches", "Unlimited users", "All Pro features", "API integration", "Custom configuration", "24/7 support", "Dedicated manager"],
      cta: "Contact us",
      popular: false,
    },
  ],
  ar: [
    {
      name: "ابتداء",
      price: "$19",
      period: "/شهر",
      desc: "للمتاجر الصغيرة",
      features: ["فرع واحد", "مستخدمان", "نقطة البيع", "المنتجات والمخزون", "تقارير أساسية"],
      cta: "ابدأ الآن",
      popular: false,
    },
    {
      name: "احترافي",
      price: "$49",
      period: "/شهر",
      desc: "للأعمال النامية",
      features: ["5 فروع", "10 مستخدمين", "جميع الوحدات", "CRM + نظام الولاء", "تقارير متقدمة", "إدارة الموردين", "إشعارات SMS"],
      cta: "اختر احترافي",
      popular: true,
    },
    {
      name: "المؤسسات",
      price: "مخصص",
      period: "",
      desc: "للشبكات الكبيرة",
      features: ["فروع غير محدودة", "مستخدمون غير محدودون", "جميع مميزات Pro", "تكامل API", "إعداد مخصص", "دعم 24/7", "مدير مخصص"],
      cta: "تواصل معنا",
      popular: false,
    },
  ],
};

const SECTION_LABELS = {
  uz: { title: "Narxlar", sub: "Loyihangiz hajmiga mos tarif tanlang", popular: "Mashhur" },
  en: { title: "Pricing", sub: "Choose a plan that fits your business size", popular: "Popular" },
  ar: { title: "الأسعار", sub: "اختر الخطة المناسبة لحجم عملك", popular: "الأكثر شيوعاً" },
};

export default function Pricing() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const plans = PLANS[lang] || PLANS.uz;
  const labels = SECTION_LABELS[lang] || SECTION_LABELS.uz;

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {labels.title}
          </h2>
          <p className="text-surface-400 text-lg max-w-xl mx-auto">{labels.sub}</p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative rounded-2xl border p-7 flex flex-col transition-all duration-300",
                plan.popular
                  ? "border-brand-500/60 bg-gradient-to-b from-brand-500/10 to-surface-900 shadow-[0_0_48px_rgba(245,158,11,0.15)] scale-105"
                  : "border-white/8 bg-surface-900/80 hover:border-white/16"
              )}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-brand-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-brand-500/30">
                  <Zap className="w-3 h-3 fill-black" />
                  {labels.popular}
                </div>
              )}

              {/* Plan info */}
              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-surface-500 text-sm">{plan.desc}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className={cn("text-4xl font-bold font-mono", plan.popular ? "text-brand-400" : "text-white")}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-surface-500 text-sm">{plan.period}</span>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className={cn("h-px mb-6", plan.popular ? "bg-brand-500/30" : "bg-white/8")} />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-surface-300">
                    <Check
                      className={cn("w-4 h-4 mt-0.5 shrink-0", plan.popular ? "text-brand-400" : "text-green-500")}
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={`/${lang}/login`}
                className={cn(
                  "w-full py-3 rounded-xl font-semibold text-sm text-center transition-all duration-200 hover:scale-[1.02] active:scale-95",
                  plan.popular
                    ? "bg-brand-500 hover:bg-brand-400 text-black shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:shadow-[0_0_36px_rgba(245,158,11,0.5)]"
                    : "border border-white/12 hover:border-white/24 text-white hover:bg-surface-800"
                )}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
