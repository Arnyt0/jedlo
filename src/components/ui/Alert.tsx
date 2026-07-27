import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "info" | "warning" | "danger" | "success";
  title?: string;
};

const styles = {
  info: "bg-accent border-primary text-foreground",
  warning: "bg-warning-bg border-warning text-foreground",
  danger: "bg-danger-bg border-danger text-foreground",
  success: "bg-success-bg border-success text-foreground",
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
        "rounded-lg border-l-4 p-4",
        styles[variant],
        className
      )}
      {...props}
    >
      {title ? (
        <p className="mb-1 font-semibold">{title}</p>
      ) : null}
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}
