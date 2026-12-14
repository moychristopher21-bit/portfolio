"use client";

import { useEffect } from "react";

const EMBED_SRC = "https://cdn.credly.com/assets/utilities/embed.js";

// Credly's embed script swaps each placeholder div for an iframe when it runs.
// Next.js keeps scripts loaded across page changes, so add a fresh copy on every
// mount; otherwise the badge would stay blank after navigating away and back.
export default function CredlyBadge({ badgeId, label }: { badgeId: string; label: string }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.async = true;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, [badgeId]);

  return (
    <div
      className="credly-badge"
      data-iframe-width="150"
      data-iframe-height="270"
      data-share-badge-id={badgeId}
      data-share-badge-host="https://www.credly.com"
    >
      <a href={`https://www.credly.com/badges/${badgeId}/public_url`} target="_blank" rel="noopener noreferrer">
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
