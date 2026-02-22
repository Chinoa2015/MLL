"use client";

import { useState } from "react";

export function DemandLetterCard({ letterText }: { letterText: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLetter() {
    await navigator.clipboard.writeText(letterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadLetter() {
    const blob = new Blob([letterText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "demand-letter-israir.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="card col-span-1 md:col-span-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📄</span>
          <h3 className="text-lg font-bold text-navy">Formal Demand Letter</h3>
        </div>
        <div className="flex gap-2">
          <button onClick={copyLetter} className="btn-secondary text-sm">
            {copied ? "✓ Copied!" : "Copy"}
          </button>
          <button onClick={downloadLetter} className="btn-secondary text-sm">
            Download
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-5 max-h-80 overflow-y-auto">
        <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans leading-relaxed">
          {letterText}
        </pre>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Send this letter via email to{" "}
        <a
          href="mailto:customer.service@israir.co.il"
          className="text-gold hover:underline"
        >
          customer.service@israir.co.il
        </a>{" "}
        AND by registered post (שליח עם אישור מסירה) to keep proof of delivery.
      </p>
    </div>
  );
}
