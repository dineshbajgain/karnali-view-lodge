import Script from "next/script";

interface AnalyticsProps {
  cfToken?: string;
}

export function Analytics({ cfToken }: AnalyticsProps) {
  if (!cfToken) return null;

  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={`{"token": "${cfToken}"}`}
      strategy="afterInteractive"
      defer
    />
  );
}
