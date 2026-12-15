"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export function ArticleShareRow({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () =>
    typeof window !== "undefined" ? window.location.href : "https://dextaafrica.com/insights";

  const openShare = (platform: "linkedin" | "x" | "facebook" | "whatsapp") => {
    const url = encodeURIComponent(getShareUrl());
    const text = encodeURIComponent(title);
    const targets: Record<typeof platform, string> = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      x: `https://x.com/intent/tweet?url=${url}&text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
    };
    trackEvent("cta_click", { location: "article_share", channel: platform });
    window.open(targets[platform], "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    trackEvent("cta_click", { location: "article_share", channel: "copy_link" });
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4 text-body-sm sm:gap-6">
      <span className="text-text-secondary">Share</span>
      <span className="h-3.5 w-px bg-border-subtle" aria-hidden="true" />
      <button
        type="button"
        onClick={() => openShare("linkedin")}
        className="cursor-pointer text-text-primary transition-colors hover:text-brand-primary"
      >
        LinkedIn
      </button>
      <button
        type="button"
        onClick={() => openShare("x")}
        className="cursor-pointer text-text-primary transition-colors hover:text-brand-primary"
      >
        X
      </button>
      <button
        type="button"
        onClick={() => openShare("facebook")}
        className="cursor-pointer text-text-primary transition-colors hover:text-brand-primary"
      >
        Facebook
      </button>
      <button
        type="button"
        onClick={() => openShare("whatsapp")}
        className="cursor-pointer text-text-primary transition-colors hover:text-brand-primary"
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="cursor-pointer font-medium text-text-primary transition-colors hover:text-brand-primary"
      >
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
