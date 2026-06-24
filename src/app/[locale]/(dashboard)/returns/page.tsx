"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { RotateCcw, Search, CheckCircle2, Clock, XCircle, Eye, User, Package, DollarSign } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import { TableSkeleton, StatCardSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { D, type DashLang } from "@/i18n/dashboard";
import returnsData from "@/data/returns.json";

type ReturnStatus = "approved" | "pending" | "rejected";

interface Return {
  id: string; date: string; customer: string; product: string;
  qty: number; amount: number; reason: string; status: ReturnStatus; cashier: string;
}

export default function ReturnsPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const STATUS_CONFIG = {
    approved: { label: D.returns.approved[lang], variant: "success" as const, icon: CheckCircle2 },
    pending:  { label: D.returns.pending[lang],  variant: "warning" as const, icon: Clock        },
    rejected: { label: D.returns.rejected[lang], variant: "danger"  as const, icon: XCircle      },
  };

  const [loading, setLoading] = useState(true);
  const [returns] = useState<Return[]>(returnsData.returns as Return[]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [detail, setDetail] = useState<Return | null>(null);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t); }, []);

  const filtered = useMemo(() => returns.filter((r) => {
    const matchSearch = r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.customer.toLowerCase().includes(search.toLowerCase()) || r.product.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return matchSearch && matchStatus;
  }), [returns, search, statusFilter]);

  const stats = useMemo(() => ({
    total:       returns.length,
    approved:    returns.filter(r => r.status === "approved").length,
    pending:     returns.filter(r => r.status === "pending").length,
    rejected:    returns.filter(r => r.status === "rejected").length,
    totalAmount: returns.filter(r => r.status === "approved").reduce((s, r) => s + r.amount, 0),
  }), [returns]);

  const ret = D.returns;
  const c = D.common;

  if (loading) return (
    <div className="space-y-5 max-w-7xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5"><div className="h-6 w-32 rounded-lg bg-surface-800/60 animate-pulse" /><div className="h-3 w-44 rounded bg-surface-800/40 animate-pulse" /></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{[0,1,2,3].map(i => <StatCardSkeleton key={i} />)}</div>
      <TableSkeleton rows={6} cols={8} />
    </div>
  );

  return (
    <div className="space-y-5 max-w-7xl">
      <PageHeader
        title={ret.title[lang]}
        subtitle={`${returns.length} ${ret.subtitle[lang]}`}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: ret.totalRet[lang],  value: stats.total,    icon: RotateCcw,    color: "#f59e0b" },
          { label: ret.approved[lang],  value: stats.approved, icon: CheckCircle2, color: "#22c55e" },
          { label: ret.pending[lang],   value: stats.pending,  icon: Clock,        color: "#f97316" },
          { label: ret.rejected[lang],  value: stats.rejected, icon: XCircle,      color: "#ef4444" },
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
        className="flex items-center gap-3 p-4 rounded-2xl border border-red-500/20 bg-red-500/5">
        <DollarSign className="w-5 h-5 text-red-400 shrink-0" />
        <div>
          <span className="text-surface-400 text-sm">{ret.approved[lang]}: </span>
          <span className="text-red-400 font-bold text-sm font-mono">{stats.totalAmount.toLocaleString()} so&apos;m</span>
        </div>
      </motion.div>

      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-surface-900/80 flex-1 min-w-50">
          <Search className="w-4 h-4 text-surface-500 shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={ret.searchPh[lang]}
            className="bg-transparent text-sm text-white placeholder-surface-600 outline-none flex-1" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="bg-surface-800 border border-white/8 text-surface-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-brand-500/40">
          <option value="all">{ret.allStatus[lang]}</option>
          <option value="approved">{ret.approved[lang]}</option>
          <option value="pending">{ret.pending[lang]}</option>
          <option value="rejected">{ret.rejected[lang]}</option>
        </select>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/8 bg-surface-900/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {["#", ret.colDate[lang], ret.colCustomer[lang], ret.colProduct[lang], ret.colQty[lang], ret.colAmount[lang], ret.colCashier[lang], c.status[lang], ""].map((h, i) => (
                  <th key={i} className="px-4 py-3 text-start text-[11px] font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {filtered.length === 0 ? (
                <tr><td colSpan={9} className="py-14 text-center text-surface-600 text-sm">{ret.notFound[lang]}</td></tr>
              ) : filtered.map((r, i) => {
                const cfg = STATUS_CONFIG[r.status];
                return (
                  <motion.tr key={r.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                    className="hover:bg-surface-800/40 transition-colors group">
                    <td className="px-4 py-3"><span className="text-brand-400 text-sm font-mono font-medium">{r.id}</span></td>
                    <td className="px-4 py-3"><span className="text-surface-400 text-sm">{r.date}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-surface-800 border border-white/8 flex items-center justify-center shrink-0"><User className="w-3.5 h-3.5 text-surface-500" /></div>
                        <span className="text-white text-sm font-medium">{r.customer}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2"><Package className="w-3.5 h-3.5 text-surface-500 shrink-0" /><span className="text-surface-300 text-sm">{r.product}</span></div>
                    </td>
                    <td className="px-4 py-3"><span className="text-surface-300 text-sm">{r.qty}</span></td>
                    <td className="px-4 py-3"><span className="text-white text-sm font-mono">{r.amount.toLocaleString()}</span></td>
                    <td className="px-4 py-3"><span className="text-surface-400 text-sm">{r.cashier}</span></td>
                    <td className="px-4 py-3"><Badge variant={cfg.variant}>{cfg.label}</Badge></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setDetail(r)}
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
      <Modal open={!!detail} onClose={() => setDetail(null)} title={`${ret.detailTitle[lang]} — ${detail?.id}`} size="md">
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
                { label: ret.colCustomer[lang], value: detail.customer },
                { label: ret.colProduct[lang],  value: detail.product  },
                { label: ret.colQty[lang],      value: `${detail.qty}` },
                { label: ret.colAmount[lang],   value: `${detail.amount.toLocaleString()} so'm` },
                { label: ret.colCashier[lang],  value: detail.cashier  },
                { label: ret.colDate[lang],     value: detail.date     },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="text-surface-500 text-sm">{row.label}</span>
                  <span className={cn("text-sm font-medium", row.label === ret.colAmount[lang] ? "text-red-400 font-mono" : "text-white")}>{row.value}</span>
                </div>
              ))}
              <div className="p-3 rounded-xl bg-surface-800/60 border border-white/5">
                <p className="text-surface-500 text-xs mb-1">{ret.colReason[lang]}</p>
                <p className="text-surface-300 text-sm">{detail.reason}</p>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
