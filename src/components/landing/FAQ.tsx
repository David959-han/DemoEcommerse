"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "next/navigation";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";

const FAQ_DATA = {
  uz: {
    title: "Ko'p so'raladigan savollar",
    items: [
      { q: "14 kunlik sinov uchun kredit karta kerakmi?", a: "Yo'q. Sinov davri mutlaqo bepul va hech qanday to'lov ma'lumoti talab qilinmaydi. Tugagach siz o'zingiz tarif tanlaysiz." },
      { q: "Internet bo'lmasa tizim ishlaydi mi?", a: "Ha, POS terminal offline rejimda to'liq ishlaydi. Internet tiklanganda barcha ma'lumotlar avtomatik sinxronlanadi." },
      { q: "Mavjud mahsulot va mijozlarni import qilib bo'ladimi?", a: "Ha. Excel yoki CSV fayldan mahsulotlar, narxlar va mijozlar bazasini bir marta import qilish mumkin. Jarayon 5-10 daqiqa oladi." },
      { q: "Nechta qurilmada bir vaqtda ishlasa bo'ladi?", a: "Tizim brauzer orqali ishlaydi — kompyuter, planshet, telefon. Faqat internet kerak. Qurilma soni tarifga bog'liq." },
      { q: "Ma'lumotlar xavfsizmi?", a: "Barcha ma'lumotlar SSL orqali shifrlangan. Kunlik backup amalga oshiriladi. Sizning ma'lumotlaringiz hech kimga berilmaydi." },
      { q: "Texnik yordam qanday ishlaydi?", a: "Start va Pro tarif uchun ish soatlarida chat va email orqali. Enterprise uchun 24/7 va shaxsiy menejer." },
    ],
  },
  en: {
    title: "Frequently Asked Questions",
    items: [
      { q: "Do I need a credit card for the 14-day trial?", a: "No. The trial period is completely free and no payment information is required. After it ends, you choose your plan." },
      { q: "Does the system work without internet?", a: "Yes, the POS terminal works fully in offline mode. When internet is restored, all data syncs automatically." },
      { q: "Can I import existing products and customers?", a: "Yes. You can import products, prices and customer database from Excel or CSV in one go. The process takes 5-10 minutes." },
      { q: "How many devices can run simultaneously?", a: "The system runs via browser — computers, tablets, phones. Only internet is required. Device count depends on your plan." },
      { q: "Is my data secure?", a: "All data is encrypted via SSL. Daily backups are performed. Your data is never shared with anyone." },
      { q: "How does technical support work?", a: "For Start and Pro plans: chat and email during business hours. For Enterprise: 24/7 and a dedicated manager." },
    ],
  },
  ar: {
    title: "الأسئلة الشائعة",
    items: [
      { q: "هل أحتاج إلى بطاقة ائتمان للتجربة المجانية؟", a: "لا. فترة التجربة مجانية تماماً ولا تتطلب أي معلومات دفع. بعد انتهائها تختار خطتك." },
      { q: "هل يعمل النظام بدون إنترنت؟", a: "نعم، تعمل نقطة البيع بشكل كامل في وضع عدم الاتصال. عند استعادة الإنترنت تتزامن جميع البيانات تلقائياً." },
      { q: "هل يمكنني استيراد المنتجات والعملاء الموجودين؟", a: "نعم. يمكنك استيراد المنتجات والأسعار وقاعدة بيانات العملاء من Excel أو CSV دفعة واحدة في 5-10 دقائق." },
      { q: "كم عدد الأجهزة التي يمكن تشغيلها في وقت واحد؟", a: "النظام يعمل عبر المتصفح — أجهزة كمبيوتر، أجهزة لوحية، هواتف. فقط تحتاج إنترنت. عدد الأجهزة يعتمد على خطتك." },
      { q: "هل بياناتي آمنة؟", a: "جميع البيانات مشفرة عبر SSL. يتم إجراء نسخ احتياطية يومية. لا تُشارك بياناتك مع أي أحد." },
      { q: "كيف يعمل الدعم الفني؟", a: "لخطط Start و Pro: دردشة وبريد إلكتروني خلال ساعات العمل. للمؤسسات: 24/7 ومدير مخصص." },
    ],
  },
};

export default function FAQ() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const data = FAQ_DATA[lang] || FAQ_DATA.uz;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{data.title}</h2>
        </motion.div>

        <div className="space-y-2">
          {data.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "rounded-xl border transition-all duration-200",
                openIndex === i
                  ? "border-brand-500/40 bg-surface-900"
                  : "border-white/8 bg-surface-900/50 hover:border-white/16"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start"
              >
                <span className={cn(
                  "font-medium text-sm transition-colors",
                  openIndex === i ? "text-white" : "text-surface-300"
                )}>
                  {item.q}
                </span>
                <div className={cn(
                  "shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                  openIndex === i ? "bg-brand-500/20 text-brand-400" : "bg-surface-800 text-surface-500"
                )}>
                  {openIndex === i
                    ? <Minus className="w-3 h-3" />
                    : <Plus className="w-3 h-3" />
                  }
                </div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-surface-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
