"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SharePage() {
  const [origin, setOrigin] = useState("https://your-domain");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const iframe = `<iframe src="${origin}/embed" title="CELT Advisor" style="width:100%;max-width:420px;height:680px;border:0;border-radius:24px"></iframe>`;
  const script = `<script src="${origin}/widget.js" async></script>`;

  async function copy(label: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(label);
  }

  return (
    <main className="mx-auto min-h-[100dvh] max-w-3xl px-5 py-10 text-navy">
      <Link href="/" className="text-sm font-semibold text-teal">← Back to the advisor</Link>
      <h1 className="mt-4 text-4xl font-semibold">Share CELT Advisor</h1>
      <p className="mt-3 leading-7 text-ink/80">
        Use the page link in an Instagram bio, a WhatsApp message, or a button on ccc-edu.org. The same chat can sit inside another site.
      </p>
      <section className="mt-8 rounded-3xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Standalone link</h2>
        <code className="mt-3 block overflow-x-auto rounded-xl bg-paper p-3 text-sm">{origin}/</code>
        <button className="mt-3 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white" onClick={() => copy("link", `${origin}/`)} type="button">
          {copied === "link" ? "Copied" : "Copy link"}
        </button>
      </section>
      <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Iframe</h2>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-paper p-3 text-xs leading-5">{iframe}</pre>
        <button className="mt-3 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white" onClick={() => copy("iframe", iframe)} type="button">
          {copied === "iframe" ? "Copied" : "Copy iframe"}
        </button>
      </section>
      <section className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Button widget</h2>
        <p className="mt-2 text-sm leading-6">Paste this before the closing body tag. It adds a chat button that opens the advisor.</p>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-paper p-3 text-xs">{script}</pre>
        <button className="mt-3 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white" onClick={() => copy("script", script)} type="button">
          {copied === "script" ? "Copied" : "Copy script"}
        </button>
      </section>
    </main>
  );
}
