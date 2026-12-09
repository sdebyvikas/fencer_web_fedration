import * as React from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Trash2,
  AlertTriangle,
  Info,
  HelpCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ConfirmVariant = "destructive" | "warning" | "info" | "default";

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title?: React.ReactNode;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description = "This action cannot be undone. Please confirm to proceed.",
  confirmText,
  cancelText = "Cancel",
  variant = "destructive",
  isLoading = false,
  icon,
}: ConfirmDialogProps) {
  const [internalLoading, setInternalLoading] = React.useState(false);

  const effectiveLoading = isLoading || internalLoading;

  const handleConfirm = async () => {
    try {
      const result = onConfirm();
      if (result instanceof Promise) {
        setInternalLoading(true);
        await result;
      }
    } finally {
      setInternalLoading(false);
      onClose();
    }
  };

  // Variant Configuration
  const variantConfig = {
    destructive: {
      defaultConfirmText: "Delete",
      badgeClass:
        "bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/50",
      defaultIcon: <Trash2 className="h-5 w-5" />,
      confirmButtonClass:
        "bg-red-600 hover:bg-red-700 text-white shadow-xs focus-visible:ring-red-500",
    },
    warning: {
      defaultConfirmText: "Proceed",
      badgeClass:
        "bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
      defaultIcon: <AlertTriangle className="h-5 w-5" />,
      confirmButtonClass:
        "bg-amber-600 hover:bg-amber-700 text-white shadow-xs focus-visible:ring-amber-500",
    },
    info: {
      defaultConfirmText: "Continue",
      badgeClass:
        "bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-900/50",
      defaultIcon: <Info className="h-5 w-5" />,
      confirmButtonClass:
        "bg-sky-600 hover:bg-sky-700 text-white shadow-xs focus-visible:ring-sky-500",
    },
    default: {
      defaultConfirmText: "Confirm",
      badgeClass:
        "bg-primary/10 text-primary border-primary/20",
      defaultIcon: <HelpCircle className="h-5 w-5" />,
      confirmButtonClass:
        "bg-primary hover:bg-primary/90 text-primary-foreground shadow-xs",
    },
  }[variant];

  const renderedIcon = icon || variantConfig.defaultIcon;
  const finalConfirmText = confirmText || variantConfig.defaultConfirmText;

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="max-w-[420px]">
        <div className="flex items-start gap-4">
          {/* Variant Icon Badge */}
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-xs transition-transform duration-200",
              variantConfig.badgeClass
            )}
          >
            {renderedIcon}
          </div>

          {/* Dialog Header & Content */}
          <div className="flex-1 space-y-1.5 pt-0.5">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-base font-bold text-foreground font-heading">
                {title}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                {description}
              </AlertDialogDescription>
            </AlertDialogHeader>
          </div>
        </div>

        {/* Footer Actions */}
        <AlertDialogFooter className="mt-2 flex-row justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={effectiveLoading}
            className="rounded-xl px-4 font-semibold text-xs sm:text-sm h-9 cursor-pointer"
          >
            {cancelText}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleConfirm}
            disabled={effectiveLoading}
            className={cn(
              "rounded-xl px-4 font-semibold text-xs sm:text-sm h-9 gap-1.5 cursor-pointer",
              variantConfig.confirmButtonClass
            )}
          >
            {effectiveLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              finalConfirmText
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
