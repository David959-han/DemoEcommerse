"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, Search, Filter, ArrowUpCircle, ArrowDownCircle, Package, AlertTriangle, Warehouse, History } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import { cn } from "@/lib/utils";
import { D, type DashLang, translateCat } from "@/i18n/dashboard";
import productsData from "@/data/products.json";
import inventoryData from "@/data/inventory.json";

type Product = (typeof productsData.products)[0];

interface HistoryEntry {
  id: string;
  product_id: string;
  product_name: string;
  type: "in" | "out";
  qty: number;
  note: string;
  user: string;
  date: string;
}

const EMPTY_RECEIVE = { product_id: "", qty: 1, note: "" };

export default function InventoryPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const statusLabel = (s: string) => {
    if (s === "active")    return { label: D.inventory.sufficient[lang], variant: "success" as const };
    if (s === "low_stock") return { label: D.common.low_stock[lang],     variant: "warning" as const };
    return { label: D.common.out_stock[lang], variant: "danger" as const };
  };

  const [products, setProducts] = useState<Product[]>(productsData.products as Product[]);
  const [history, setHistory] = useState<HistoryEntry[]>(inventoryData.history as HistoryEntry[]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [tab, setTab] = useState<"stock" | "history">("stock");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_RECEIVE);

  const filtered = useMemo(() => products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchStatus;
  }), [products, search, statusFilter]);

  const stats = useMemo(() => ({
    total:    products.length,
    low:      products.filter(p => p.status === "low_stock").length,
    out:      products.filter(p => p.status === "out_of_stock").length,
    totalQty: products.reduce((s, p) => s + p.stock, 0),
  }), [products]);

  const handleReceive = () => {
    if (!form.product_id || form.qty < 1) return;
    const prod = products.find(p => p.id === form.product_id);
    if (!prod) return;

    const entry: HistoryEntry = {
      id: `H${Date.now()}`,
      product_id: form.product_id,
      product_name: prod.name,
      type: "in",
      qty: form.qty,
      note: form.note || D.inventory.in[lang],
      user: lang === "ar" ? "أنت" : lang === "en" ? "You" : "Siz",
      date: new Date().toISOString().slice(0, 10),
    };

    setProducts(prev => prev.map(p => {
      if (p.id !== form.product_id) return p;
      const newStock = p.stock + form.qty;
      const newStatus = newStock === 0 ? "out_of_stock" : newStock <= p.min_stock ? "low_stock" : "active";
      return { ...p, stock: newStock, status: newStatus };
    }));

    setHistory(prev => [entry, ...prev]);
    setModalOpen(false);
    setForm(EMPTY_RECEIVE);
  };

  const inv = D.inventory;
  const c = D.common;

  return (
    <div className="space-y-5 max-w-7xl">
      <PageHeader
        title={inv.title[lang]}
        subtitle={inv.subtitle[lang]}
        action={
          <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]">
            <Plus className="w-4 h-4" />
            {inv.addBtn[lang]}
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: inv.totalItems[lang], value: stats.total,    icon: Package,       color: "#f59e0b" },
          { label: inv.totalQty[lang],   value: stats.totalQty, icon: Warehouse,     color: "#3b82f6" },
          { label: c.low_stock[lang],    value: stats.low,      icon: AlertTriangle, color: "#f97316" },
          { label: c.out_stock[lang],    value: stats.out,      icon: AlertTriangle, color: "#ef4444" },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 p-3 rounded-xl border border-white/8 bg-surface-900/80">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
              <s.icon className="w-4 h-4" style={{ color: s.color }} />
            </div>
            <div>
              <div className="text-white font-bold text-lg leading-none">{s.value}</div>
              <div className="text-surface-500 text-xs mt-0.5">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-surface-900/80 border border-white/8 rounded-xl w-fit">
        {([
          { key: "stock",   label: inv.tabStock[lang],   icon: Package },
          { key: "history", label: inv.tabHistory[lang], icon: History },
        ] as const).map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={cn("flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
              tab === t.key ? "bg-brand-500 text-black shadow-sm" : "text-surface-400 hover:text-white")}>
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "stock" && (
        <>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-surface-900/80 flex-1 min-w-50">
              <Search className="w-4 h-4 text-surface-500 shrink-0" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder={inv.searchPh[lang]}
                className="bg-transparent text-sm text-white placeholder-surface-600 outline-none flex-1" />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-surface-500" />
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                className="bg-surface-800 border border-white/8 text-surface-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-brand-500/40">
                <option value="all">{c.all[lang]}</option>
                <option value="active">{inv.sufficient[lang]}</option>
                <option value="low_stock">{c.low_stock[lang]}</option>
                <option value="out_of_stock">{c.out_stock[lang]}</option>
              </select>
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-white/8 bg-surface-900/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    {[inv.fProduct[lang], D.products.category[lang], inv.qty[lang], inv.min[lang], inv.progress[lang], c.status[lang]].map((h, i) => (
                      <th key={i} className="px-4 py-3 text-start text-[11px] font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/4">
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="py-12 text-center text-surface-600 text-sm">{c.notFound[lang]}</td></tr>
                  ) : filtered.map((p) => {
                    const pct = p.min_stock > 0 ? Math.min((p.stock / (p.min_stock * 3)) * 100, 100) : 100;
                    const barColor = p.stock === 0 ? "#ef4444" : p.stock <= p.min_stock ? "#f97316" : "#22c55e";
                    const cfg = statusLabel(p.status);
                    return (
                      <tr key={p.id} className="hover:bg-surface-800/40 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-surface-800 border border-white/8 flex items-center justify-center shrink-0">
                              <Package className="w-3.5 h-3.5 text-surface-500" />
                            </div>
                            <div className="text-white text-sm font-medium">{p.name}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className="text-surface-400 text-sm">{translateCat(p.category, lang)}</span></td>
                        <td className="px-4 py-3">
                          <span className={cn("text-sm font-mono font-bold",
                            p.stock === 0 ? "text-red-400" : p.stock <= p.min_stock ? "text-yellow-400" : "text-white")}>
                            {p.stock}
                          </span>
                          <span className="text-surface-600 text-xs ml-1">{lang === "ar" ? "قطعة" : lang === "en" ? "pcs" : "dona"}</span>
                        </td>
                        <td className="px-4 py-3"><span className="text-surface-500 text-sm font-mono">{p.min_stock}</span></td>
                        <td className="px-4 py-3">
                          <div className="w-24">
                            <div className="w-full h-1.5 bg-surface-800 rounded-full overflow-hidden">
                              <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: barColor }} />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><Badge variant={cfg.variant}>{cfg.label}</Badge></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-white/5">
              <span className="text-surface-500 text-xs">{filtered.length} {inv.items[lang]}</span>
            </div>
          </motion.div>
        </>
      )}

      {tab === "history" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-white/8 bg-surface-900/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {[inv.movement[lang], inv.fProduct[lang], inv.qty[lang], c.note[lang], inv.employee[lang], c.date[lang]].map((h, i) => (
                    <th key={i} className="px-4 py-3 text-start text-[11px] font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/4">
                {history.length === 0 ? (
                  <tr><td colSpan={6} className="py-12 text-center text-surface-600 text-sm">{inv.histEmpty[lang]}</td></tr>
                ) : history.map((h) => (
                  <tr key={h.id} className="hover:bg-surface-800/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {h.type === "in" ? (
                          <div className="w-7 h-7 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                            <ArrowUpCircle className="w-3.5 h-3.5 text-green-400" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                            <ArrowDownCircle className="w-3.5 h-3.5 text-red-400" />
                          </div>
                        )}
                        <span className={cn("text-sm font-medium", h.type === "in" ? "text-green-400" : "text-red-400")}>
                          {h.type === "in" ? inv.in[lang] : inv.out[lang]}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="text-white text-sm">{h.product_name}</span></td>
                    <td className="px-4 py-3">
                      <span className={cn("text-sm font-mono font-bold", h.type === "in" ? "text-green-400" : "text-red-400")}>
                        {h.type === "in" ? "+" : "-"}{h.qty}
                      </span>
                    </td>
                    <td className="px-4 py-3"><span className="text-surface-400 text-sm">{h.note}</span></td>
                    <td className="px-4 py-3"><span className="text-surface-400 text-sm">{h.user}</span></td>
                    <td className="px-4 py-3"><span className="text-surface-500 text-sm">{h.date}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-white/5">
            <span className="text-surface-500 text-xs">{history.length} {inv.movements[lang]}</span>
          </div>
        </motion.div>
      )}

      {/* Receive Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={inv.modalTitle[lang]} size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-surface-400 text-xs font-medium mb-1.5">{inv.fProduct[lang]}</label>
            <select value={form.product_id} onChange={e => setForm(prev => ({ ...prev, product_id: e.target.value }))}
              className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
              <option value="">{inv.selectProd[lang]}</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} ({inv.remaining[lang]} {p.stock})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-surface-400 text-xs font-medium mb-1.5">{inv.fQty[lang]}</label>
            <input type="number" min={1} value={form.qty} onChange={e => setForm(prev => ({ ...prev, qty: +e.target.value }))}
              className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50" />
          </div>
          <div>
            <label className="block text-surface-400 text-xs font-medium mb-1.5">{c.note[lang]}</label>
            <input type="text" value={form.note} onChange={e => setForm(prev => ({ ...prev, note: e.target.value }))}
              placeholder={inv.fNotePh[lang]}
              className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50" />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-surface-400 text-sm">{c.cancel[lang]}</button>
            <button onClick={handleReceive} className="flex-1 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm transition-all">
              {inv.addBtn[lang]}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
