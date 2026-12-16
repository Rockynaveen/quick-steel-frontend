"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { DetailContent, ServiceCategory } from "@/types";

interface AppUIContextValue {
  showDetail: (title: string, body: string) => void;
  isModalOpen: () => boolean;
  serviceTab: ServiceCategory;
  setServiceTab: (tab: ServiceCategory) => void;
}

const AppUIContext = createContext<AppUIContextValue | null>(null);

export function AppUIProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<DetailContent>({ title: "", body: "" });
  const [serviceTab, setServiceTab] = useState<ServiceCategory>("prime");

  const showDetail = useCallback((title: string, body: string) => {
    setDetail({ title, body });
    dialogRef.current?.showModal();
  }, []);

  const isModalOpen = useCallback(() => {
    return Boolean(dialogRef.current?.open);
  }, []);

  const value = useMemo(
    () => ({ showDetail, isModalOpen, serviceTab, setServiceTab }),
    [showDetail, isModalOpen, serviceTab]
  );

  return (
    <AppUIContext.Provider value={value}>
      <ScrollReveal />
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="detail-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <article>
          <button aria-label="Close details" onClick={() => dialogRef.current?.close()}>
            <X />
          </button>
          <h2 id="detail-title">{detail.title}</h2>
          <p>{detail.body}</p>
          <button className="btn" onClick={() => dialogRef.current?.close()}>
            Back to QuickSettle
          </button>
        </article>
      </dialog>
    </AppUIContext.Provider>
  );
}

export function useAppUI(): AppUIContextValue {
  const context = useContext(AppUIContext);
  if (!context) {
    throw new Error("useAppUI must be used within an AppUIProvider");
  }
  return context;
}
