"use client";

/**
 * reCAPTCHA v3 for the public forms (quote survey, contact).
 *
 * The site key is read at runtime from /api/recaptcha-config rather than
 * baked in at build time, so it comes from the server's .env
 * (RECAPTCHA_SITE_KEY). The Google script is loaded only when a visitor
 * submits a form, not on page load.
 *
 * Returns "" when reCAPTCHA can't load (blocked by an extension, offline,
 * key not configured). The server decides what to do with a missing token;
 * the form never hangs on it.
 */

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

let siteKeyPromise: Promise<string> | null = null;
let scriptPromise: Promise<void> | null = null;

function getSiteKey(): Promise<string> {
  if (!siteKeyPromise) {
    siteKeyPromise = fetch("/api/recaptcha-config", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { siteKey: "" }))
      .then((d) => String(d?.siteKey || ""))
      .catch(() => "");
  }
  return siteKeyPromise;
}

function loadScript(siteKey: string): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        scriptPromise = null;
        reject(new Error("reCAPTCHA failed to load"));
      };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

export async function getRecaptchaToken(action: string): Promise<string> {
  try {
    const siteKey = await getSiteKey();
    if (!siteKey) return "";
    await withTimeout(loadScript(siteKey), 8000);
    const g = window.grecaptcha;
    if (!g) return "";
    await withTimeout(new Promise<void>((res) => g.ready(res)), 5000);
    return await withTimeout(g.execute(siteKey, { action }), 8000);
  } catch {
    return "";
  }
}
