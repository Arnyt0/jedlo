import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "info" | "warning" | "danger" | "success";
  title?: string;
};

const styles = {
  info: "bg-muted border-border",
  warning: "bg-warning-bg border-warning/30",
  danger: "bg-danger-bg border-danger/30",
  success: "bg-success-bg border-success/30",
};

export function Alert({
  className,
  variant = "info",
  title,
  children,
  role = "status",
  ...props
}: AlertProps) {
  return (
    <div
      role={role}
      className={cn(
        "rounded-2xl border px-4 py-3",
        styles[variant],
        className
      )}
      {...props}
    >
      {title ? <p className="mb-1 text-sm font-semibold">{title}</p> : null}
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
