import { cache } from "react";

// WordPress REST base. Override per environment with NEXT_PUBLIC_API_URL.
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://staging.phantomideas.com/wordpress-phantom/wp-json/phantom/v1";

// Home payload, fetched once per build/render. Returns null on failure so pages can fall back to static content.
export const getHome = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/home`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("[api] home request failed:", error);
    return null;
  }
});
