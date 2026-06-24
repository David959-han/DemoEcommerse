"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import {
  ShoppingCart, Package, Users, BarChart3,
  Building2, Truck, CreditCard, Bell,
  ArrowRight, Scan,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";

function GlowCard({
  color,
  large,
  delay,
  children,
}: {
  color: string;
  large?: boolean;
  delay: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group relative rounded-2xl border border-white/8 bg-surface-900/80 p-6 hover:border-white/16 transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-default",
        large && "lg:col-span-2"
      )}
    >
      {/* Cursor-tracking glow */}
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, ${color}22 0%, transparent 55%)`,
        }}
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-bl-[60px] opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none"
        style={{ background: `radial-gradient(circle, ${color}, transparent)` }}
      />

      {children}
    </motion.div>
  );
}

const FEATURES = {
  uz: [
    {
      icon: ShoppingCart,
      title: "POS Terminal",
      desc: "Tezkor kassa: barcode scan, chegirma, bonus karta, chek chiqarish. Offline rejimda ham ishlaydi.",
      color: "#f59e0b",
      span: "col-span-2",
      large: true,
    },
    {
      icon: Package,
      title: "Ombor boshqaruvi",
      desc: "Real-time tovar hisobi va avtomatik ogohlantirish.",
      color: "#06b6d4",
      span: "col-span-1",
    },
    {
      icon: Users,
      title: "Mijozlar CRM",
      desc: "Xarid tarixi va bonus ball tizimi.",
      color: "#22c55e",
      span: "col-span-1",
    },
    {
      icon: BarChart3,
      title: "Tahlil va hisobotlar",
      desc: "Kunlik P&L, filial solishtirma, PDF/Excel eksport.",
      color: "#a855f7",
      span: "col-span-1",
    },
    {
      icon: Building2,
      title: "Filiallar tarmog'i",
      desc: "Barcha filiallarni bitta ekranda kuzating.",
      color: "#f97316",
      span: "col-span-1",
    },
    {
      icon: Truck,
      title: "Yetkazib beruvchilar",
      desc: "Tovar kirim, qarz hisobi va narx tarixi.",
      color: "#ec4899",
      span: "col-span-1",
    },
    {
      icon: CreditCard,
      title: "Bonus/Karta tizimi",
      desc: "Mijozlarni saqlab qolish uchun loyalty dasturi.",
      color: "#14b8a6",
      span: "col-span-1",
    },
    {
      icon: Bell,
      title: "SMS bildirishnomalar",
      desc: "Avtomatik xaridlar va kamaygan tovar alertlari.",
      color: "#f59e0b",
      span: "col-span-1",
    },
  ],
  en: [
    {
      icon: ShoppingCart,
      title: "POS Terminal",
      desc: "Fast checkout: barcode scan, discounts, loyalty cards, receipt printing. Works offline too.",
      color: "#f59e0b",
      span: "col-span-2",
      large: true,
    },
    {
      icon: Package,
      title: "Inventory Management",
      desc: "Real-time stock tracking and automated alerts.",
      color: "#06b6d4",
      span: "col-span-1",
    },
    {
      icon: Users,
      title: "Customer CRM",
      desc: "Purchase history and loyalty points system.",
      color: "#22c55e",
      span: "col-span-1",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reports",
      desc: "Daily P&L, branch comparison, PDF/Excel export.",
      color: "#a855f7",
      span: "col-span-1",
    },
    {
      icon: Building2,
      title: "Branch Network",
      desc: "Monitor all branches from a single screen.",
      color: "#f97316",
      span: "col-span-1",
    },
    {
      icon: Truck,
      title: "Suppliers",
      desc: "Stock receiving, debt tracking and price history.",
      color: "#ec4899",
      span: "col-span-1",
    },
    {
      icon: CreditCard,
      title: "Loyalty Cards",
      desc: "Customer retention loyalty program.",
      color: "#14b8a6",
      span: "col-span-1",
    },
    {
      icon: Bell,
      title: "SMS Notifications",
      desc: "Automated purchase confirmations and low-stock alerts.",
      color: "#f59e0b",
      span: "col-span-1",
    },
  ],
  ar: [
    {
      icon: ShoppingCart,
      title: "نقطة البيع",
      desc: "دفع سريع: مسح الباركود، خصومات، بطاقات الولاء، طباعة الفواتير. يعمل بدون إنترنت أيضاً.",
      color: "#f59e0b",
      span: "col-span-2",
      large: true,
    },
    {
      icon: Package,
      title: "إدارة المخزون",
      desc: "تتبع المخزون في الوقت الفعلي وتنبيهات تلقائية.",
      color: "#06b6d4",
      span: "col-span-1",
    },
    {
      icon: Users,
      title: "إدارة العملاء",
      desc: "سجل المشتريات ونظام نقاط الولاء.",
      color: "#22c55e",
      span: "col-span-1",
    },
    {
      icon: BarChart3,
      title: "التحليلات والتقارير",
      desc: "الأرباح اليومية، مقارنة الفروع، تصدير PDF/Excel.",
      color: "#a855f7",
      span: "col-span-1",
    },
    {
      icon: Building2,
      title: "شبكة الفروع",
      desc: "راقب جميع الفروع من شاشة واحدة.",
      color: "#f97316",
      span: "col-span-1",
    },
    {
      icon: Truck,
      title: "الموردون",
      desc: "استلام البضاعة وتتبع الديون وسجل الأسعار.",
      color: "#ec4899",
      span: "col-span-1",
    },
    {
      icon: CreditCard,
      title: "بطاقات الولاء",
      desc: "برنامج ولاء للاحتفاظ بالعملاء.",
      color: "#14b8a6",
      span: "col-span-1",
    },
    {
      icon: Bell,
      title: "إشعارات SMS",
      desc: "تأكيدات الشراء التلقائية وتنبيهات انخفاض المخزون.",
      color: "#f59e0b",
      span: "col-span-1",
    },
  ],
};

const TITLES = {
  uz: { title: "Hamma narsa bir joyda", sub: "Retail biznesingizni boshqarish uchun barcha modullar" },
  en: { title: "Everything in one place", sub: "All modules you need to run your retail business" },
  ar: { title: "كل شيء في مكان واحد", sub: "جميع الوحدات التي تحتاجها لإدارة أعمال التجزئة" },
};

export default function FeaturesBento() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const features = FEATURES[lang] || FEATURES.uz;
  const titles = TITLES[lang] || TITLES.uz;

  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-900/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-400 text-sm font-medium mb-4">
            <Scan className="w-3.5 h-3.5" />
            Modullar
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {titles.title}
          </h2>
          <p className="text-surface-400 text-lg max-w-2xl mx-auto">{titles.sub}</p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <GlowCard key={i} color={f.color} large={f.large} delay={i * 0.06}>
              {/* Icon */}
              <div
                className="relative w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}
              >
                <f.icon className="w-5 h-5" style={{ color: f.color }} />
              </div>

              {/* Content */}
              <h3 className="text-white font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-surface-400 text-sm leading-relaxed">{f.desc}</p>

              {/* Arrow */}
              <div className="mt-4 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: f.color }}>
                <span>{lang === "ar" ? "اكتشف المزيد" : lang === "en" ? "Learn more" : "Batafsil"}</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
