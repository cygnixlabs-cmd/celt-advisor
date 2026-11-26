"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type AdvisorContextValue = {
  open: boolean;
  openAdvisor: () => void;
  closeAdvisor: () => void;
  toggleAdvisor: () => void;
};

const AdvisorContext = createContext<AdvisorContextValue | null>(null);

export function AdvisorProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openAdvisor = useCallback(() => {
    setOpen(true);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (url.hash !== "#advisor") {
        url.hash = "advisor";
        history.replaceState(null, "", url);
      }
    }
  }, []);

  const closeAdvisor = useCallback(() => {
    setOpen(false);
    if (typeof window !== "undefined" && window.location.hash === "#advisor") {
      const url = new URL(window.location.href);
      url.hash = "";
      history.replaceState(null, "", url);
    }
  }, []);

  const toggleAdvisor = useCallback(() => {
    setOpen((value) => !value);
  }, []);

  useEffect(() => {
    if (window.location.hash === "#advisor") setOpen(true);
    const onHash = () => {
      if (window.location.hash === "#advisor") setOpen(true);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const value = useMemo(
    () => ({ open, openAdvisor, closeAdvisor, toggleAdvisor }),
    [open, openAdvisor, closeAdvisor, toggleAdvisor],
  );

  return <AdvisorContext.Provider value={value}>{children}</AdvisorContext.Provider>;
}

export function useAdvisor() {
  const ctx = useContext(AdvisorContext);
  if (!ctx) throw new Error("useAdvisor must be used within AdvisorProvider");
  return ctx;
}
