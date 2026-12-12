import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { BRAND } from "@/lib/site";

/** Seasonal greeting: shown 1 December to 6 January, and can be closed for the season. */
function season(now = new Date()): string | null {
  const m = now.getMonth();
  const d = now.getDate();
  if (m === 11) return String(now.getFullYear());
  if (m === 0 && d <= 6) return String(now.getFullYear() - 1);
  return null;
}

export function ChristmasBanner() {
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    const s = season();
    if (!s) return;
    const k = `ms-christmas-closed-${s}`;
    try {
      if (localStorage.getItem(k) === "1") return;
    } catch {
      /* show it */
    }
    setKey(k);
  }, []);

  if (!key) return null;

  const close = () => {
    try {
      localStorage.setItem(key, "1");
    } catch {
      /* ignore */
    }
    setKey(null);
  };

  return (
    <div role="region" aria-label="Season's greetings" className="relative bg-[oklch(0.36_0.13_27)] text-white">
      <p className="container-site px-10 py-2 text-center text-sm font-medium leading-snug sm:px-12">
        <span aria-hidden="true">🎄 </span>
        {BRAND.name} wishes you a Merry Christmas and a Happy New Year!
        <span aria-hidden="true"> ✨</span>
      </p>
      <button
        type="button"
        onClick={close}
        aria-label="Close the greeting"
        className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-white/80 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
