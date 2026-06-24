"use client";

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { Star, Quote } from "lucide-react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";

const TESTIMONIALS = {
  uz: [
    {
      name: "Alisher Karimov",
      role: "Do'kon egasi, Toshkent",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
      text: "Yanchar tizimiga o'tganimizdan so'ng oylik daromadimiz 40% oshdi. Ombor hisobi va POS terminali bir joyda bo'lishi bizga juda qulay.",
      rating: 5,
    },
    {
      name: "Malika Yusupova",
      role: "Filial menejeri, Fashion World",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
      text: "3 filialni bitta ekranda kuzatish imkoniyati ajoyib. Har kuni hisobotlarni qo'lda yig'ishdan qutuldik — endi hamma narsa avtomatik.",
      rating: 5,
    },
    {
      name: "Jahongir Toshmatov",
      role: "IT direktor, MegaMart",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&q=80",
      text: "Texnik qo'llab-quvvatlash jamoasi har doim yordam beradi. Tizim ishonchli, tez va mobil qurilmalarda ham mukammal ishlaydi.",
      rating: 5,
    },
  ],
  en: [
    {
      name: "Alisher Karimov",
      role: "Store Owner, Tashkent",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
      text: "After switching to Yanchar, our monthly revenue grew by 40%. Having inventory and POS in one place is incredibly convenient for us.",
      rating: 5,
    },
    {
      name: "Malika Yusupova",
      role: "Branch Manager, Fashion World",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
      text: "Being able to monitor 3 branches on one screen is amazing. We stopped manually compiling reports every day — everything is now automatic.",
      rating: 5,
    },
    {
      name: "Jahongir Toshmatov",
      role: "IT Director, MegaMart",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&q=80",
      text: "The technical support team is always there to help. The system is reliable, fast and works perfectly on mobile devices too.",
      rating: 5,
    },
  ],
  ar: [
    {
      name: "أليشر كريموف",
      role: "صاحب متجر، طشقند",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
      text: "بعد الانتقال إلى يانشار، ارتفع دخلنا الشهري بنسبة 40٪. وجود المخزون ونقطة البيع في مكان واحد مريح للغاية بالنسبة لنا.",
      rating: 5,
    },
    {
      name: "مالكا يوسوبوفا",
      role: "مديرة الفرع، عالم الأزياء",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
      text: "إمكانية مراقبة 3 فروع على شاشة واحدة رائعة. توقفنا عن تجميع التقارير يدوياً كل يوم — كل شيء أصبح تلقائياً الآن.",
      rating: 5,
    },
    {
      name: "جاهونغير توشماتوف",
      role: "مدير تقنية المعلومات، ميغامارت",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&q=80",
      text: "فريق الدعم الفني دائماً موجود للمساعدة. النظام موثوق وسريع ويعمل بشكل مثالي على الأجهزة المحمولة أيضاً.",
      rating: 5,
    },
  ],
};

const TITLES = {
  uz: { tag: "Mijozlar fikri", title: "500+ do'kon biznga ishonadi", sub: "Yanchar bilan ishlayotgan korxona egalarining haqiqiy fikrlari" },
  en: { tag: "Testimonials",   title: "500+ stores trust us",       sub: "Real opinions from business owners working with Yanchar" },
  ar: { tag: "آراء العملاء",   title: "500+ متجر يثق بنا",          sub: "آراء حقيقية من أصحاب الأعمال الذين يعملون مع يانشار" },
};

export default function Testimonials() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const items = TESTIMONIALS[lang] ?? TESTIMONIALS.uz;
  const t = TITLES[lang] ?? TITLES.uz;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-900/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-sm font-medium mb-4">
            <Star className="w-3.5 h-3.5 fill-brand-400" />
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">{t.title}</h2>
          <p className="text-surface-400 text-lg max-w-2xl mx-auto">{t.sub}</p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group rounded-2xl border border-white/8 bg-surface-900/80 p-6 hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
            >
              {/* Corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(245,158,11,0.08),transparent)]" />

              {/* Quote icon */}
              <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-4">
                <Quote className="w-4 h-4 text-brand-400 fill-brand-400/20" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-brand-400 fill-brand-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-surface-300 text-sm leading-relaxed mb-6 flex-1">
                &ldquo;{item.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-white/10">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-white text-sm font-semibold truncate">{item.name}</div>
                  <div className="text-surface-500 text-xs mt-0.5 truncate">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { value: "4.9/5", label: lang === "ar" ? "تقييم المستخدمين" : lang === "en" ? "User rating" : "Foydalanuvchi reytingi" },
            { value: "500+",  label: lang === "ar" ? "متجر نشط" : lang === "en" ? "Active stores" : "Faol do'konlar" },
            { value: "98%",   label: lang === "ar" ? "معدل الرضا" : lang === "en" ? "Satisfaction rate" : "Mamnunlik darajasi" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-surface-500 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
