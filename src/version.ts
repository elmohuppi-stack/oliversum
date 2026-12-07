// The game's version, filled in by Vite at build time (see vite.config.ts).
declare const __APP_VERSION__: string;
declare const __APP_COMMIT__: string;
declare const __APP_BUILT__: string;

export const VERSION = __APP_VERSION__;
/** e.g. "0.5.0 · 70042e7 · 2026-12-07" */
export const VERSION_LONG = [__APP_VERSION__, __APP_COMMIT__, __APP_BUILT__].filter(Boolean).join(' · ');
