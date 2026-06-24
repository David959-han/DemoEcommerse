"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, Search, Filter, Edit2, Trash2, Package, AlertTriangle, Tag, Scan } from "lucide-react";
import Image from "next/image";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import { TableSkeleton, StatCardSkeleton } from "@/components/ui/Skeleton";
import { toast } from "@/lib/store/toastStore";
import { cn, getProductImage } from "@/lib/utils";
import { D, type DashLang, translateCat } from "@/i18n/dashboard";
import productsData from "@/data/products.json";

type Product = (typeof productsData.products)[0];
type Status = "active" | "low_stock" | "out_of_stock";

const EMPTY_PRODUCT = {
  id: "", name: "", category: "Kiyim", price: 0, cost: 0,
  stock: 0, min_stock: 5, status: "active" as Status, barcode: "", photo: "",
};

export default function ProductsPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const STATUS_CONFIG = {
    active:      { label: D.common.active[lang],    variant: "success" as const },
    low_stock:   { label: D.common.low_stock[lang], variant: "warning" as const },
    out_of_stock:{ label: D.common.out_stock[lang], variant: "danger"  as const },
  };

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>(productsData.products as Product[]);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

  const filtered = useMemo(() => products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.barcode.includes(search);
    const matchCat = catFilter === "all" || p.category === catFilter;
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  }), [products, search, catFilter, statusFilter]);

  const stats = useMemo(() => ({
    total:  products.length,
    active: products.filter(p => p.status === "active").length,
    low:    products.filter(p => p.status === "low_stock").length,
    out:    products.filter(p => p.status === "out_of_stock").length,
  }), [products]);

  const openAdd = () => { setEditProduct(null); setForm(EMPTY_PRODUCT); setModalOpen(true); };
  const openEdit = (p: Product) => { setEditProduct(p); setForm({ ...p, status: p.status as Status }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.name || !form.price) { toast.error(lang === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : lang === "en" ? "Please fill all required fields" : "Iltimos, barcha majburiy maydonlarni to'ldiring"); return; }
    if (editProduct) {
      setProducts(prev => prev.map(p => p.id === editProduct.id ? { ...form } : p));
      toast.success(`"${form.name}" ${lang === "ar" ? "تم التحديث" : lang === "en" ? "updated" : "tahrirlandi"}`);
    } else {
      setProducts(prev => [...prev, { ...form, id: `P${Date.now()}` }]);
      toast.success(`"${form.name}" ${lang === "ar" ? "تمت الإضافة" : lang === "en" ? "added" : "qo'shildi"}`);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    const prod = products.find(p => p.id === id);
    setProducts(prev => prev.filter(p => p.id !== id));
    setDeleteId(null);
    toast.success(`"${prod?.name}" ${lang === "ar" ? "تم الحذف" : lang === "en" ? "deleted" : "o'chirildi"}`);
  };

  const p = D.products;
  const c = D.common;

  if (loading) return (
    <div className="space-y-5 max-w-7xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5"><div className="h-6 w-28 rounded-lg bg-surface-800/60 animate-pulse" /><div className="h-3 w-40 rounded bg-surface-800/40 animate-pulse" /></div>
        <div className="h-9 w-36 rounded-xl bg-surface-800/60 animate-pulse" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{[0,1,2,3].map(i => <StatCardSkeleton key={i} />)}</div>
      <TableSkeleton rows={8} cols={6} />
    </div>
  );

  return (
    <div className="space-y-5 max-w-7xl">
      <PageHeader
        title={p.title[lang]}
        subtitle={`${products.length} ${p.subtitle[lang]}`}
        action={
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]">
            <Plus className="w-4 h-4" />
            {p.newBtn[lang]}
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: c.total[lang],        value: stats.total,  icon: Package,       color: "#f59e0b" },
          { label: c.active[lang],       value: stats.active, icon: Tag,           color: "#22c55e" },
          { label: c.low_stock[lang],    value: stats.low,    icon: AlertTriangle, color: "#f97316" },
          { label: c.out_stock[lang],    value: stats.out,    icon: Scan,          color: "#ef4444" },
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

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-surface-900/80 flex-1 min-w-50">
          <Search className="w-4 h-4 text-surface-500 shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={p.searchPh[lang]}
            className="bg-transparent text-sm text-white placeholder-surface-600 outline-none flex-1" />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-surface-500" />
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
            className="bg-surface-800 border border-white/8 text-surface-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-brand-500/40">
            <option value="all">{c.all[lang]}</option>
            {productsData.categories.map(cat => <option key={cat} value={cat}>{translateCat(cat, lang)}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="bg-surface-800 border border-white/8 text-surface-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-brand-500/40">
            <option value="all">{c.all[lang]}</option>
            <option value="active">{c.active[lang]}</option>
            <option value="low_stock">{c.low_stock[lang]}</option>
            <option value="out_of_stock">{c.out_stock[lang]}</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/8 bg-surface-900/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {[p.product[lang], p.category[lang], p.price[lang], p.cost[lang], p.stock[lang], c.status[lang], ""].map((h, i) => (
                  <th key={i} className="px-4 py-3 text-start text-[11px] font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="py-12 text-center text-surface-600 text-sm">{c.notFound[lang]}</td></tr>
              ) : filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-surface-800/40 transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/8">
                        <Image src={getProductImage(prod, 64)} alt={prod.category} width={32} height={32} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium">{prod.name}</div>
                        <div className="text-surface-600 text-xs font-mono">{prod.barcode}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="text-surface-400 text-sm">{translateCat(prod.category, lang)}</span></td>
                  <td className="px-4 py-3"><span className="text-white text-sm font-mono">{prod.price.toLocaleString()} so&apos;m</span></td>
                  <td className="px-4 py-3"><span className="text-surface-400 text-sm font-mono">{prod.cost.toLocaleString()}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className={cn("text-sm font-mono font-medium",
                        prod.stock === 0 ? "text-red-400" : prod.stock <= prod.min_stock ? "text-yellow-400" : "text-white")}>
                        {prod.stock}
                      </span>
                      <span className="text-surface-600 text-xs">/ {prod.min_stock}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_CONFIG[prod.status as Status].variant}>{STATUS_CONFIG[prod.status as Status].label}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(prod)} className="w-7 h-7 rounded-lg flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-700 transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteId(prod.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-surface-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-white/5">
          <span className="text-surface-500 text-xs">{filtered.length} {c.showing[lang]}</span>
        </div>
      </motion.div>

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editProduct ? p.editTitle[lang] : p.addTitle[lang]}>
        <div className="space-y-4">
          {[
            { label: p.fName[lang],     key: "name",      type: "text"   },
            { label: p.fPrice[lang],    key: "price",     type: "number" },
            { label: p.fCost[lang],     key: "cost",      type: "number" },
            { label: p.fStock[lang],    key: "stock",     type: "number" },
            { label: p.fMinStock[lang], key: "min_stock", type: "number" },
            { label: "Barcode",         key: "barcode",   type: "text"   },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-surface-400 text-xs font-medium mb-1.5">{f.label}</label>
              <input type={f.type} value={(form as Record<string, unknown>)[f.key] as string | number}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: f.type === "number" ? +e.target.value : e.target.value }))}
                className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50 transition-colors" />
            </div>
          ))}
          <div>
            <label className="block text-surface-400 text-xs font-medium mb-1.5">{p.fCategory[lang]}</label>
            <select value={form.category} onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
              className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50">
              {productsData.categories.map(cat => <option key={cat} value={cat}>{translateCat(cat, lang)}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-surface-400 hover:text-white text-sm transition-colors">{c.cancel[lang]}</button>
            <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm transition-all hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]">
              {editProduct ? c.save[lang] : c.add[lang]}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete confirm modal */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title={c.confirmDel[lang]} size="sm">
        <div className="space-y-4">
          <p className="text-surface-400 text-sm">{p.delWarning[lang]}</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-surface-400 hover:text-white text-sm transition-colors">{c.cancel[lang]}</button>
            <button onClick={() => deleteId && handleDelete(deleteId)} className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-semibold text-sm transition-colors">{c.delete[lang]}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
