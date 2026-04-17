import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-[#0F172A]">{label}</label>
        )}
        <input
          type={type}
          className={cn(
            "w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-sm",
            "placeholder:text-[#94A3B8]",
            "focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent",
            "transition-all duration-200",
            error && "border-red-400 focus:ring-red-400",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
