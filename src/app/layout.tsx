import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Warp Community - Share and Discover Warp Drive Objects",
    template: "%s | Warp Community",
  },
  description: "A community-driven collection of Warp prompts, notebooks, workflows, and examples. Discover, share, and contribute to the growing Warp ecosystem.",
  keywords: ["warp", "terminal", "ai", "prompts", "workflows", "notebooks", "community", "developer tools"],
  authors: [{ name: "Warp Community" }],
  creator: "Warp Community",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://warp-community.vercel.app",
    title: "Warp Community - Share and Discover Warp Drive Objects",
    description: "A community-driven collection of Warp prompts, notebooks, workflows, and examples.",
    siteName: "Warp Community",
  },
  twitter: {
    card: "summary_large_image",
    title: "Warp Community - Share and Discover Warp Drive Objects",
    description: "A community-driven collection of Warp prompts, notebooks, workflows, and examples.",
    creator: "@warpdotdev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
          </div>
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
