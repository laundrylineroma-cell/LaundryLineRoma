"use client";

import { forwardRef } from "react";

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput({ error, className, ...props }, ref) {
    return (
      <div className="flex flex-col gap-1.5">
        <input
          ref={ref}
          autoComplete="off"
          className={[
            "form-field",
            error ? "border-red-400 focus:border-red-500" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {error ? <p className="text-xs text-red-500">{error}</p> : null}
      </div>
    );
  },
);
