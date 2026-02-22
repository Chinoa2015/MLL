"use client";

import { useState } from "react";

export function EmailCard({ emailText }: { emailText: string }) {
  const [copied, setCopied] = useState(false);

  // Parse subject from first line
  const lines = emailText.split("\n");
  const subjectLine = lines[0].replace(/^Subject:\s*/i, "").trim();
  const bodyText = lines.slice(2).join("\n").trim();

  async function copyEmail() {
    await navigator.clipboard.writeText(emailText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const mailtoLink = `mailto:customer.service@israir.co.il?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(bodyText)}`;

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">✉️</span>
        <h3 className="text-lg font-bold text-navy">Ready-to-Send Email</h3>
      </div>

      <div className="mb-3 p-3 bg-navy/5 rounded-lg">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          To
        </span>
        <p className="text-sm font-medium text-navy">
          customer.service@israir.co.il
        </p>
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-2 block">
          Subject
        </span>
        <p className="text-sm font-medium text-gray-800">{subjectLine}</p>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 max-h-60 overflow-y-auto mb-4">
        <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans leading-relaxed">
          {bodyText}
        </pre>
      </div>

      <div className="flex gap-2">
        <button onClick={copyEmail} className="btn-secondary text-sm flex-1">
          {copied ? "✓ Copied!" : "Copy Email"}
        </button>
        <a
          href={mailtoLink}
          className="btn-primary text-sm flex-1 text-center"
        >
          Open in Email App
        </a>
      </div>
    </div>
  );
}
