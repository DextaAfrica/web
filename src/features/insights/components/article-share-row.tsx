"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { buildShareUrl, copyToClipboard, type SharePlatform } from "@/lib/url";

export function ArticleShareRow({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () =>
    typeof window !== "undefined" ? window.location.href : "https://dextaafrica.com/insights";

  const openShare = (platform: SharePlatform) => {
    trackEvent("cta_click", { location: "article_share", channel: platform });
    window.open(buildShareUrl(platform, getShareUrl(), title), "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    trackEvent("cta_click", { location: "article_share", channel: "copy_link" });
    if (await copyToClipboard(getShareUrl())) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
