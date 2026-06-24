"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Minus, Trash2, ShoppingCart, CreditCard, Banknote, Receipt, CheckCircle, X } from "lucide-react";
import Image from "next/image";
import { cn, getProductImage } from "@/lib/utils";
import { D, type DashLang } from "@/i18n/dashboard";
import productsData from "@/data/products.json";

type Product = (typeof productsData.products)[0];
interface CartItem { product: Product; qty: number }

export default function PosPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;
  const pos = D.pos;

  const ALL_LABEL = lang === "en" ? "All" : lang === "ar" ? "الكل" : "Barchasi";
  const CATEGORIES = [ALL_LABEL, ...productsData.categories];

  const [search, setSearch] = useState("");
  const [cat, setCat] = useState(ALL_LABEL);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [payModal, setPayModal] = useState(false);
  const [payMethod, setPayMethod] = useState<"cash" | "card">("cash");
  const [cashInput, setCashInput] = useState("");
  const [successModal, setSuccessModal] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [receiptNo] = useState(() => Math.floor(100000 + Math.random() * 900000));

  const products = productsData.products as Product[];

  const filtered = useMemo(() => products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = cat === ALL_LABEL || p.category === cat;
    return matchSearch && matchCat && p.stock > 0;
  }), [search, cat, products, ALL_LABEL]);

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const discountAmt = Math.round(subtotal * (discount / 100));
  const total = subtotal - discountAmt;
  const cashReceived = Number(cashInput.replace(/\s/g, "")) || 0;
  const change = cashReceived - total;

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === p.id);
      if (existing) return prev.map(i => i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product: p, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.flatMap(i => {
      if (i.product.id !== id) return [i];
      const newQty = i.qty + delta;
      return newQty <= 0 ? [] : [{ ...i, qty: newQty }];
    }));
  };

  const removeItem = (id: string) => setCart(prev => prev.filter(i => i.product.id !== id));

  const handlePay = () => {
    if (cart.length === 0) return;
    if (payMethod === "cash" && cashReceived < total) return;
    setPayModal(false);
    setSuccessModal(true);
    setTimeout(() => {
      setSuccessModal(false);
      setCart([]);
      setDiscount(0);
      setCashInput("");
    }, 2800);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-8rem)] max-w-7xl">
      {/* Left — Products */}
      <div className="flex-1 flex flex-col gap-3 min-w-0 min-h-0">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/8 bg-surface-900/80 flex-1">
            <Search className="w-4 h-4 text-surface-500 shrink-0" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={pos.searchPh[lang]}
              className="bg-transparent text-sm text-white placeholder-surface-600 outline-none flex-1" />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={cn("px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all shrink-0",
                cat === c ? "bg-brand-500 text-black shadow-sm" : "bg-surface-800/80 border border-white/8 text-surface-400 hover:text-white")}>
              {c}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {filtered.length === 0 ? (
              <div className="col-span-4 py-12 text-center text-surface-600 text-sm">{D.common.notFound[lang]}</div>
            ) : filtered.map((p) => {
              const inCart = cart.find(i => i.product.id === p.id);
              return (
                <motion.button key={p.id} whileTap={{ scale: 0.96 }} onClick={() => addToCart(p)}
                  className={cn("relative flex flex-col items-start p-3 rounded-xl border text-start transition-all hover:border-brand-500/40 hover:bg-surface-800/60",
                    inCart ? "bg-brand-500/10 border-brand-500/40" : "bg-surface-900/80 border-white/8")}>
                  {inCart && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-brand-500 text-black text-[10px] font-bold flex items-center justify-center">{inCart.qty}</div>
                  )}
                  <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/8 mb-2 shrink-0">
                    <Image src={getProductImage(p, 72)} alt={p.category} width={36} height={36} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-white text-xs font-medium leading-tight mb-1 line-clamp-2">{p.name}</div>
                  <div className="text-brand-400 text-xs font-bold mt-auto">{p.price.toLocaleString()}</div>
                  <div className="text-surface-600 text-[10px]">{lang === "ar" ? "متبقٍ:" : lang === "en" ? "stock:" : "qoldiq:"} {p.stock}</div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile cart FAB */}
      <button onClick={() => setCartOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-brand-500 hover:bg-brand-400 text-black flex items-center justify-center shadow-[0_0_24px_rgba(245,158,11,0.5)] transition-all hover:scale-110">
        <ShoppingCart className="w-6 h-6" />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">{cart.length}</span>
        )}
      </button>

      {/* Mobile cart drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)} className="lg:hidden fixed inset-0 bg-black/60 z-50" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-surface-900 border-t border-white/10 rounded-t-2xl p-4 max-h-[80vh] flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 text-brand-400" />
                  <span className="text-white font-semibold text-sm">{pos.cart[lang]} ({cart.length})</span>
                </div>
                <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-800"><X className="w-4 h-4" /></button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-1.5 mb-3">
                {cart.length === 0 ? <div className="py-8 text-center text-surface-600 text-sm">{pos.cartEmpty[lang]}</div> :
                  cart.map(item => (
                    <div key={item.product.id} className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-800 border border-white/8">
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-xs font-medium truncate">{item.product.name}</div>
                        <div className="text-brand-400 text-xs font-mono">{(item.product.price * item.qty).toLocaleString()} so&apos;m</div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button onClick={() => updateQty(item.product.id, -1)} className="w-6 h-6 rounded bg-surface-700 flex items-center justify-center text-white"><Minus className="w-3 h-3" /></button>
                        <span className="text-white text-xs font-bold w-5 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.product.id, 1)} className="w-6 h-6 rounded bg-surface-700 flex items-center justify-center text-white"><Plus className="w-3 h-3" /></button>
                        <button onClick={() => removeItem(item.product.id)} className="w-6 h-6 rounded text-surface-500 hover:text-red-400 flex items-center justify-center"><Trash2 className="w-3 h-3" /></button>
                      </div>
                    </div>
                  ))
                }
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/8 mb-3">
                <span className="text-white font-bold">{pos.total[lang]}</span>
                <span className="text-brand-400 font-bold text-lg font-mono">{total.toLocaleString()} so&apos;m</span>
              </div>
              <button onClick={() => { setCartOpen(false); cart.length > 0 && setPayModal(true); }} disabled={cart.length === 0}
                className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-black font-bold text-sm disabled:opacity-50">
                {pos.pay[lang]}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Right — Cart (desktop only) */}
      <div className="hidden lg:flex w-72 shrink-0 flex-col gap-3">
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/8 bg-surface-900/80">
          <ShoppingCart className="w-4 h-4 text-brand-400" />
          <span className="text-white font-semibold text-sm">{pos.cart[lang]}</span>
          {cart.length > 0 && (
            <span className="ml-auto text-[10px] bg-brand-500 text-black font-bold px-1.5 py-0.5 rounded-full">{cart.length}</span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5">
          <AnimatePresence>
            {cart.length === 0 ? (
              <div className="py-10 text-center text-surface-600 text-xs">{pos.cartEmpty[lang]}</div>
            ) : cart.map((item) => (
              <motion.div key={item.product.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}
                className="flex items-start gap-2 p-2.5 rounded-xl bg-surface-900/80 border border-white/8">
                <div className="flex-1 min-w-0">
                  <div className="text-white text-xs font-medium truncate">{item.product.name}</div>
                  <div className="text-brand-400 text-xs font-mono mt-0.5">{(item.product.price * item.qty).toLocaleString()} so&apos;m</div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => updateQty(item.product.id, -1)} className="w-5 h-5 rounded flex items-center justify-center bg-surface-700 hover:bg-surface-600 text-white transition-colors"><Minus className="w-2.5 h-2.5" /></button>
                  <span className="text-white text-xs font-bold w-5 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.product.id, 1)} className="w-5 h-5 rounded flex items-center justify-center bg-surface-700 hover:bg-surface-600 text-white transition-colors"><Plus className="w-2.5 h-2.5" /></button>
                  <button onClick={() => removeItem(item.product.id)} className="w-5 h-5 rounded flex items-center justify-center text-surface-500 hover:text-red-400 transition-colors ml-0.5"><Trash2 className="w-2.5 h-2.5" /></button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="space-y-2 pt-2 border-t border-white/8">
          <div className="flex items-center gap-2">
            <span className="text-surface-500 text-xs flex-1">{pos.discount[lang]}</span>
            <input type="number" min={0} max={100} value={discount || ""} onChange={e => setDiscount(Math.min(100, Math.max(0, +e.target.value)))}
              placeholder="0"
              className="w-16 bg-surface-800 border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none text-right focus:border-brand-500/50" />
          </div>
          <div className="flex justify-between">
            <span className="text-surface-500 text-xs">{pos.subtotal[lang]}</span>
            <span className="text-surface-400 text-xs font-mono">{subtotal.toLocaleString()}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between">
              <span className="text-surface-500 text-xs">{pos.discount[lang]}</span>
              <span className="text-red-400 text-xs font-mono">-{discountAmt.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between items-center pt-1 border-t border-white/8">
            <span className="text-white font-semibold text-sm">{pos.total[lang]}</span>
            <span className="text-brand-400 font-bold text-base font-mono">{total.toLocaleString()} so&apos;m</span>
          </div>
          <button onClick={() => cart.length > 0 && setPayModal(true)} disabled={cart.length === 0}
            className={cn("w-full py-3 rounded-xl font-bold text-sm transition-all",
              cart.length > 0 ? "bg-brand-500 hover:bg-brand-400 text-black hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:scale-[1.02]" : "bg-surface-800 text-surface-600 cursor-not-allowed")}>
            {pos.pay[lang]}
          </button>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {payModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setPayModal(false)} className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 16 }}
                className="bg-surface-900 border border-white/10 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
                  <div className="flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-brand-400" />
                    <h2 className="text-white font-semibold">{pos.receipt[lang]}{receiptNo}</h2>
                  </div>
                  <button onClick={() => setPayModal(false)} className="w-7 h-7 rounded-lg flex items-center justify-center text-surface-400 hover:text-white hover:bg-surface-800 transition-colors"><X className="w-4 h-4" /></button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="p-3 rounded-xl bg-surface-800 space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-surface-500">{lang === "ar" ? "المنتجات" : lang === "en" ? "Items" : "Mahsulotlar"}</span>
                      <span className="text-surface-300">{cart.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-surface-500">{pos.subtotal[lang]}</span>
                      <span className="text-surface-300 font-mono">{subtotal.toLocaleString()}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-surface-500">{pos.discount[lang]} {discount}%</span>
                        <span className="text-red-400 font-mono">-{discountAmt.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-2 border-t border-white/8">
                      <span className="text-white font-bold">{pos.total[lang]}</span>
                      <span className="text-brand-400 font-bold text-lg font-mono">{total.toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-surface-500 text-xs mb-2">{lang === "ar" ? "طريقة الدفع" : lang === "en" ? "Payment method" : "To'lov usuli"}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { key: "cash", label: pos.cash[lang], icon: Banknote },
                        { key: "card", label: pos.card[lang], icon: CreditCard },
                      ] as const).map(m => (
                        <button key={m.key} onClick={() => setPayMethod(m.key)}
                          className={cn("flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all",
                            payMethod === m.key ? "bg-brand-500/10 border-brand-500/40 text-brand-400" : "bg-surface-800 border-white/8 text-surface-400 hover:text-white")}>
                          <m.icon className="w-4 h-4" />{m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {payMethod === "cash" && (
                    <div>
                      <label className="block text-surface-500 text-xs mb-1.5">{pos.cashReceived[lang]}</label>
                      <input type="number" value={cashInput} onChange={e => setCashInput(e.target.value)} placeholder={total.toString()}
                        className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm font-mono outline-none focus:border-brand-500/50" />
                      {cashReceived >= total && cashReceived > 0 && (
                        <div className="flex justify-between mt-2 p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                          <span className="text-green-400 text-xs">{pos.change[lang]}</span>
                          <span className="text-green-400 text-xs font-bold font-mono">{change.toLocaleString()} so&apos;m</span>
                        </div>
                      )}
                    </div>
                  )}

                  <button onClick={handlePay} disabled={payMethod === "cash" && cashReceived < total}
                    className={cn("w-full py-3 rounded-xl font-bold text-sm transition-all",
                      (payMethod === "card" || cashReceived >= total) ? "bg-brand-500 hover:bg-brand-400 text-black hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]" : "bg-surface-800 text-surface-600 cursor-not-allowed")}>
                    {pos.confirmPay[lang]}
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Success overlay */}
      <AnimatePresence>
        {successModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm" />
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-surface-900 border border-green-500/30 shadow-2xl">
                <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: 1, duration: 0.5 }}
                  className="w-20 h-20 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </motion.div>
                <div className="text-center">
                  <div className="text-white font-bold text-xl">{pos.paySuccess[lang]}</div>
                  <div className="text-surface-500 text-sm mt-1">{pos.receipt[lang]}{receiptNo}</div>
                  <div className="text-brand-400 font-bold text-lg font-mono mt-2">{total.toLocaleString()} so&apos;m</div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
