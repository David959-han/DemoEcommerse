"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart, Package, Users, TrendingUp,
  Shirt, Smartphone, Coffee, Sparkles,
  ArrowUpRight, Zap,
} from "lucide-react";

const LIVE_FEED = [
  { name: "Alisher K.", amount: "1 250 000", time: "2s", up: true },
  { name: "Malika Y.", amount: "890 000", time: "8s", up: true },
  { name: "Bobur R.", amount: "2 100 000", time: "14s", up: true },
  { name: "Gulnora S.", amount: "650 000", time: "21s", up: false },
  { name: "Jasur T.", amount: "3 400 000", time: "35s", up: true },
];

const TOP_PRODUCTS = [
  { icon: Shirt, label: "Kiyim", pct: 84, color: "#f59e0b" },
  { icon: Smartphone, label: "Elektr.", pct: 67, color: "#06b6d4" },
  { icon: Coffee, label: "Oziq", pct: 52, color: "#22c55e" },
  { icon: Sparkles, label: "Kosmet.", pct: 38, color: "#a855f7" },
];

const CHART_BARS = [40, 65, 48, 80, 72, 90, 85, 95, 70, 88, 76, 92];

export default function RetailDashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      style={{ perspective: 1200 }}
      className="relative w-full max-w-[620px] mx-auto"
    >
      {/* Outer glow */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-brand-500/30 via-transparent to-cyan-500/10 blur-xl" />

      {/* Main panel */}
      <div className="relative rounded-2xl border border-brand-500/25 bg-surface-900/95 overflow-hidden shadow-2xl shadow-black/60 backdrop-blur-sm">

        {/* Header bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-surface-800/80 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-brand-500 flex items-center justify-center">
              <Zap className="w-3 h-3 text-black fill-black" />
            </div>
            <span className="text-white text-xs font-bold tracking-wide">YANCHAR</span>
            <span className="text-surface-500 text-xs">|</span>
            <span className="text-surface-400 text-xs">Retail OS · Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-surface-400 text-[10px]">24/25 POS</span>
            </div>
            <span className="text-surface-500 text-[10px]">30.06.2025</span>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-5 gap-0 min-h-[340px]">

          {/* Left: Stats */}
          <div className="col-span-2 border-r border-white/5 p-3 space-y-2.5">
            {/* Revenue */}
            <div className="bg-surface-800/60 rounded-xl p-3 border border-white/5">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp className="w-3 h-3 text-brand-400" />
                <span className="text-[10px] text-surface-500 uppercase tracking-wider">Daromad</span>
              </div>
              <div className="text-white text-base font-bold font-mono">87 450 000</div>
              <div className="text-[10px] text-green-400 flex items-center gap-0.5 mt-0.5">
                <ArrowUpRight className="w-2.5 h-2.5" />
                +12.4% bugun
              </div>
            </div>

            {/* Orders */}
            <div className="bg-surface-800/60 rounded-xl p-3 border border-white/5">
              <div className="flex items-center gap-1.5 mb-1">
                <ShoppingCart className="w-3 h-3 text-cyan-400" />
                <span className="text-[10px] text-surface-500 uppercase tracking-wider">Buyurtmalar</span>
              </div>
              <div className="text-white text-base font-bold font-mono">1 284</div>
              <div className="text-[10px] text-green-400 flex items-center gap-0.5 mt-0.5">
                <ArrowUpRight className="w-2.5 h-2.5" />
                +89 bugun
              </div>
            </div>

            {/* Inventory */}
            <div className="bg-surface-800/60 rounded-xl p-3 border border-white/5">
              <div className="flex items-center gap-1.5 mb-1">
                <Package className="w-3 h-3 text-purple-400" />
                <span className="text-[10px] text-surface-500 uppercase tracking-wider">Mahsulot</span>
              </div>
              <div className="text-white text-base font-bold font-mono">5 678</div>
              <div className="text-[10px] text-surface-500 mt-0.5">3 ta kam qoldi</div>
            </div>

            {/* Customers */}
            <div className="bg-surface-800/60 rounded-xl p-3 border border-white/5">
              <div className="flex items-center gap-1.5 mb-1">
                <Users className="w-3 h-3 text-green-400" />
                <span className="text-[10px] text-surface-500 uppercase tracking-wider">Mijozlar</span>
              </div>
              <div className="text-white text-base font-bold font-mono">12 340</div>
              <div className="text-[10px] text-green-400 flex items-center gap-0.5 mt-0.5">
                <ArrowUpRight className="w-2.5 h-2.5" />
                +45 yangi
              </div>
            </div>
          </div>

          {/* Right: Feed + Products */}
          <div className="col-span-3 flex flex-col">

            {/* Live feed */}
            <div className="p-3 border-b border-white/5 flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-surface-500 uppercase tracking-wider">Live Tranzaksiyalar</span>
                <span className="flex items-center gap-1 text-[10px] text-green-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Jonli
                </span>
              </div>
              <div className="space-y-1.5">
                {LIVE_FEED.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center justify-between py-1 px-2 rounded-lg bg-surface-800/40 hover:bg-surface-800/70 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${item.up ? "bg-green-400" : "bg-red-400"}`} />
                      <span className="text-[11px] text-surface-300">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-mono font-medium ${item.up ? "text-green-400" : "text-red-400"}`}>
                        +{item.amount}
                      </span>
                      <span className="text-[9px] text-surface-600">{item.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Top products */}
            <div className="p-3">
              <span className="text-[10px] text-surface-500 uppercase tracking-wider block mb-2">
                Top Mahsulotlar
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {TOP_PRODUCTS.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + i * 0.08 }}
                    className="flex flex-col items-center gap-1 p-2 rounded-lg bg-surface-800/50 border border-white/5"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${p.color}20`, border: `1px solid ${p.color}40` }}
                    >
                      <p.icon className="w-3.5 h-3.5" style={{ color: p.color }} />
                    </div>
                    <span className="text-[9px] text-surface-400 text-center leading-tight">{p.label}</span>
                    <div className="w-full bg-surface-700 rounded-full h-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.pct}%` }}
                        transition={{ delay: 1.1 + i * 0.1, duration: 0.6 }}
                        className="h-0.5 rounded-full"
                        style={{ background: p.color }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Mini chart */}
              <div className="mt-2.5 flex items-end gap-0.5 h-10">
                {CHART_BARS.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 1.2 + i * 0.04, duration: 0.4 }}
                    className="flex-1 rounded-sm origin-bottom"
                    style={{
                      height: `${h}%`,
                      background: i === CHART_BARS.length - 1
                        ? "linear-gradient(180deg, #f59e0b, #d97706)"
                        : "rgba(245,158,11,0.25)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="absolute -top-3 -right-3 bg-green-500 text-black text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg shadow-green-500/30"
      >
        LIVE ●
      </motion.div>

      {/* Bottom reflection */}
      <div className="absolute -bottom-6 left-8 right-8 h-8 bg-brand-500/10 blur-xl rounded-full" />
    </motion.div>
  );
}
