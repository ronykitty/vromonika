import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-11 w-full rounded-xl border border-forest-200 bg-white px-4 text-[15px]",
          "placeholder:text-forest-900/35",
          "focus:border-forest-400 focus:outline-none",
          "disabled:opacity-50 disabled:bg-sand-100",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
