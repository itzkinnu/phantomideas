"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { API_URL } from "@/lib/apiUrl";

/**
 * Live WordPress content on top of the static build.
 *
 * The page is prerendered with the data fetched at build time (so the first paint is complete and
 * search engines see real content), then the browser asks the API again and swaps in anything
 * newer: an edit made in WordPress shows up on the next page load, without a rebuild. The data is
 * also refreshed whenever the tab becomes visible again. If a request fails, the build-time data stays.
 */
export const useLive = (path, initial) => {
  const [data, setData] = useState(initial);

  useEffect(() => {
    let controller;

    const refresh = () => {
      controller?.abort();
      controller = new AbortController();
      fetch(`${API_URL}${path}`, {
        signal: controller.signal,
        cache: "no-store",
      })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        // Keep the same object when nothing changed, so nothing re-renders
        .then((next) =>
          setData((prev) =>
            JSON.stringify(prev) === JSON.stringify(next) ? prev : next,
          ),
        )
        .catch(() => {});
    };

    const onVisible = () => document.visibilityState === "visible" && refresh();

    refresh();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      controller?.abort();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [path]);

  return data;
};

const HomeContext = createContext(null);
const SiteContext = createContext(null);

// /home payload for the home page sections (hero, featured work, about, beliefs)
export const HomeProvider = ({ initial, children }) => (
  <HomeContext.Provider value={useLive("/home", initial)}>
    {children}
  </HomeContext.Provider>
);
export const useHome = () => useContext(HomeContext);

// /site payload (header, footer) for every page
export const SiteProvider = ({ initial, children }) => (
  <SiteContext.Provider value={useLive("/site", initial)}>
    {children}
  </SiteContext.Provider>
);
export const useSite = () => useContext(SiteContext);
