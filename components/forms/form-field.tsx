"use client";

import { useId } from "react";
import { type FieldError } from "react-hook-form";

interface FormFieldProps {
  id?: string;
  label: string;
  error?: FieldError;
  children: React.ReactNode;
}

export function FormField({ id, label, error, children }: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={fieldId}
        className="text-xs font-medium text-slate-600 dark:text-slate-300"
      >
        {label}
      </label>
      <div className="space-y-1">
        {children}
        {error?.message ? (
          <p className="text-xs text-red-500">{error.message}</p>
        ) : null}
      </div>
    </div>
  );
}
