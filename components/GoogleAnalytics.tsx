"use client";

import Script from "next/script";

export default function GoogleAnalytics() {
  return (
    <>
      {/* Google Analytics base tag */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-YSXVZ7X7LS"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-YSXVZ7X7LS');

          // Predefined phone number tracking
          const phoneNumbers = ['0330 341 2329', '0333 344 2349'];
          phoneNumbers.forEach((number) => {
            gtag('config', 'AW-11009021837/klbMCPT9iP4ZEI2vwYEp', {
              'phone_conversion_number': number
            });
          });
        `}
      </Script>
    </>
  );
}