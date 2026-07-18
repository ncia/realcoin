import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Sidebar } from "@/components/Sidebar";
import { GlobalChartDrawer } from "@/components/GlobalChartDrawer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Realcoin AI Trading",
  description: "Upbit Crypto AI Trading Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.className} dark:bg-background antialiased flex h-screen overflow-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <Sidebar />

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-900/40">
            {/* Topbar */}
            <header className="h-16 border-b border-slate-800/50 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-sm z-10">
              <h1 className="text-lg font-medium text-slate-200">Crypto AI Auto Trading</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-sm text-slate-300">AWS Seoul Node Online</span>
                </div>
              </div>
            </header>
            
            <main className="flex-1 overflow-auto p-8">
              {children}
            </main>
          </div>
          <GlobalChartDrawer />
        </ThemeProvider>
      </body>
    </html>
  );
}
