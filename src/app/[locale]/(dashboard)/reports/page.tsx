"use client";

import dynamic from "next/dynamic";
import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp, ShoppingBag, RotateCcw, Star, BarChart2, Users } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import reportsData from "@/data/reports.json";
import type { Locale } from "@/i18n/config";

const RevenueChart = dynamic(() => import("@/components/reports/RevenueChart"), { ssr: false, loading: () => <ChartSkeleton /> });
const CategoryChart = dynamic(() => import("@/components/reports/CategoryChart"), { ssr: false, loading: () => <ChartSkeleton /> });

function ChartSkeleton() {
  return <div className="h-64 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-brand-500/40 border-t-brand-500 animate-spin" /></div>;
}

type Period = "monthly" | "quarterly" | "yearly";

const PERIOD_SLICE: Record<Period, [number, number]> = {
  monthly:   [11, 12],
  quarterly: [9, 12],
  yearly:    [0, 12],
};

const I18N = {
  uz: {
    title: "Hisobotlar",
    periods: { monthly: "Oylik", quarterly: "Choraklik", yearly: "Yillik" } as Record<Period, string>,
    subtitle: { monthly: "Dekabr 2025", quarterly: "Q4 2025 (Okt–Dek)", yearly: "2025 yil" } as Record<Period, string>,
    cards: {
      revenue: { yearly: "Yillik daromad", quarterly: "Choraklik daromad", monthly: "Oylik daromad" } as Record<Period, string>,
      orders: "Jami buyurtma",
      avg: "O'rtacha chek",
      returns: "Qaytarishlar",
    },
    chart_title: { monthly: "Kunlik savdo", quarterly: "Choraklik savdo", yearly: "Oylik daromad" } as Record<Period, string>,
    chart_sub: "So'm (million)",
    top_products: "Top mahsulotlar",
    employees: "Xodimlar samaradorligi",
    all_branches: "barcha filiallar",
    per_order: "bir buyurtma",
    growth: "o'sish",
    months: "oy",
    orders_pct: "buyurtmadan",
    category_title: "Kategoriya ulushi",
    category_sub: "% savdo hajmidan",
  },
  en: {
    title: "Reports",
    periods: { monthly: "Monthly", quarterly: "Quarterly", yearly: "Yearly" } as Record<Period, string>,
    subtitle: { monthly: "December 2025", quarterly: "Q4 2025 (Oct–Dec)", yearly: "Year 2025" } as Record<Period, string>,
    cards: {
      revenue: { yearly: "Annual revenue", quarterly: "Quarterly revenue", monthly: "Monthly revenue" } as Record<Period, string>,
      orders: "Total orders",
      avg: "Avg. check",
      returns: "Returns",
    },
    chart_title: { monthly: "Daily sales", quarterly: "Quarterly sales", yearly: "Monthly revenue" } as Record<Period, string>,
    chart_sub: "UZS (million)",
    top_products: "Top products",
    employees: "Employee performance",
    all_branches: "all branches",
    per_order: "per order",
    growth: "growth",
    months: "months",
    orders_pct: "of orders",
    category_title: "Category share",
    category_sub: "% of sales volume",
  },
  ar: {
    title: "التقارير",
    periods: { monthly: "شهري", quarterly: "ربع سنوي", yearly: "سنوي" } as Record<Period, string>,
    subtitle: { monthly: "ديسمبر 2025", quarterly: "الربع الرابع 2025", yearly: "عام 2025" } as Record<Period, string>,
    cards: {
      revenue: { yearly: "الإيرادات السنوية", quarterly: "إيرادات ربع السنة", monthly: "الإيرادات الشهرية" } as Record<Period, string>,
      orders: "إجمالي الطلبات",
      avg: "متوسط الشيك",
      returns: "المرتجعات",
    },
    chart_title: { monthly: "المبيعات اليومية", quarterly: "مبيعات ربع السنة", yearly: "الإيرادات الشهرية" } as Record<Period, string>,
    chart_sub: "سوم (مليون)",
    top_products: "أفضل المنتجات",
    employees: "أداء الموظفين",
    all_branches: "جميع الفروع",
    per_order: "لكل طلب",
    growth: "نمو",
    months: "أشهر",
    orders_pct: "من الطلبات",
    category_title: "حصة الفئات",
    category_sub: "% من حجم المبيعات",
  },
};

export default function ReportsPage() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const t = I18N[lang] ?? I18N.uz;
  const [period, setPeriod] = useState<Period>("yearly");

  const filteredMonthly = useMemo(() => {
    const [start, end] = PERIOD_SLICE[period];
    return reportsData.monthly_revenue.slice(start, end);
  }, [period]);

  const summary = useMemo(() => {
    const total_revenue = filteredMonthly.reduce((s, m) => s + m.revenue, 0);
    const total_orders  = filteredMonthly.reduce((s, m) => s + m.orders, 0);
    const total_returns = filteredMonthly.reduce((s, m) => s + m.returns, 0);
    const avg_check     = total_orders > 0 ? Math.round(total_revenue / total_orders) : 0;
    const growth_pct    = period === "yearly" ? reportsData.summary.growth_pct : null;
    return { total_revenue, total_orders, total_returns, avg_check, growth_pct };
  }, [filteredMonthly, period]);

  const PERIOD_KEYS: Period[] = ["monthly", "quarterly", "yearly"];

  return (
    <div className="space-y-5 max-w-7xl">
      <PageHeader
        title={t.title}
        subtitle={t.subtitle[period]}
        action={
          <div className="flex gap-1 p-1 bg-surface-900/80 border border-white/8 rounded-xl">
            {PERIOD_KEYS.map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  period === p ? "bg-brand-500 text-black" : "text-surface-400 hover:text-white"
                )}
              >
                {t.periods[p]}
              </button>
            ))}
          </div>
        }
      />

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: t.cards.revenue[period],
            value: (summary.total_revenue / 1_000_000).toFixed(1) + "M",
            sub: summary.growth_pct ? `+${summary.growth_pct}% ${t.growth}` : `${filteredMonthly.length} ${t.months}`,
            icon: TrendingUp,
            color: "#f59e0b",
            positive: true,
          },
          {
            label: t.cards.orders,
            value: summary.total_orders.toLocaleString(),
            sub: t.all_branches,
            icon: ShoppingBag,
            color: "#3b82f6",
            positive: true,
          },
          {
            label: t.cards.avg,
            value: (summary.avg_check / 1_000).toFixed(0) + "K",
            sub: t.per_order,
            icon: BarChart2,
            color: "#22c55e",
            positive: true,
          },
          {
            label: t.cards.returns,
            value: summary.total_returns,
            sub: summary.total_orders > 0
              ? `${((summary.total_returns / summary.total_orders) * 100).toFixed(1)}% ${t.orders_pct}`
              : "—",
            icon: RotateCcw,
            color: "#ef4444",
            positive: false,
          },
        ].map((card, i) => (
          <motion.div
            key={`${period}-${i}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="p-4 rounded-2xl border border-white/8 bg-surface-900/80"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${card.color}15`, border: `1px solid ${card.color}25` }}
              >
                <card.icon className="w-4 h-4" style={{ color: card.color }} />
              </div>
            </div>
            <div className="text-white font-bold text-xl leading-none">{card.value}</div>
            <div className="text-surface-500 text-xs mt-1">{card.label}</div>
            <div className={cn("text-xs mt-0.5", card.positive ? "text-green-400" : "text-red-400")}>
              {card.sub}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5 rounded-2xl border border-white/8 bg-surface-900/80">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold text-sm">{t.chart_title[period]}</h3>
              <p className="text-surface-500 text-xs mt-0.5">{t.chart_sub}</p>
            </div>
            {summary.growth_pct && <Badge variant="success">+{summary.growth_pct}%</Badge>}
          </div>
          <RevenueChart data={filteredMonthly} />
        </div>

        <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80">
          <div className="mb-4">
            <h3 className="text-white font-semibold text-sm">{t.category_title}</h3>
            <p className="text-surface-500 text-xs mt-0.5">{t.category_sub}</p>
          </div>
          <CategoryChart data={reportsData.by_category} />
          <div className="mt-4 space-y-1.5">
            {reportsData.by_category.map((c, i) => {
              const colors = ["#f59e0b", "#3b82f6", "#22c55e", "#a855f7", "#ec4899", "#64748b"];
              return (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: colors[i] }} />
                    <span className="text-surface-400 text-xs">{c.name}</span>
                  </div>
                  <span className="text-surface-300 text-xs font-mono">{c.pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top products + Employees */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80">
          <h3 className="text-white font-semibold text-sm mb-4">{t.top_products}</h3>
          <div className="space-y-3">
            {reportsData.top_products.map((p, i) => {
              const maxRevenue = reportsData.top_products[0].revenue;
              const pct = Math.round((p.revenue / maxRevenue) * 100);
              return (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-surface-600 text-xs font-mono w-4">#{i + 1}</span>
                      <span className="text-white text-sm">{p.name}</span>
                    </div>
                    <div className="text-end">
                      <div className="text-brand-400 text-xs font-mono">{(p.revenue / 1_000_000).toFixed(1)}M</div>
                      <div className="text-surface-600 text-[10px]">{p.qty} dona</div>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-surface-800 rounded-full overflow-hidden">
                    <motion.div
                      key={period}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full bg-linear-to-r from-brand-500 to-brand-400"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-surface-400" />
            <h3 className="text-white font-semibold text-sm">{t.employees}</h3>
          </div>
          <div className="space-y-2">
            {reportsData.employees.map((emp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-800/60 border border-white/5"
              >
                <div className="w-9 h-9 rounded-xl bg-linear-to-br from-brand-500/20 to-brand-600/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-xs shrink-0">
                  {emp.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-medium truncate">{emp.name}</div>
                  <div className="text-surface-500 text-xs">{emp.role}</div>
                </div>
                <div className="text-end shrink-0">
                  {emp.revenue > 0 && (
                    <div className="text-white text-xs font-mono">{(emp.revenue / 1_000_000).toFixed(1)}M</div>
                  )}
                  <div className="text-surface-500 text-xs">{emp.orders} buyurtma</div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="w-3 h-3 text-brand-400" />
                  <span className="text-brand-400 text-xs font-bold">{emp.rating}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
