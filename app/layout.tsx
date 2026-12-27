import type { Metadata } from "next";
import { MotionProvider } from "@/components/MotionProvider";
import { StickyHeader } from "@/components/StickyHeader";
import { site } from "@/content/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} scroll-smooth`}>
      <body className="bg-background text-body antialiased font-sans">
        <MotionProvider>
          <StickyHeader />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
