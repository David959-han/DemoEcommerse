"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, Search, Truck, CheckCircle2, Clock, XCircle, Eye, Package, TrendingUp, Plus, X } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import { TableSkeleton, StatCardSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { toast } from "@/lib/store/toastStore";
import { AnimatePresence } from "framer-motion";
import { D, type DashLang } from "@/i18n/dashboard";
import purchasesData from "@/data/purchases.json";
import suppliersData from "@/data/suppliers.json";

type PurchaseStatus = "delivered" | "pending" | "in_transit" | "cancelled";

interface Purchase {
  id: string; date: string; supplier: string; supplier_id: string;
  items: number; total: number; status: PurchaseStatus; employee: string; note: string;
}

const EMPTY_FORM = { supplier: "", supplier_id: "", items: 1, total: 0, status: "pending" as PurchaseStatus, note: "" };

export default function PurchasesPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const STATUS_CONFIG = {
    delivered:  { label: D.purchases.delivered[lang],  variant: "success" as const, icon: CheckCircle2 },
    pending:    { label: D.purchases.pending[lang],    variant: "warning" as const, icon: Clock        },
    in_transit: { label: D.purchases.inTransit[lang],  variant: "info"    as const, icon: Truck        },
    cancelled:  { label: D.purchases.cancelled[lang],  variant: "danger"  as const, icon: XCircle      },
  };

  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState<Purchase[]>(purchasesData.purchases as Purchase[]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [detail, setDetail] = useState<Purchase | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t); }, []);

  const handleAddSave = () => {
    if (!form.supplier || form.items < 1 || form.total < 1) return;
    const now = new Date();
    const newPO: Purchase = {
      id: `PO-${String(purchases.length + 1).padStart(3, "0")}`,
      date: now.toISOString().slice(0, 10),
      supplier: form.supplier, supplier_id: form.supplier_id,
      items: form.items, total: form.total, status: form.status,
      employee: lang === "ar" ? "أنت" : lang === "en" ? "You" : "Siz",
      note: form.note,
    };
    setPurchases(prev => [newPO, ...prev]);
    toast.success(lang === "en" ? "Purchase order added" : lang === "ar" ? "تمت الإضافة" : "Xarid qo'shildi");
    setAddOpen(false);
    setForm(EMPTY_FORM);
  };

  const filtered = useMemo(() => purchases.filter((p) => {
    const matchSearch = p.id.toLowerCase().includes(search.toLowerCase()) || p.supplier.toLowerCase().includes(search.toLowerCase()) || p.employee.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchStatus;
  }), [purchases, search, statusFilter]);

  const stats = useMemo(() => ({
    total:       purchases.length,
    delivered:   purchases.filter(p => p.status === "delivered").length,
    pending:     purchases.filter(p => p.status === "pending").length,
    in_transit:  purchases.filter(p => p.status === "in_transit").length,
    totalAmount: purchases.filter(p => p.status !== "cancelled").reduce((s, p) => s + p.total, 0),
  }), [purchases]);

  const pur = D.purchases;
  const c = D.common;

  if (loading) return (
    <div className="space-y-5 max-w-7xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5"><div className="h-6 w-28 rounded-lg bg-surface-800/60 animate-pulse" /><div className="h-3 w-40 rounded bg-surface-800/40 animate-pulse" /></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{[0,1,2,3].map(i => <StatCardSkeleton key={i} />)}</div>
      <TableSkeleton rows={7} cols={7} />
    </div>
  );

  return (
    <div className="space-y-5 max-w-7xl">
      <PageHeader
        title={pur.title[lang]}
        subtitle={`${purchases.length} ${pur.subtitle[lang]}`}
        action={
          <button onClick={() => { setForm(EMPTY_FORM); setAddOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]">
            <Plus className="w-4 h-4" />
            {pur.addBtn[lang]}
          </button>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: pur.totalPO[lang],    value: stats.total,      icon: ShoppingBag,  color: "#f59e0b" },
          { label: pur.delivered[lang],  value: stats.delivered,  icon: CheckCircle2, color: "#22c55e" },
          { label: pur.pending[lang],    value: stats.pending,    icon: Clock,        color: "#f97316" },
          { label: pur.inTransit[lang],  value: stats.in_transit, icon: Truck,        color: "#3b82f6" },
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

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}
        className="flex items-center gap-3 p-4 rounded-2xl border border-brand-500/20 bg-brand-500/5">
        <TrendingUp className="w-5 h-5 text-brand-400 shrink-0" />
        <div>
          <span className="text-surface-400 text-sm">{c.total[lang]}: </span>
          <span className="text-brand-400 font-bold text-sm font-mono">{(stats.totalAmount / 1_000_000).toFixed(2)} mln so&apos;m</span>
        </div>
      </motion.div>

      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-surface-900/80 flex-1 min-w-50">
          <Search className="w-4 h-4 text-surface-500 shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={pur.searchPh[lang]}
            className="bg-transparent text-sm text-white placeholder-surface-600 outline-none flex-1" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="bg-surface-800 border border-white/8 text-surface-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-brand-500/40">
          <option value="all">{pur.allStatus[lang]}</option>
          <option value="delivered">{pur.delivered[lang]}</option>
          <option value="pending">{pur.pending[lang]}</option>
          <option value="in_transit">{pur.inTransit[lang]}</option>
          <option value="cancelled">{pur.cancelled[lang]}</option>
        </select>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/8 bg-surface-900/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {[pur.colPO[lang], pur.colDate[lang], pur.colSupplier[lang], pur.colItems[lang], pur.colTotal[lang], pur.colEmployee[lang], pur.colStatus[lang], ""].map((h, i) => (
                  <th key={i} className="px-4 py-3 text-start text-[11px] font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="py-14 text-center text-surface-600 text-sm">{pur.notFound[lang]}</td></tr>
              ) : filtered.map((p, i) => {
                const cfg = STATUS_CONFIG[p.status];
                return (
                  <motion.tr key={p.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                    className="hover:bg-surface-800/40 transition-colors group">
                    <td className="px-4 py-3"><span className="text-brand-400 text-sm font-mono font-medium">{p.id}</span></td>
                    <td className="px-4 py-3"><span className="text-surface-400 text-sm">{p.date}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-surface-800 border border-white/8 flex items-center justify-center shrink-0">
                          <Truck className="w-3.5 h-3.5 text-surface-500" />
                        </div>
                        <span className="text-white text-sm font-medium">{p.supplier}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5"><Package className="w-3.5 h-3.5 text-surface-500" /><span className="text-surface-300 text-sm">{p.items}</span></div>
                    </td>
                    <td className="px-4 py-3"><span className="text-white text-sm font-mono">{(p.total / 1_000_000).toFixed(2)} M</span></td>
                    <td className="px-4 py-3"><span className="text-surface-400 text-sm">{p.employee}</span></td>
                    <td className="px-4 py-3"><Badge variant={cfg.variant}>{cfg.label}</Badge></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setDetail(p)}
                        className={cn("opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-700")}>
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-white/5">
          <span className="text-surface-500 text-xs">{filtered.length} {c.showing[lang]}</span>
        </div>
      </motion.div>

      {/* Detail Modal */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={`${pur.detailTitle[lang]} — ${detail?.id}`} size="md">
        {detail && (() => {
          const cfg = STATUS_CONFIG[detail.status];
          const StatusIcon = cfg.icon;
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800">
                <span className="text-surface-400 text-sm">{c.status[lang]}</span>
                <div className="flex items-center gap-2"><StatusIcon className="w-4 h-4 text-surface-400" /><Badge variant={cfg.variant}>{cfg.label}</Badge></div>
              </div>
              {[
                { label: pur.colSupplier[lang], value: detail.supplier },
                { label: pur.colDate[lang],     value: detail.date },
                { label: pur.colEmployee[lang], value: detail.employee },
                { label: pur.colItems[lang],    value: `${detail.items}` },
                { label: pur.colTotal[lang],    value: `${(detail.total / 1_000_000).toFixed(2)} mln so'm` },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="text-surface-500 text-sm">{row.label}</span>
                  <span className={cn("text-sm font-medium", row.label === pur.colTotal[lang] ? "text-brand-400 font-mono" : "text-white")}>{row.value}</span>
                </div>
              ))}
              {detail.note && (
                <div className="p-3 rounded-xl bg-surface-800/60 border border-white/5">
                  <p className="text-surface-500 text-xs mb-1">{c.note[lang]}</p>
                  <p className="text-surface-300 text-sm">{detail.note}</p>
                </div>
              )}
            </div>
          );
        })()}
      </Modal>

      {/* Add Purchase Modal */}
      <AnimatePresence>
        {addOpen && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setAddOpen(false)} />
            <motion.div className="relative w-full max-w-md bg-surface-900 border border-white/10 rounded-2xl p-6 shadow-2xl"
              initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-semibold">{pur.addTitle[lang]}</h2>
                <button onClick={() => setAddOpen(false)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-surface-400 text-xs mb-1.5 block">{pur.fSupplier[lang]}</label>
                  <select value={form.supplier_id} onChange={e => {
                    const s = suppliersData.suppliers.find(s => s.id === e.target.value);
                    setForm(p => ({ ...p, supplier_id: e.target.value, supplier: s?.name ?? "" }));
                  }} className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
                    <option value="">— {lang === "en" ? "Select" : lang === "ar" ? "اختر" : "Tanlang"} —</option>
                    {suppliersData.suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-surface-400 text-xs mb-1.5 block">{pur.fItems[lang]}</label>
                    <input type="number" min={1} value={form.items} onChange={e => setForm(p => ({ ...p, items: +e.target.value }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50" />
                  </div>
                  <div>
                    <label className="text-surface-400 text-xs mb-1.5 block">{pur.fTotal[lang]}</label>
                    <input type="number" min={0} value={form.total} onChange={e => setForm(p => ({ ...p, total: +e.target.value }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50" />
                  </div>
                </div>
                <div>
                  <label className="text-surface-400 text-xs mb-1.5 block">{c.status[lang]}</label>
                  <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value as PurchaseStatus }))}
                    className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
                    <option value="pending">{pur.pending[lang]}</option>
                    <option value="in_transit">{pur.inTransit[lang]}</option>
                    <option value="delivered">{pur.delivered[lang]}</option>
                    <option value="cancelled">{pur.cancelled[lang]}</option>
                  </select>
                </div>
                <div>
                  <label className="text-surface-400 text-xs mb-1.5 block">{c.note[lang]}</label>
                  <input type="text" value={form.note} onChange={e => setForm(p => ({ ...p, note: e.target.value }))}
                    placeholder={pur.fNote[lang]}
                    className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50" />
                </div>
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setAddOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-surface-300 text-sm hover:bg-white/5 transition-colors">{c.cancel[lang]}</button>
                <button onClick={handleAddSave} disabled={!form.supplier || form.items < 1 || form.total < 1}
                  className="flex-1 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-black text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                  {c.add[lang]}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
