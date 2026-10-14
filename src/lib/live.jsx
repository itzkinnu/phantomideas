"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { API_URL } from "@/lib/apiUrl";

/**
 * Live WordPress content on top of the static build.
 *
 * The page is prerendered with the data fetched at build time (so the first paint is complete and
 * search engines see real content), then the browser asks the API again on load and swaps in
 * anything newer: an edit made in WordPress shows up on the next page load, without a rebuild.
 * If a request fails, the build-time data stays.
 *
 * The browser's normal HTTP cache is used on purpose: WordPress sends a short Cache-Control
 * (phantom-api-cache plugin), so repeat visits within that window cost WordPress nothing.
 */
export const useLive = (path, initial) => {
  const [data, setData] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}${path}`, { signal: controller.signal })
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

    return () => controller.abort();
  }, [path]);

  return data;
};

const HomeContext = createContext(null);
const SiteContext = createContext(null);
const ContactContext = createContext(null);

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

// /contact payload (department emails, map) for the contact page
export const ContactProvider = ({ initial, children }) => (
  <ContactContext.Provider value={useLive("/contact", initial)}>
    {children}
  </ContactContext.Provider>
);
export const useContact = () => useContext(ContactContext);
