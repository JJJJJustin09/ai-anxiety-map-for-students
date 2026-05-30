import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/quiz-data";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Student AI Anxiety Identifier`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "A student-centered self-reflection check that helps you identify your AI anxiety type and regain clarity.",
  metadataBase: new URL("https://ai-anxiety-map.vercel.app"),
  openGraph: {
    title: `${SITE_NAME} | Student AI Anxiety Identifier`,
    description:
      "Understand why AI makes you anxious. Take a 3-minute self-reflection check and find your AI anxiety type.",
    type: "website",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Student AI Anxiety Identifier`,
    description:
      "A calm and practical AI confidence check for students worldwide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[color:var(--bg)] text-[color:var(--ink)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[color:var(--ink-strong)] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <div className="relative flex min-h-dvh flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
