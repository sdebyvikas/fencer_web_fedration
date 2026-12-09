import { Toaster } from "sonner";
import { useAppearanceStore } from "@/features/settings/store/appearance.store";

export function ToastProvider() {
  const { mode } = useAppearanceStore();

  return (
    <Toaster
      theme={mode === "system" ? "system" : mode === "dark" ? "dark" : "light"}
      position="top-right"
      richColors
      closeButton
    />
  );
}
