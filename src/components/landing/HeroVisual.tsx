"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { CeltLogo } from "@/components/CeltLogo";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <LogoFallback />,
});

function LogoFallback() {
  return (
    <div className="hero-logo-fallback flex h-full min-h-[320px] items-center justify-center">
      <div className="hero-logo-glow relative">
        <CeltLogo size={320} className="h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80" priority />
      </div>
    </div>
  );
}

function allow3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.matchMedia("(max-width: 767px)").matches) return false;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
  return Boolean(gl);
}

export function HeroVisual() {
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");

  useEffect(() => {
    setMode(allow3D() ? "3d" : "fallback");
  }, []);

  if (mode === "3d") {
    return (
      <div className="relative h-[340px] w-full sm:h-[420px] lg:h-[520px]">
        <HeroScene />
      </div>
    );
  }

  return <LogoFallback />;
}
