import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { Suspense } from "react";
import { BottomNav, MobileTopBar, SideNav } from "@/components/AppNav";
import { SiteFooter } from "@/components/SiteHeader";
import { Toaster } from "@/components/Toaster";
import "./globals.css";

// next/font descarga las fuentes en el build y las sirve desde el propio dominio
// (sin requests a terceros: OWASP A03 + privacidad).
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "PrompteAr — Prompts estructurados para aprender", template: "%s — PrompteAr" },
  applicationName: "PrompteAr",
  authors: [{ name: "codeaseguro", url: "https://codeaseguro.dev" }],
  creator: "codeaseguro",
  publisher: "codeaseguro.dev",
  description:
    "PrompteAr: prompts estructurados para aprender con IA. Programación, arquitectura, ciberseguridad, DevOps y más, en español e inglés.",
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c10" },
  ],
};

// Aplica el tema antes del primer paint. Script inline permitido sólo por el nonce de la CSP.
const themeScript = `(function(){try{var t=JSON.parse(localStorage.getItem("promptear:theme"));if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}})();`;

// Umami (métricas sin cookies). El ID del sitio es público (aparece en el HTML), no es un secreto.
const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const UMAMI_ID_OK = !!UMAMI_ID && /^[0-9a-f-]{36}$/i.test(UMAMI_ID);
const SITE_HOST = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "").hostname;
  } catch {
    return undefined;
  }
})();

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="es" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script nonce={nonce}>{themeScript}</script>
        {UMAMI_ID_OK && (
          <script
            defer
            nonce={nonce}
            src="https://cloud.umami.is/script.js"
            data-website-id={UMAMI_ID}
            data-do-not-track="true"
            {...(SITE_HOST ? { "data-domains": SITE_HOST } : {})}
          />
        )}
      </head>
      <body className="min-h-dvh">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg">
          Saltar al contenido
        </a>
        <Suspense>
          <SideNav />
        </Suspense>
        <div className="flex min-h-dvh flex-col lg:pl-[76px] xl:pl-64">
          <MobileTopBar />
          <main id="contenido" className="w-full flex-1 px-3 pb-6 pt-2 sm:px-4 lg:pt-6">
            {children}
          </main>
          <div className="pb-[calc(64px+env(safe-area-inset-bottom))] lg:pb-0">
            <SiteFooter />
          </div>
        </div>
        <Suspense>
          <BottomNav />
        </Suspense>
        <Toaster />
      </body>
    </html>
  );
}
