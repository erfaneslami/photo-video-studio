/** sessionStorage key — keep in sync with SPLASH_BOOT_SCRIPT. */
export const SPLASH_SEEN_KEY = "ags-splash-seen";

/**
 * Runs before paint on hard navigations (via InlineScript in locale layout).
 * Clears stale lock; sets data-splash-active on first visit; 4s unlock failsafe.
 * Soft navigations (locale switch) skip execution — session already decided.
 */
export const SPLASH_BOOT_SCRIPT = `(function(){try{var r=document.documentElement;r.removeAttribute("data-splash-lock");if(sessionStorage.getItem("${SPLASH_SEEN_KEY}")==="1")return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;r.setAttribute("data-splash-active","");setTimeout(function(){r.removeAttribute("data-splash-lock");},4000);}catch(e){}})();`;
