import { cn } from "@/lib/utils";
import { SelectHTMLAttributes, forwardRef } from "react";

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  error?: boolean;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full rounded-xl border bg-white px-3 py-2.5 text-base text-foreground",
          "transition-colors duration-300",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70",
          error ? "border-danger" : "border-border hover:border-zinc-400",
          className
        )}
        aria-invalid={error || undefined}
        {...props}
      >
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";
