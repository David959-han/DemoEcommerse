"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname, useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, Bell, Search, LogOut, ChevronDown, Settings,
  LayoutDashboard, ShoppingCart, Package, Warehouse,
  Users, UserCog, Building2, Truck, ShoppingBag,
  RotateCcw, BarChart3, X,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/authStore";
import { useSidebarStore } from "@/lib/store/sidebarStore";
import { ROLE_LABELS, ROLE_COLORS } from "@/lib/types/auth";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";

const ALL_PAGES = [
  { key: "dashboard", icon: LayoutDashboard, color: "#f59e0b" },
  { key: "pos",       icon: ShoppingCart,    color: "#06b6d4" },
  { key: "products",  icon: Package,         color: "#22c55e" },
  { key: "inventory", icon: Warehouse,       color: "#a855f7" },
  { key: "customers", icon: Users,           color: "#3b82f6" },
  { key: "employees", icon: UserCog,         color: "#f97316" },
  { key: "branches",  icon: Building2,       color: "#ec4899" },
  { key: "suppliers", icon: Truck,           color: "#14b8a6" },
  { key: "purchases", icon: ShoppingBag,     color: "#84cc16" },
  { key: "returns",   icon: RotateCcw,       color: "#ef4444" },
  { key: "reports",   icon: BarChart3,       color: "#8b5cf6" },
  { key: "settings",  icon: Settings,        color: "#64748b" },
] as const;

const PAGE_LABELS: Record<string, Record<string, string>> = {
  dashboard: { uz: "Bosh sahifa",           en: "Dashboard",   ar: "لوحة التحكم" },
  pos:       { uz: "Kassa",                 en: "POS Terminal", ar: "نقطة البيع" },
  products:  { uz: "Mahsulotlar",           en: "Products",    ar: "المنتجات" },
  inventory: { uz: "Ombor",                 en: "Inventory",   ar: "المخزون" },
  customers: { uz: "Mijozlar",              en: "Customers",   ar: "العملاء" },
  employees: { uz: "Xodimlar",              en: "Employees",   ar: "الموظفون" },
  branches:  { uz: "Filiallar",             en: "Branches",    ar: "الفروع" },
  suppliers: { uz: "Yetkazib beruvchilar",  en: "Suppliers",   ar: "الموردون" },
  purchases: { uz: "Xaridlar",              en: "Purchases",   ar: "المشتريات" },
  returns:   { uz: "Qaytarishlar",          en: "Returns",     ar: "المرتجعات" },
  reports:   { uz: "Hisobotlar",            en: "Reports",     ar: "التقارير" },
  settings:  { uz: "Sozlamalar",            en: "Settings",    ar: "الإعدادات" },
};

const PAGE_TITLES: Record<string, Record<string, string>> = {
  dashboard: { uz: "Bosh sahifa", en: "Dashboard", ar: "لوحة التحكم" },
  pos: { uz: "Kassa", en: "POS Terminal", ar: "نقطة البيع" },
  products: { uz: "Mahsulotlar", en: "Products", ar: "المنتجات" },
  inventory: { uz: "Ombor", en: "Inventory", ar: "المخزون" },
  customers: { uz: "Mijozlar", en: "Customers", ar: "العملاء" },
  employees: { uz: "Xodimlar", en: "Employees", ar: "الموظفون" },
  branches: { uz: "Filiallar", en: "Branches", ar: "الفروع" },
  suppliers: { uz: "Yetkazib beruvchilar", en: "Suppliers", ar: "الموردون" },
  purchases: { uz: "Xaridlar", en: "Purchases", ar: "المشتريات" },
  returns: { uz: "Qaytarishlar", en: "Returns", ar: "المرتجعات" },
  reports: { uz: "Hisobotlar", en: "Reports", ar: "التقارير" },
  settings: { uz: "Sozlamalar", en: "Settings", ar: "الإعدادات" },
};

const NOTIFICATIONS = [
  {
    id: 1,
    text: { uz: "Nike Air Max 270 — 2 ta qoldi", en: "Nike Air Max 270 — Only 2 left", ar: "Nike Air Max 270 — متبقٍ 2 فقط" },
    type: "warning",
    time: { uz: "5 daq", en: "5 min", ar: "5 د" },
  },
  {
    id: 2,
    text: { uz: "iPhone 15 Pro — 1 ta qoldi", en: "iPhone 15 Pro — Last 1 in stock", ar: "iPhone 15 Pro — آخر قطعة" },
    type: "danger",
    time: { uz: "12 daq", en: "12 min", ar: "12 د" },
  },
  {
    id: 3,
    text: { uz: "Yangi buyurtma: ORD-4821", en: "New order: ORD-4821", ar: "طلب جديد: ORD-4821" },
    type: "info",
    time: { uz: "2 daq", en: "2 min", ar: "2 د" },
  },
];

const H = {
  search:    { uz: "Qidirish...",       en: "Search...",          ar: "بحث..." },
  notifs:    { uz: "Bildirishnomalar",  en: "Notifications",      ar: "الإشعارات" },
  ago:       { uz: "oldin",            en: "ago",                ar: "مضت" },
  settings:  { uz: "Sozlamalar",       en: "Settings",           ar: "الإعدادات" },
  logout:    { uz: "Chiqish",          en: "Logout",             ar: "تسجيل الخروج" },
  palette:   { uz: "Sahifa qidirish...", en: "Search pages...",  ar: "البحث في الصفحات..." },
  noResult:  { uz: "Sahifa topilmadi", en: "No pages found",     ar: "لا توجد صفحات" },
  navHint:   { uz: "navigatsiya",      en: "navigate",           ar: "التنقل" },
  closeHint: { uz: "yopish",           en: "close",              ar: "إغلاق" },
};

export default function Header() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const pathname = usePathname();
  const router = useRouter();
  const { setMobileOpen } = useSidebarStore();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const [mounted, setMounted] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const pageKey = pathname.split("/").pop() || "dashboard";
  const pageTitle = PAGE_TITLES[pageKey]?.[lang] || PAGE_TITLES.dashboard?.[lang] || "Dashboard";

  const handleLogout = () => {
    logout();
    router.push(`/${lang}/login`);
  };

  if (!mounted) return (
    <header className="h-14 border-b border-white/5 bg-surface-950/80" />
  );

  const role = user?.role ?? "cashier";
  const accentColor = ROLE_COLORS[role];

  return (
    <>
    <header className="h-14 flex items-center justify-between gap-4 px-4 sm:px-6 border-b border-white/5 bg-surface-950/80 backdrop-blur-sm shrink-0">
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden text-surface-400 hover:text-white p-1.5 rounded-lg hover:bg-surface-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-white font-semibold text-base">{pageTitle}</h1>
      </div>

      {/* Right: search + notif + user */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button
          onClick={() => setSearchOpen(true)}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-800/60 border border-white/8 text-surface-500 hover:border-white/16 hover:text-surface-300 transition-colors cursor-pointer w-48"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="text-xs">{H.search[lang]}</span>
          <kbd className="ms-auto text-[9px] bg-surface-700 px-1.5 py-0.5 rounded border border-white/8">⌘K</kbd>
        </button>

        {/* Language switcher */}
        <LanguageSwitcher align="right" />

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
            className="relative w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-800 transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border border-surface-950" />
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full mt-2 right-0 w-72 glass rounded-xl border border-white/8 shadow-xl z-50 overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-white/5">
                  <span className="text-white text-sm font-semibold">{H.notifs[lang]}</span>
                </div>
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="px-4 py-3 hover:bg-surface-800/50 transition-colors border-b border-white/5 last:border-0">
                    <div className="flex items-start gap-2">
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full mt-1.5 shrink-0",
                        n.type === "danger" ? "bg-red-400" : n.type === "warning" ? "bg-yellow-400" : "bg-blue-400"
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-surface-300 text-xs leading-snug">{n.text[lang]}</p>
                        <p className="text-surface-600 text-[10px] mt-0.5">{n.time[lang]} {H.ago[lang]}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-surface-800 transition-colors"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{ background: `${accentColor}20`, color: accentColor }}
            >
              {user?.avatar || "?"}
            </div>
            <div className="hidden sm:block text-start">
              <div className="text-white text-xs font-medium leading-none">{user?.name?.split(" ")[0]}</div>
              <div className="text-[10px] mt-0.5" style={{ color: accentColor }}>
                {ROLE_LABELS[role]?.[lang] || ROLE_LABELS[role]?.uz}
              </div>
            </div>
            <ChevronDown className={cn("w-3.5 h-3.5 text-surface-500 transition-transform hidden sm:block", userOpen && "rotate-180")} />
          </button>

          <AnimatePresence>
            {userOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full mt-2 right-0 w-48 glass rounded-xl border border-white/8 shadow-xl z-50 p-1"
              >
                <Link
                  href={`/${lang}/settings`}
                  onClick={() => setUserOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-surface-400 hover:text-white hover:bg-surface-800 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  {H.settings[lang]}
                </Link>
                <div className="my-1 h-px bg-white/8" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  {H.logout[lang]}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>

    {/* Command Palette Modal */}
    <AnimatePresence>
      {searchOpen && (() => {
        const q = searchQuery.toLowerCase();
        const filtered = ALL_PAGES.filter(p =>
          PAGE_LABELS[p.key]?.[lang]?.toLowerCase().includes(q) ||
          p.key.includes(q)
        );
        return (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-black/60 z-60 backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-61 flex items-start justify-center pt-24 px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.15 }}
                className="w-full max-w-md glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
              >
                {/* Search input */}
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
                  <Search className="w-4 h-4 text-surface-500 shrink-0" />
                  <input
                    ref={searchInputRef}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={H.palette[lang]}
                    className="flex-1 bg-transparent text-sm text-white placeholder-surface-600 outline-none"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="w-6 h-6 rounded-md flex items-center justify-center text-surface-500 hover:text-white hover:bg-surface-700 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Results */}
                <div className="py-2 max-h-72 overflow-y-auto">
                  {filtered.length === 0 ? (
                    <div className="px-4 py-6 text-center text-surface-600 text-sm">{H.noResult[lang]}</div>
                  ) : filtered.map((page) => {
                    const Icon = page.icon;
                    const label = PAGE_LABELS[page.key]?.[lang] ?? page.key;
                    return (
                      <Link
                        key={page.key}
                        href={`/${lang}/${page.key}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface-800/60 transition-colors group"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${page.color}18`, border: `1px solid ${page.color}30` }}
                        >
                          <Icon className="w-4 h-4" style={{ color: page.color }} />
                        </div>
                        <span className="text-surface-300 text-sm group-hover:text-white transition-colors">{label}</span>
                        <span className="ms-auto text-[10px] text-surface-600 font-mono">/{page.key}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="px-4 py-2 border-t border-white/5 flex items-center gap-3">
                  <kbd className="text-[10px] text-surface-600 bg-surface-800 px-1.5 py-0.5 rounded border border-white/8">↑↓</kbd>
                  <span className="text-surface-600 text-[10px]">{H.navHint[lang]}</span>
                  <kbd className="text-[10px] text-surface-600 bg-surface-800 px-1.5 py-0.5 rounded border border-white/8">Esc</kbd>
                  <span className="text-surface-600 text-[10px]">{H.closeHint[lang]}</span>
                </div>
              </motion.div>
            </div>
          </>
        );
      })()}
    </AnimatePresence>
    </>
    );
}
