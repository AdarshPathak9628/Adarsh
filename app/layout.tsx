import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

import { ThemeProvider } from "@/components/theme-provider"
import AntiTheft from "@/components/AntiTheft"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Adarsh Pathak - IoT & AI Researcher | Full-Stack Developer",
  description:
    "IoT and AI researcher and full-stack developer building intelligent hardware-software systems and scalable web applications.",
  keywords: "IoT, AI Researcher, Full-Stack Developer, Django, Next.js, Three.js, Portfolio",
  authors: [{ name: "Adarsh Pathak" }],
  creator: "Adarsh Pathak",
  openGraph: {
    title: "Adarsh Pathak - IoT & AI Researcher | Full-Stack Developer",
    description: "IoT and AI researcher and full-stack developer building intelligent hardware-software systems and scalable web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adarsh Pathak - IoT & AI Researcher | Full-Stack Developer",
    description: "IoT and AI researcher and full-stack developer building intelligent hardware-software systems and scalable web applications.",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (typeof window !== 'undefined') {
                  // 1. Patch MediaQueryList prototype if possible to add deprecated addListener/removeListener
                  if (window.MediaQueryList && window.MediaQueryList.prototype) {
                    if (typeof window.MediaQueryList.prototype.addListener !== 'function') {
                      try {
                        Object.defineProperty(window.MediaQueryList.prototype, 'addListener', {
                          value: function (listener) {
                            if (typeof this.addEventListener === 'function') {
                              this.addEventListener('change', listener);
                            }
                          },
                          writable: true,
                          configurable: true
                        });
                      } catch (err) {}
                    }
                    if (typeof window.MediaQueryList.prototype.removeListener !== 'function') {
                      try {
                        Object.defineProperty(window.MediaQueryList.prototype, 'removeListener', {
                          value: function (listener) {
                            if (typeof this.removeEventListener === 'function') {
                              this.removeEventListener('change', listener);
                            }
                          },
                          writable: true,
                          configurable: true
                        });
                      } catch (err) {}
                    }
                  }

                  // 2. Safeguard window.matchMedia
                  const originalMatchMedia = window.matchMedia;
                  const patchedMatchMedia = function (query) {
                    let mql = null;
                    if (originalMatchMedia) {
                      try {
                        mql = originalMatchMedia.call(window, query);
                      } catch (e) {
                        try {
                          mql = originalMatchMedia(query);
                        } catch (e2) {}
                      }
                    }

                    if (mql) {
                      // Fallback checks on the mql instance itself
                      if (typeof mql.addListener !== 'function') {
                        try {
                          Object.defineProperty(mql, 'addListener', {
                            value: function (listener) {
                              if (typeof this.addEventListener === 'function') {
                                this.addEventListener('change', listener);
                              }
                            },
                            writable: true,
                            configurable: true
                          });
                        } catch (err) {}
                      }
                      if (typeof mql.removeListener !== 'function') {
                        try {
                          Object.defineProperty(mql, 'removeListener', {
                            value: function (listener) {
                              if (typeof this.removeEventListener === 'function') {
                                this.removeEventListener('change', listener);
                              }
                            },
                            writable: true,
                            configurable: true
                          });
                        } catch (err) {}
                      }
                      return mql;
                    }

                    return {
                      matches: false,
                      media: query,
                      onchange: null,
                      addListener: function () {},
                      removeListener: function () {},
                      addEventListener: function () {},
                      removeEventListener: function () {},
                      dispatchEvent: function () { return false; },
                    };
                  };

                  Object.defineProperty(window, 'matchMedia', {
                    value: patchedMatchMedia,
                    writable: true,
                    configurable: true,
                  });
                }
              } catch (e) {}
            `
          }}
        />
      </head>
      <body className={`font-sans ${inter.variable} antialiased select-none`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AntiTheft />
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
