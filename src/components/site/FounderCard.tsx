import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import founderImg from "@/assets/samuel-musembi.jpg";
import { FOUNDER } from "@/lib/founder";

const KEY = "ms-founder-card-closed";

/** A small, dismissible introduction to the founder. Once closed it stays closed for that visitor. */
export function FounderCard() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [show, setShow] = useState(false);

  useEffect(() => {
    let closed = false;
    try {
      closed = localStorage.getItem(KEY) === "1";
    } catch {
      /* storage unavailable: just show it */
    }
    if (closed) return;
    const t = window.setTimeout(() => setShow(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  // The About and Founder pages already introduce him.
  if (!show || path.startsWith("/about") || path.startsWith("/founder")) return null;

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <aside
      aria-label="Meet our founder"
      className="animate-rise fixed bottom-3 left-3 right-3 z-40 flex items-center gap-3 rounded-xl border border-border bg-card p-3 pr-9 shadow-lift sm:right-auto sm:w-[22rem]"
    >
      <img
        src={founderImg}
        alt={`${FOUNDER.name}, ${FOUNDER.role}`}
        width={56}
        height={56}
        className="h-14 w-14 shrink-0 rounded-full border border-border object-cover object-top"
      />
      <div className="min-w-0">
        <p className="truncate font-display text-base leading-tight text-primary-deep">{FOUNDER.name}</p>
        <p className="truncate text-xs font-semibold text-primary">{FOUNDER.role}</p>
        <Link
          to="/about"
          hash="founder"
          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-deep hover:underline underline-offset-4"
        >
          Read more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close founder introduction"
        className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
