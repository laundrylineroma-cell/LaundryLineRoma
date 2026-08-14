"use client";

import { forwardRef } from "react";

interface TextareaInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const TextareaInput = forwardRef<
  HTMLTextAreaElement,
  TextareaInputProps
>(function TextareaInput({ error, className, ...props }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      <textarea
        ref={ref}
        autoComplete="off"
        className={[
          "form-field resize-none",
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
});
