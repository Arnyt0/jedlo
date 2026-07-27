import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "info" | "warning" | "danger" | "success";
  title?: string;
};

const styles = {
  info: "bg-accent border-primary",
  warning: "bg-warning-bg border-warning",
  danger: "bg-danger-bg border-danger",
  success: "bg-success-bg border-success",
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
        "rounded-2xl border-[3px] border-ink p-4 shadow-[4px_4px_0_#12122a]",
        styles[variant],
        className
      )}
      {...props}
    >
      {title ? <p className="mb-1 font-extrabold">{title}</p> : null}
      <div className="text-sm leading-relaxed font-medium">{children}</div>
    </div>
  );
}
