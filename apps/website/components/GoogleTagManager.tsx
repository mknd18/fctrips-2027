// components/GoogleTagManager.tsx
"use client";

import Script from "next/script";
import { GTM_ID } from "@/lib/gtm";

export const GoogleTagManager = () => (
  <>
    <Script
      id="gtm-script"
      strategy="afterInteractive"
      src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
    />
    <Script
      id="gtm-init"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `,
      }}
    />
  </>
);
