"use client";

import { useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import type { Instance } from "flatpickr/dist/types/instance";
import { Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlatpickrFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  mode: "date" | "time";
  required?: boolean;
  showLabel?: boolean;
}

export function FlatpickrField({
  id,
  label,
  placeholder,
  value,
  onChange,
  mode,
  required,
  showLabel = true,
}: FlatpickrFieldProps) {
  const ref = useRef<HTMLInputElement>(null);
  const instanceRef = useRef<Instance | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const config =
      mode === "date"
        ? {
            dateFormat: "Y-m-d",
            minDate: "today",
            allowInput: true,
            disableMobile: true,
            monthSelectorType: "static" as const,
          }
        : {
            enableTime: true,
            noCalendar: true,
            dateFormat: "H:i",
            time_24hr: true,
            allowInput: true,
            disableMobile: true,
          };

    instanceRef.current = flatpickr(ref.current, {
      ...config,
      onChange: (selectedDates: Date[], dateStr: string) => {
        onChange(dateStr);
      },
    });

    return () => {
      instanceRef.current?.destroy();
    };
  }, [mode, onChange]);

  useEffect(() => {
    if (instanceRef.current && value !== instanceRef.current.input.value) {
      instanceRef.current.setDate(value, false);
    }
  }, [value]);

  const Icon = mode === "date" ? Calendar : Clock;

  return (
    <div className="flex flex-col gap-1.5">
      {showLabel ? (
        <label
          htmlFor={id}
          className="text-xs font-medium text-slate-600 dark:text-slate-300"
        >
          {label}
        </label>
      ) : null}
      <div className="relative">
        <input
          ref={ref}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          readOnly
          className={cn(
            "form-field pr-10 cursor-pointer",
            !value && "text-slate-400 dark:text-slate-500",
          )}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon className="w-4 h-4 text-slate-400 dark:text-slate-500" />
        </div>
      </div>
    </div>
  );
}
