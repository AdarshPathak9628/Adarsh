"use client"

import * as React from "react"

// Safeguard window.matchMedia from returning undefined, being missing, or returning objects missing addListener/removeListener
if (typeof window !== "undefined") {
  try {
    // 1. Patch MediaQueryList prototype if possible to add deprecated addListener/removeListener using modern addEventListener
    if (window.MediaQueryList && window.MediaQueryList.prototype) {
      if (typeof window.MediaQueryList.prototype.addListener !== "function") {
        try {
          Object.defineProperty(window.MediaQueryList.prototype, "addListener", {
            value: function (listener: any) {
              if (typeof this.addEventListener === "function") {
                this.addEventListener("change", listener);
              }
            },
            writable: true,
            configurable: true,
          });
        } catch (err) {}
      }
      if (typeof window.MediaQueryList.prototype.removeListener !== "function") {
        try {
          Object.defineProperty(window.MediaQueryList.prototype, "removeListener", {
            value: function (listener: any) {
              if (typeof this.removeEventListener === "function") {
                this.removeEventListener("change", listener);
              }
            },
            writable: true,
            configurable: true,
          });
        } catch (err) {}
      }
    }

    // 2. Safeguard window.matchMedia itself
    const originalMatchMedia = window.matchMedia;
    const patchedMatchMedia = function (query: string) {
      let mql: any = null;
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
        if (typeof mql.addListener !== "function") {
          try {
            Object.defineProperty(mql, "addListener", {
              value: function (listener: any) {
                if (typeof this.addEventListener === "function") {
                  this.addEventListener("change", listener);
                }
              },
              writable: true,
              configurable: true,
            });
          } catch (err) {}
        }
        if (typeof mql.removeListener !== "function") {
          try {
            Object.defineProperty(mql, "removeListener", {
              value: function (listener: any) {
                if (typeof this.removeEventListener === "function") {
                  this.removeEventListener("change", listener);
                }
              },
              writable: true,
              configurable: true,
            });
          } catch (err) {}
        }
        return mql;
      }

      // Complete fallback object if originalMatchMedia was not defined or failed completely
      return {
        matches: false,
        media: query,
        onchange: null,
        addListener: function () {},
        removeListener: function () {},
        addEventListener: function () {},
        removeEventListener: function () {},
        dispatchEvent: function () { return false; },
      } as any;
    };

    Object.defineProperty(window, "matchMedia", {
      value: patchedMatchMedia,
      writable: true,
      configurable: true,
    });
  } catch (e) {
    console.warn("Failed to patch matchMedia:", e);
  }
}


import { ThemeProvider as NextThemesProvider } from "next-themes"
import { type ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
