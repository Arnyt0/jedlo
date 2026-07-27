"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
} from "react";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Dialog({
  open,
  onClose,
  title,
  children,
  className,
}: DialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      previouslyFocused.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      previouslyFocused.current?.focus();
    }
  }, [open]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (event: Event) => {
      event.preventDefault();
      handleClose();
    };

    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [handleClose]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={cn(
        "fixed inset-0 m-auto w-[min(100%-2rem,32rem)] rounded-xl border border-border bg-white p-0 shadow-xl",
        "backdrop:bg-slate-900/50",
        className
      )}
      onClick={(event) => {
        if (event.target === dialogRef.current) handleClose();
      }}
    >
      <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
        <h2 id={titleId} className="text-lg font-bold text-foreground">
          {title}
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClose}
          aria-label="Close dialog"
        >
          Close
        </Button>
      </div>
      <div className="px-5 py-4">{children}</div>
    </dialog>
  );
}
