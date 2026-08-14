"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropdownOption {
  id: number;
  name: string;
  value: string;
}

interface AnimatedDropdownProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: DropdownOption[] | string[];
  onChange: (value: string) => void;
  required?: boolean;
  showLabel?: boolean;
}

export function AnimatedDropdown({
  id,
  label,
  placeholder,
  value,
  options,
  onChange,
  required,
  showLabel = true,
}: AnimatedDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const normalized: DropdownOption[] = (
    options as (DropdownOption | string)[]
  ).map((opt, i) =>
    typeof opt === "string" ? { id: i, name: opt, value: opt } : opt,
  );

  const selected = normalized.find((o) => o.value === value);

  return (
    <div ref={ref} className="flex flex-col gap-1.5 relative">
      {showLabel ? (
        <label
          htmlFor={id}
          className="text-xs font-medium text-slate-600 dark:text-slate-300"
        >
          {label}
        </label>
      ) : null}
      <button
        type="button"
        id={id}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "form-field flex items-center justify-between text-left cursor-pointer",
          !selected && "text-slate-400 dark:text-slate-500",
          open && "ring-2 ring-blue-500/50 border-blue-500",
        )}
      >
        <span className="truncate">
          {selected ? selected.name : placeholder}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 z-50 mt-1.5 max-h-56 overflow-y-auto thin-scrollbar rounded-xl glass-card p-1.5 shadow-xl"
          >
            {normalized.map((opt, i) => (
              <motion.button
                key={opt.id}
                type="button"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.02 }}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-left transition-colors",
                  opt.value === value
                    ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 font-medium"
                    : "text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-500/10",
                )}
              >
                <span className="truncate">{opt.name}</span>
                {opt.value === value && <Check className="w-4 h-4 shrink-0" />}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {required && (
        <input
          type="hidden"
          name={id}
          value={value}
          required={required && !value}
        />
      )}
    </div>
  );
}
