"use client";

import { AdvisorChat } from "@/components/AdvisorChat";
import { CeltLogo } from "@/components/CeltLogo";
import { useAdvisor } from "@/components/AdvisorProvider";

export function AdvisorWidget() {
  const { open, openAdvisor, closeAdvisor } = useAdvisor();

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-end sm:items-end sm:p-4 sm:pe-6 sm:pb-28">
          <button
            type="button"
            className="absolute inset-0 bg-navy/50 backdrop-blur-[2px] sm:bg-navy/25"
            aria-label="Close advisor"
            onClick={closeAdvisor}
          />
          <div
            role="dialog"
            aria-label="CELT Advisor"
            className="relative z-10 flex h-[min(100dvh,100%)] w-full overflow-hidden shadow-[0_24px_80px_rgba(7,11,36,0.45)] sm:h-[min(680px,calc(100dvh-7rem))] sm:w-[400px] sm:rounded-[28px]"
          >
            <AdvisorChat variant="widget" onClose={closeAdvisor} />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={open ? closeAdvisor : openAdvisor}
        className="group fixed end-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-navy py-2 ps-2 pe-4 text-white shadow-[0_16px_40px_rgba(7,11,36,0.45)] ring-2 ring-gold transition hover:-translate-y-0.5 hover:bg-navy-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:end-6 sm:bottom-6"
        aria-expanded={open}
        aria-controls="celt-advisor"
        aria-label={open ? "Close CELT Advisor" : "Talk to our Advisor"}
      >
        <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white">
          <CeltLogo size={48} className="h-12 w-12" alt="" />
        </span>
        <span className="pe-1 text-sm font-semibold tracking-tight">
          {open ? "Close" : "Talk to our Advisor"}
        </span>
      </button>
    </>
  );
}
