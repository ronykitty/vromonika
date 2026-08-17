import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-xl border border-forest-200 bg-white px-4 py-3 text-[15px]",
          "placeholder:text-forest-900/35",
          "focus:border-forest-400 focus:outline-none",
          "disabled:opacity-50 disabled:bg-sand-100",
          "resize-none",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
