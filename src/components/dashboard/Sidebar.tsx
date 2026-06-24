"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, ShoppingCart, Package, Warehouse,
  Users, UserCog, Building2, Truck, ShoppingBag,
  RotateCcw, BarChart3, Settings, Zap, ChevronLeft,
  ChevronRight, X, Store,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { useSidebarStore } from "@/lib/store/sidebarStore";
import { ROLE_LABELS, ROLE_COLORS, type UserRole } from "@/lib/types/auth";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";

const NAV_ITEMS = [
  { key: "dashboard", icon: LayoutDashboard, href: "/dashboard", roles: ["director", "manager"] as UserRole[] },
  { key: "pos", icon: ShoppingCart, href: "/pos", roles: ["director", "cashier"] as UserRole[] },
  { key: "products", icon: Package, href: "/products", roles: ["director", "manager", "cashier", "storekeeper"] as UserRole[] },
  { key: "inventory", icon: Warehouse, href: "/inventory", roles: ["director", "manager", "storekeeper"] as UserRole[] },
  { key: "customers", icon: Users, href: "/customers", roles: ["director", "manager", "cashier"] as UserRole[] },
  { key: "employees", icon: UserCog, href: "/employees", roles: ["director"] as UserRole[] },
  { key: "branches", icon: Building2, href: "/branches", roles: ["director"] as UserRole[] },
  { key: "suppliers", icon: Truck, href: "/suppliers", roles: ["director", "manager", "storekeeper"] as UserRole[] },
  { key: "purchases", icon: ShoppingBag, href: "/purchases", roles: ["director", "manager", "storekeeper"] as UserRole[] },
  { key: "returns", icon: RotateCcw, href: "/returns", roles: ["director", "manager", "cashier"] as UserRole[] },
  { key: "reports", icon: BarChart3, href: "/reports", roles: ["director", "manager"] as UserRole[] },
  { key: "settings", icon: Settings, href: "/settings", roles: ["director", "manager", "cashier", "storekeeper"] as UserRole[] },
] as const;

const NAV_LABELS: Record<string, Record<string, string>> = {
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

const NAV_GROUPS = [
  { label: { uz: "ASOSIY", en: "MAIN", ar: "رئيسي" }, keys: ["dashboard", "pos"] },
  { label: { uz: "KATALOG", en: "CATALOG", ar: "الكتالوج" }, keys: ["products", "inventory"] },
  { label: { uz: "CRM", en: "CRM", ar: "إدارة العملاء" }, keys: ["customers", "employees", "branches"] },
  { label: { uz: "YETKAZIB BERISH", en: "SUPPLY", ar: "التوريد" }, keys: ["suppliers", "purchases", "returns"] },
  { label: { uz: "TAHLIL", en: "ANALYTICS", ar: "التحليلات" }, keys: ["reports", "settings"] },
];

export default function Sidebar() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const pathname = usePathname();
  const { collapsed, toggle, mobileOpen, setMobileOpen } = useSidebarStore();
  const [mounted, setMounted] = useState(false);

  const user = useAuthStore((s) => s.user);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const role = user?.role ?? "cashier";
  const accentColor = ROLE_COLORS[role];

  const isActive = (href: string) =>
    pathname === `/${lang}${href}` || pathname.startsWith(`/${lang}${href}/`);

  const visibleItems = NAV_ITEMS.filter((item) =>
    (item.roles as readonly string[]).includes(role)
  );

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className={cn("flex items-center gap-2.5 px-3 py-4 border-b border-white/5", collapsed && "justify-center px-0")}>
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.4)]">
          <Zap className="w-4 h-4 text-black fill-black" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden"
            >
              <div className="font-bold text-white text-sm leading-none whitespace-nowrap">Yanchar</div>
              <div className="text-[9px] text-brand-400 tracking-widest uppercase mt-0.5 whitespace-nowrap">
                {user?.store_name || "Mega Tahlil"}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Store/branch info */}
      {!collapsed && user?.branch_name && (
        <div className="mx-3 mt-3 px-3 py-2 rounded-lg bg-surface-800/60 border border-white/5 flex items-center gap-2">
          <Store className="w-3.5 h-3.5 text-surface-500 shrink-0" />
          <span className="text-xs text-surface-400 truncate">{user.branch_name}</span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV_GROUPS.map((group) => {
          const groupItems = group.keys
            .map((k) => visibleItems.find((i) => i.key === k))
            .filter(Boolean);
          if (groupItems.length === 0) return null;

          return (
            <div key={group.keys[0]} className="mb-3">
              {!collapsed && (
                <div className="px-2 mb-1">
                  <span className="text-[9px] font-semibold text-surface-600 tracking-widest uppercase">
                    {group.label[lang] || group.label.uz}
                  </span>
                </div>
              )}
              {groupItems.map((item) => {
                if (!item) return null;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.key}
                    href={`/${lang}${item.href}`}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? (NAV_LABELS[item.key]?.[lang] || NAV_LABELS[item.key]?.uz) : undefined}
                    className={cn(
                      "relative flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all duration-150 group",
                      collapsed && "justify-center px-0 w-10 h-10 mx-auto",
                      active
                        ? "bg-brand-500/12 text-brand-400 font-medium"
                        : "text-surface-400 hover:text-white hover:bg-surface-800/60"
                    )}
                  >
                    {active && !collapsed && (
                      <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-brand-400 shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                    )}
                    <item.icon
                      className={cn(
                        "shrink-0 transition-colors",
                        collapsed ? "w-5 h-5" : "w-4 h-4",
                        active ? "text-brand-400" : "text-surface-500 group-hover:text-surface-300"
                      )}
                    />
                    {!collapsed && (
                      <span className="truncate">
                        {NAV_LABELS[item.key]?.[lang] || NAV_LABELS[item.key]?.uz}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* User card */}
      <div className={cn("border-t border-white/5 p-3", collapsed && "px-1")}>
        {collapsed ? (
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold mx-auto"
            style={{ background: `${accentColor}20`, color: accentColor }}
          >
            {user?.avatar || "?"}
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
              style={{ background: `${accentColor}20`, color: accentColor }}
            >
              {user?.avatar || "?"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-xs font-medium truncate">{user?.name}</div>
              <div className="text-xs truncate" style={{ color: accentColor }}>
                {ROLE_LABELS[role]?.[lang] || ROLE_LABELS[role]?.uz}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden lg:flex flex-col h-screen bg-surface-900 border-r border-white/5 relative shrink-0 overflow-hidden"
      >
        <SidebarContent />

        {/* Collapse toggle */}
        <button
          onClick={toggle}
          className="absolute top-4 -right-3 w-6 h-6 rounded-full bg-surface-800 border border-white/10 flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-700 transition-colors z-10 shadow-lg"
        >
          {collapsed
            ? <ChevronRight className="w-3 h-3" />
            : <ChevronLeft className="w-3 h-3" />
          }
        </button>
      </motion.aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed left-0 top-0 bottom-0 w-64 flex flex-col bg-surface-900 border-r border-white/5 z-50 lg:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 text-surface-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
