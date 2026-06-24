"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { useToastStore, type ToastType } from "@/lib/store/toastStore";
import { cn } from "@/lib/utils";

const CONFIG: Record<ToastType, {
  icon: React.ElementType;
  bar: string;
  bg: string;
  iconColor: string;
  text: string;
}> = {
  success: { icon: CheckCircle, bar: "bg-green-500", bg: "border-green-500/20 bg-green-500/5", iconColor: "text-green-400", text: "text-green-100" },
  error:   { icon: XCircle,     bar: "bg-red-500",   bg: "border-red-500/20 bg-red-500/5",   iconColor: "text-red-400",   text: "text-red-100" },
  warning: { icon: AlertTriangle, bar: "bg-yellow-500", bg: "border-yellow-500/20 bg-yellow-500/5", iconColor: "text-yellow-400", text: "text-yellow-100" },
  info:    { icon: Info,         bar: "bg-blue-500",  bg: "border-blue-500/20 bg-blue-500/5",  iconColor: "text-blue-400",  text: "text-blue-100" },
};

export default function ToastContainer() {
  const { toasts, remove } = useToastStore();

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none" style={{ maxWidth: 360 }}>
      <AnimatePresence mode="sync">
        {toasts.map((t) => {
          const c = CONFIG[t.type];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 48, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 48, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className={cn(
                "pointer-events-auto relative flex items-start gap-3 px-4 py-3 rounded-xl border shadow-2xl overflow-hidden",
                "backdrop-blur-sm bg-surface-900/90",
                c.bg
              )}
            >
              {/* Accent bar */}
              <div className={cn("absolute left-0 top-0 bottom-0 w-1 rounded-s-xl", c.bar)} />

              <c.icon className={cn("w-4 h-4 mt-0.5 shrink-0 ms-1", c.iconColor)} />
              <p className={cn("flex-1 text-sm leading-snug", c.text)}>{t.message}</p>
              <button
                onClick={() => remove(t.id)}
                className="text-surface-500 hover:text-white transition-colors shrink-0 mt-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
