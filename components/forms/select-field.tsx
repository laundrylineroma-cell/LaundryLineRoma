"use client";

import { AnimatedDropdown } from "@/components/common/animated-dropdown";
import type { Company, Hotel } from "@/types";

interface SelectFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  options: string[] | Company[] | Hotel[];
  onChange: (value: string) => void;
  error?: string;
  showLabel?: boolean;
}

export function SelectField({
  id,
  label,
  placeholder,
  value,
  options,
  onChange,
  error,
  showLabel = true,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <AnimatedDropdown
        id={id}
        label={label}
        placeholder={placeholder}
        value={value}
        options={options}
        onChange={onChange}
        showLabel={showLabel}
      />
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
}
