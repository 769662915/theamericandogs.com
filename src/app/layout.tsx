import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { BRAND_DESCRIPTION, BRAND_DOMAIN, BRAND_NAME } from "@/utils/brand";

export const metadata: Metadata = {
  applicationName: BRAND_NAME,
  metadataBase: new URL(`https://${BRAND_DOMAIN}`),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  title: {
    default: BRAND_NAME,
    template: `%s | ${BRAND_NAME}`,
  },
  description: BRAND_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: BRAND_NAME,
    description: BRAND_DESCRIPTION,
    url: `https://${BRAND_DOMAIN}`,
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_NAME,
    description: BRAND_DESCRIPTION,
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return children;
}
