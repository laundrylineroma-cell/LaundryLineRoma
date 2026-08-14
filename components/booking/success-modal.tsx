"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

interface SuccessModalProps {
  icon: React.ReactNode;
  title: string;
  message: string;
  onClose: () => void;
  buttonText?: string;
}

export function SuccessModal({
  icon,
  title,
  message,
  onClose,
  buttonText,
}: SuccessModalProps) {
  const { t } = useTranslation();

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-obsidian/70 backdrop-blur-sm"
      />
      <div className="fixed inset-0 z-[81] flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="pointer-events-auto glass-card rounded-3xl p-8 max-w-md text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.15,
              type: "spring",
              damping: 12,
              stiffness: 200,
            }}
            className="mx-auto w-20 h-20 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center mb-5"
          >
            {icon}
          </motion.div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
            {message}
          </p>
          <button onClick={onClose} className="btn-primary w-full">
            <CalendarCheck className="w-4 h-4" /> {buttonText || t("booking.done")}
          </button>
        </motion.div>
      </div>
    </>
  );
}
