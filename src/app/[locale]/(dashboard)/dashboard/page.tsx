"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import {
  TrendingUp, ShoppingCart, Users, Package,
  ArrowUpRight, ArrowDownRight, AlertTriangle,
  Clock, Activity,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { cn } from "@/lib/utils";
import { D, type DashLang } from "@/i18n/dashboard";
import dashData from "@/data/dashboard.json";

function useCountUp(target: number, duration = 1200, trigger = true) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);
  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    const step = (now: number) => {
      const pct = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setValue(Math.round(eased * target));
      if (pct < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration, trigger]);
  return value;
}

function useLiveClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function useLocalizedDate(lang: DashLang) {
  const localeMap: Record<DashLang, string> = { uz: "uz-UZ", en: "en-US", ar: "ar-SA" };
  return new Date().toLocaleDateString(localeMap[lang], { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

const SalesLineChart = dynamic(
  () => import("@/components/dashboard/SalesChart").then(m => m.SalesLineChart),
  { ssr: false, loading: () => <LoadingBox lang="en" /> }
);
const TopProductsChart = dynamic(
  () => import("@/components/dashboard/SalesChart").then(m => m.TopProductsChart),
  { ssr: false, loading: () => <LoadingBox lang="en" /> }
);

function LoadingBox({ lang }: { lang: DashLang }) {
  return (
    <div className="h-50 flex items-center justify-center text-surface-600 text-sm">
      {D.dashboard.loading[lang]}
    </div>
  );
}

const STATUS_STYLES = {
  completed: "bg-green-500/10 text-green-400 border-green-500/20",
  pending:   "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, delay } },
});

function StatCard({ label, rawValue, displayValue, change, up, icon: Icon, color, delay }: {
  label: string; rawValue: number; displayValue: (n: number) => string;
  change: string; up: boolean; icon: React.ElementType; color: string; delay: number;
}) {
  const [triggered, setTriggered] = useState(false);
  useEffect(() => { const t = setTimeout(() => setTriggered(true), delay * 1000 + 100); return () => clearTimeout(t); }, [delay]);
  const counted = useCountUp(rawValue, 1100, triggered);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay }}>
      <div className="relative rounded-2xl border border-white/8 bg-surface-900/80 p-4 hover:border-white/14 transition-colors overflow-hidden group">
        <div className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-10 group-hover:opacity-20 transition-opacity"
          style={{ background: `radial-gradient(circle, ${color}, transparent)` }} />
        <div className="flex items-start justify-between mb-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
            <Icon className="w-4.5 h-4.5" style={{ color }} />
          </div>
          <div className={cn("flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-md",
            up ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400")}>
            {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {change}
          </div>
        </div>
        <div className="text-2xl font-bold text-white font-mono">{displayValue(counted)}</div>
        <div className="text-surface-500 text-xs mt-1">{label}</div>
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;
  const dash = D.dashboard;

  const user = useAuthStore(s => s.user);
  const [mounted, setMounted] = useState(false);
  const clock = useLiveClock();
  const localDate = useLocalizedDate(lang);
  useEffect(() => setMounted(true), []);

  const STATUS_LABELS: Record<string, string> = {
    completed: dash.statusCompleted[lang],
    pending:   dash.statusPending[lang],
    cancelled: dash.statusCancelled[lang],
  };

  if (!mounted) return null;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              {dash.welcome[lang]}, {user?.name?.split(" ")[0]} 👋
            </h2>
            <p className="text-surface-500 text-sm mt-0.5">{localDate}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/8 bg-surface-900/80 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            <Activity className="w-3.5 h-3.5 text-surface-500" />
            <span className="text-surface-300 text-xs font-mono tabular-nums">{clock}</span>
          </div>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label={dash.statRevenue[lang]}
          rawValue={Math.round(dashData.stats.revenue.value / 100000)}
          displayValue={(n) => `${(n / 10).toFixed(1)}M`}
          change={`+${dashData.stats.revenue.change}%`}
          up icon={TrendingUp} color="#f59e0b" delay={0}
        />
        <StatCard
          label={dash.statOrders[lang]}
          rawValue={dashData.stats.orders.value}
          displayValue={(n) => n.toLocaleString()}
          change={`+${dashData.stats.orders.change}%`}
          up icon={ShoppingCart} color="#06b6d4" delay={0.07}
        />
        <StatCard
          label={dash.statCustomers[lang]}
          rawValue={dashData.stats.customers.value}
          displayValue={(n) => n.toLocaleString()}
          change={`+${dashData.stats.customers.new_today} ${dash.statToday[lang]}`}
          up icon={Users} color="#22c55e" delay={0.14}
        />
        <StatCard
          label={dash.statLowStock[lang]}
          rawValue={dashData.stats.low_stock.value}
          displayValue={(n) => lang === "ar" ? `${n} ${dash.statItems[lang]}` : `${n} ${dash.statItems[lang]}`}
          change={dash.statAttention[lang]}
          up={false} icon={Package} color="#ef4444" delay={0.21}
        />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4">
        <motion.div {...fadeUp(0.3)} className="lg:col-span-2">
          <div className="rounded-2xl border border-white/8 bg-surface-900/80 p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-white font-semibold text-sm">{dash.chartWeekly[lang]}</h3>
                <p className="text-surface-500 text-xs mt-0.5">{dash.chartRevLabel[lang]}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-lg border border-brand-500/20">
                <TrendingUp className="w-3 h-3" />
                {dash.chartVsWeek[lang]}
              </div>
            </div>
            <SalesLineChart />
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.35)}>
          <div className="rounded-2xl border border-white/8 bg-surface-900/80 p-5 h-full">
            <div className="mb-5">
              <h3 className="text-white font-semibold text-sm">{dash.topProducts[lang]}</h3>
              <p className="text-surface-500 text-xs mt-0.5">{dash.topByRevenue[lang]}</p>
            </div>
            <TopProductsChart />
          </div>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent orders */}
        <motion.div {...fadeUp(0.4)}>
          <div className="rounded-2xl border border-white/8 bg-surface-900/80 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm">{dash.recentOrders[lang]}</h3>
              <button className="text-brand-400 text-xs hover:text-brand-300 transition-colors">{dash.viewAll[lang]}</button>
            </div>
            <div className="space-y-2">
              {dashData.recent_orders.map((order, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-800 flex items-center justify-center">
                      <ShoppingCart className="w-3.5 h-3.5 text-surface-500" />
                    </div>
                    <div>
                      <div className="text-white text-xs font-medium">{order.customer}</div>
                      <div className="text-surface-500 text-[10px] flex items-center gap-1 mt-0.5">
                        <span className="font-mono">{order.id}</span>
                        <span>·</span>
                        <Clock className="w-2.5 h-2.5" />
                        <span>{order.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white text-xs font-mono font-medium">
                      {(order.total / 1000000).toFixed(2)}M
                    </div>
                    <div className={cn(
                      "text-[9px] px-1.5 py-0.5 rounded border mt-0.5 inline-block",
                      STATUS_STYLES[order.status as keyof typeof STATUS_STYLES]
                    )}>
                      {STATUS_LABELS[order.status] ?? order.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Low stock alert */}
        <motion.div {...fadeUp(0.45)}>
          <div className="rounded-2xl border border-white/8 bg-surface-900/80 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm">{dash.lowStockTitle[lang]}</h3>
              <div className="flex items-center gap-1.5 text-xs text-red-400 bg-red-500/10 px-2 py-1 rounded-lg border border-red-500/20">
                <AlertTriangle className="w-3 h-3" />
                {dashData.low_stock_items.length} {dash.statItems[lang]}
              </div>
            </div>
            <div className="space-y-3">
              {dashData.low_stock_items.map((item, i) => (
                <div key={i} className="p-3 rounded-xl bg-surface-800/40 border border-white/5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-white text-xs font-medium">{item.name}</div>
                      <div className="text-surface-500 text-[10px] mt-0.5">{item.category}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-red-400 text-lg font-bold font-mono leading-none">{item.stock}</div>
                      <div className="text-surface-600 text-[9px]">/ {item.min_stock} min</div>
                    </div>
                  </div>
                  <div className="w-full bg-surface-700 rounded-full h-1">
                    <div className="h-1 rounded-full transition-all"
                      style={{ width: `${Math.min((item.stock / item.min_stock) * 100, 100)}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
