import { type ReactNode, useEffect } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store";
import { setupInterceptors } from "@/lib/api/core/interceptor";
import { QueryProvider } from "./query-provider";
import { AppearanceProvider } from "@/features/settings/providers/appearance-provider";
import { ToastProvider } from "./toast-provider";

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  useEffect(() => {
    setupInterceptors();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryProvider>
          <AppearanceProvider>
            {children}
            <ToastProvider />
          </AppearanceProvider>
        </QueryProvider>
      </PersistGate>
    </Provider>
  );
}
