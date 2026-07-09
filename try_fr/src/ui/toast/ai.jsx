import * as Toast from "@radix-ui/react-toast";
import { createContext, useCallback, useContext, useState } from "react";

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, opts = {}) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [
      ...prev,
      { id, message, open: true, duration: opts.duration ?? 5000 },
    ]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastCtx.Provider value={{ addToast, removeToast }}>
      <Toast.Provider swipeDirection="right">
        {children}

        {toasts.map((t) => (
          <Toast.Root
            key={t.id}
            open={t.open}
            duration={t.duration}
            onOpenChange={(open) => {
              if (!open) removeToast(t.id);
            }}
          >
            <Toast.Description>{t.message}</Toast.Description>
            <Toast.Close />
          </Toast.Root>
        ))}

        <Toast.Viewport />
      </Toast.Provider>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used inside a ToastProvider");
  return ctx;
}