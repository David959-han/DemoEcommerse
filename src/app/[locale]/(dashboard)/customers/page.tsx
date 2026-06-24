"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, Search, Edit2, Trash2, Users, Star, TrendingUp, UserPlus, Phone, ShoppingBag, Award } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import { CardSkeleton, StatCardSkeleton } from "@/components/ui/Skeleton";
import Image from "next/image";
import { toast } from "@/lib/store/toastStore";
import { D, type DashLang } from "@/i18n/dashboard";
import customersData from "@/data/customers.json";

const SEGMENT_COLORS: Record<string, string> = {
  VIP: "7c3aed", Doimiy: "0ea5e9", Yangi: "16a34a", Uyqu: "475569",
};

function customerAvatarUrl(name: string, segment: string) {
  const bg = SEGMENT_COLORS[segment] ?? "f59e0b";
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=80&background=${bg}&color=fff&bold=true&length=2`;
}

type Customer = (typeof customersData.customers)[0];
type Segment = "VIP" | "Doimiy" | "Yangi" | "Uyqu";

const SEGMENT_CONFIG: Record<Segment, { variant: "purple" | "info" | "success" | "default"; icon: string }> = {
  VIP:    { variant: "purple",  icon: "👑" },
  Doimiy: { variant: "info",    icon: "⭐" },
  Yangi:  { variant: "success", icon: "🌱" },
  Uyqu:   { variant: "default", icon: "💤" },
};

const EMPTY_CUSTOMER = {
  id: "", name: "", phone: "", email: "", total_purchases: 0,
  total_spent: 0, bonus_points: 0, segment: "Yangi" as Segment, last_visit: "", avatar: "",
};

export default function CustomersPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState<Customer[]>(customersData.customers as Customer[]);
  const [search, setSearch] = useState("");
  const [segFilter, setSegFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [detailCustomer, setDetailCustomer] = useState<Customer | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null);
  const [form, setForm] = useState(EMPTY_CUSTOMER);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 550); return () => clearTimeout(t); }, []);

  const filtered = useMemo(() => customers.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search);
    const matchSeg = segFilter === "all" || c.segment === segFilter;
    return matchSearch && matchSeg;
  }), [customers, search, segFilter]);

  const stats = useMemo(() => ({
    total:        customers.length,
    vip:          customers.filter(c => c.segment === "VIP").length,
    newCount:     customers.filter(c => c.segment === "Yangi").length,
    totalRevenue: customers.reduce((s, c) => s + c.total_spent, 0),
  }), [customers]);

  const openAdd = () => { setEditCustomer(null); setForm(EMPTY_CUSTOMER); setModalOpen(true); };
  const openEdit = (c: Customer) => { setEditCustomer(c); setForm({ ...c, segment: c.segment as Segment }); setDetailCustomer(null); setModalOpen(true); };

  const handleSave = () => {
    if (!form.name || !form.phone) { toast.error(lang === "en" ? "Name and phone required" : lang === "ar" ? "الاسم والهاتف مطلوبان" : "Ism va telefon kiritilishi shart"); return; }
    const avatar = form.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    if (editCustomer) {
      setCustomers(prev => prev.map(c => c.id === editCustomer.id ? { ...form, avatar } : c));
      toast.success(`${form.name} ${lang === "en" ? "updated" : lang === "ar" ? "تم التحديث" : "yangilandi"}`);
    } else {
      setCustomers(prev => [...prev, { ...form, id: `C${Date.now()}`, avatar, last_visit: new Date().toISOString().slice(0, 10) }]);
      toast.success(`${form.name} ${lang === "en" ? "added" : lang === "ar" ? "تمت الإضافة" : "qo'shildi"}`);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    const customer = customers.find(c => c.id === id);
    setCustomers(prev => prev.filter(c => c.id !== id));
    setDeleteId(null);
    toast.success(`${customer?.name} ${lang === "en" ? "deleted" : lang === "ar" ? "تم الحذف" : "o'chirildi"}`);
  };

  const cst = D.customers;
  const c = D.common;

  if (loading) return (
    <div className="space-y-5 max-w-7xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5"><div className="h-6 w-24 rounded-lg bg-surface-800/60 animate-pulse" /><div className="h-3 w-36 rounded bg-surface-800/40 animate-pulse" /></div>
        <div className="h-9 w-32 rounded-xl bg-surface-800/60 animate-pulse" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{[0,1,2,3].map(i => <StatCardSkeleton key={i} />)}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">{[0,1,2,3,4,5].map(i => <CardSkeleton key={i} />)}</div>
    </div>
  );

  return (
    <div className="space-y-5 max-w-7xl">
      <PageHeader
        title={cst.title[lang]}
        subtitle={`CRM — ${customers.length} ${cst.subtitle[lang]}`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]">
            <Plus className="w-4 h-4" />
            {cst.addBtn[lang]}
          </button>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: cst.totalCust[lang], value: stats.total,                                       icon: Users,     color: "#f59e0b" },
          { label: "VIP",               value: stats.vip,                                          icon: Star,      color: "#a855f7" },
          { label: cst.newCust[lang],   value: stats.newCount,                                     icon: UserPlus,  color: "#22c55e" },
          { label: cst.totalRev[lang],  value: (stats.totalRevenue / 1000000).toFixed(1) + "M",   icon: TrendingUp, color: "#3b82f6" },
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

      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-surface-900/80 flex-1 min-w-50">
          <Search className="w-4 h-4 text-surface-500 shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={cst.searchPh[lang]}
            className="bg-transparent text-sm text-white placeholder-surface-600 outline-none flex-1" />
        </div>
        <select value={segFilter} onChange={e => setSegFilter(e.target.value)}
          className="bg-surface-800 border border-white/8 text-surface-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-brand-500/40">
          <option value="all">{cst.allSeg[lang]}</option>
          {customersData.segments.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.length === 0 ? (
          <div className="col-span-3 py-16 text-center text-surface-600">{cst.notFound[lang]}</div>
        ) : filtered.map((cust, i) => (
          <motion.div key={cust.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            onClick={() => setDetailCustomer(cust)}
            className="p-4 rounded-2xl border border-white/8 bg-surface-900/80 hover:border-brand-500/30 hover:bg-surface-800/60 transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shrink-0">
                  <Image src={customerAvatarUrl(cust.name, cust.segment)} alt={cust.name} width={40} height={40} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{cust.name}</div>
                  <div className="flex items-center gap-1 text-surface-500 text-xs mt-0.5"><Phone className="w-3 h-3" />{cust.phone}</div>
                </div>
              </div>
              <Badge variant={SEGMENT_CONFIG[cust.segment as Segment].variant}>
                {SEGMENT_CONFIG[cust.segment as Segment].icon} {cust.segment}
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/5">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-surface-500 text-[10px] mb-0.5"><ShoppingBag className="w-3 h-3" />{lang === "en" ? "Purch." : lang === "ar" ? "شراء" : "Xarid"}</div>
                <div className="text-white font-semibold text-sm">{cust.total_purchases}</div>
              </div>
              <div className="text-center border-x border-white/5">
                <div className="flex items-center justify-center gap-1 text-surface-500 text-[10px] mb-0.5"><TrendingUp className="w-3 h-3" />{lang === "en" ? "Sum" : lang === "ar" ? "المبلغ" : "So'm"}</div>
                <div className="text-white font-semibold text-sm">{(cust.total_spent / 1000000).toFixed(1)}M</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-surface-500 text-[10px] mb-0.5"><Award className="w-3 h-3" />{lang === "en" ? "Bonus" : lang === "ar" ? "نقاط" : "Bonus"}</div>
                <div className="text-brand-400 font-semibold text-sm">{cust.bonus_points}</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
              <span className="text-surface-600 text-xs">{cst.fLastVisit[lang]}: {cust.last_visit || "—"}</span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={e => { e.stopPropagation(); openEdit(cust); }} className="w-6 h-6 rounded-md flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-700 transition-colors"><Edit2 className="w-3 h-3" /></button>
                <button onClick={e => { e.stopPropagation(); setDeleteId(cust.id); }} className="w-6 h-6 rounded-md flex items-center justify-center text-surface-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3 h-3" /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal */}
      <Modal open={!!detailCustomer} onClose={() => setDetailCustomer(null)} title={cst.cardTitle[lang]} size="md">
        {detailCustomer && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0">
                <Image src={customerAvatarUrl(detailCustomer.name, detailCustomer.segment)} alt={detailCustomer.name} width={64} height={64} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-semibold text-lg">{detailCustomer.name}</div>
                <div className="text-surface-500 text-sm">{detailCustomer.email}</div>
                <div className="flex items-center gap-1 text-surface-400 text-sm mt-1"><Phone className="w-3.5 h-3.5" />{detailCustomer.phone}</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: cst.totalPurch[lang], value: detailCustomer.total_purchases, suffix: lang === "en" ? "pcs" : lang === "ar" ? "قطعة" : "ta" },
                { label: cst.spent[lang],      value: (detailCustomer.total_spent / 1000000).toFixed(2), suffix: "M" },
                { label: cst.bonus[lang],      value: detailCustomer.bonus_points, suffix: lang === "en" ? "pts" : lang === "ar" ? "نقطة" : "ball" },
              ].map((s, i) => (
                <div key={i} className="p-3 rounded-xl bg-surface-800 text-center">
                  <div className="text-white font-bold text-lg">{s.value}</div>
                  <div className="text-surface-500 text-xs">{s.suffix}</div>
                  <div className="text-surface-600 text-[10px] mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800">
              <span className="text-surface-400 text-sm">{cst.fSegment[lang]}</span>
              <Badge variant={SEGMENT_CONFIG[detailCustomer.segment as Segment].variant}>
                {SEGMENT_CONFIG[detailCustomer.segment as Segment].icon} {detailCustomer.segment}
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-surface-800">
              <span className="text-surface-400 text-sm">{cst.fLastVisit[lang]}</span>
              <span className="text-white text-sm">{detailCustomer.last_visit || "—"}</span>
            </div>
            <button onClick={() => openEdit(detailCustomer)} className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm transition-all">
              {c.edit[lang]}
            </button>
          </div>
        )}
      </Modal>

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editCustomer ? cst.editTitle[lang] : cst.addTitle[lang]}>
        <div className="space-y-4">
          {[
            { label: cst.fName[lang],  key: "name",  type: "text"  },
            { label: cst.fPhone[lang], key: "phone", type: "text"  },
            { label: "Email",          key: "email", type: "email" },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-surface-400 text-xs font-medium mb-1.5">{f.label}</label>
              <input type={f.type} value={(form as Record<string, unknown>)[f.key] as string}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50 transition-colors" />
            </div>
          ))}
          <div>
            <label className="block text-surface-400 text-xs font-medium mb-1.5">{cst.fSegment[lang]}</label>
            <select value={form.segment} onChange={e => setForm(prev => ({ ...prev, segment: e.target.value as Segment }))}
              className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
              {customersData.segments.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-surface-400 text-sm">{c.cancel[lang]}</button>
            <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm transition-all">
              {editCustomer ? c.save[lang] : c.add[lang]}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title={c.confirmDel[lang]} size="sm">
        <div className="space-y-4">
          <p className="text-surface-400 text-sm">{cst.delWarning[lang]}</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-surface-400 text-sm">{c.cancel[lang]}</button>
            <button onClick={() => deleteId && handleDelete(deleteId)} className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-semibold text-sm">{c.delete[lang]}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
