"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Dashboard Error]", error);
  }, [error]);

  return (
    <div className="flex items-center justify-center h-full min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-5 max-w-sm p-8 rounded-2xl border border-red-500/20 bg-red-500/5"
      >
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7 text-red-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-1.5">Modul yuklanmadi</h2>
          <p className="text-surface-400 text-sm">
            Ushbu bo'limda xatolik yuz berdi. Sahifani yangilang.
          </p>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all mx-auto hover:scale-105"
        >
          <RefreshCw className="w-4 h-4" />
          Qayta urinish
        </button>
      </motion.div>
    </div>
  );
}
