import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://blueframegraphics.com"),
  title: "BlueFrame Graphics | Design Beyond Dimensions",
  description:
    "Professional creative studio for branding, print design, packaging, invitations, UI/UX, social graphics, and video editing.",
  keywords: [
    "BlueFrame Graphics",
    "graphic design studio",
    "video editing",
    "branding",
    "printing",
    "UI UX design",
  ],
  openGraph: {
    title: "BlueFrame Graphics | Design Beyond Dimensions",
    description:
      "A premium creative studio website with portfolio showcase, video editing services, and a request workflow.",
    url: "https://blueframegraphics.com",
    siteName: "BlueFrame Graphics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BlueFrame Graphics | Design Beyond Dimensions",
    description:
      "Branding, printing, packaging, UI, social, and video editing services crafted with polish and precision.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
