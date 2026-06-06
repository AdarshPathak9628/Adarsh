"use client"

import * as React from "react"

// Safeguard window.matchMedia from returning undefined, being missing, or returning objects missing addListener/removeListener
if (typeof window !== "undefined") {
  try {
    const originalMatchMedia = window.matchMedia;
    const patchedMatchMedia = function (query: string) {
      try {
        const mql = originalMatchMedia ? originalMatchMedia.call(window, query) : null;
        if (mql) {
          // If the media query list object exists but is missing addListener or removeListener (common in some modern browsers/extensions/sandboxes)
          if (typeof mql.addListener !== "function" || typeof mql.removeListener !== "function") {
            return new Proxy(mql, {
              get(target, prop, receiver) {
                if (prop === "addListener") {
                  return target.addListener || function (listener: any) {
                    if (typeof target.addEventListener === "function") {
                      target.addEventListener("change", listener);
                    }
                  };
                }
                if (prop === "removeListener") {
                  return target.removeListener || function (listener: any) {
                    if (typeof target.removeEventListener === "function") {
                      target.removeEventListener("change", listener);
                    }
                  };
                }
                const val = (target as any)[prop];
                return typeof val === "function" ? val.bind(target) : val;
              }
            });
          }
          return mql;
        }
      } catch (e) {
        console.warn("Error calling original matchMedia:", e);
      }

      // Fallback object if mql is null/undefined or throws an error
      return {
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      } as any;
    };

    // Use Object.defineProperty to bypass potential read-only / non-writable restrictions on window.matchMedia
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
