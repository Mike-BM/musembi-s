import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { SiteHeader, SiteFooter } from "@/components/site/Layout";
import { FounderCard } from "@/components/site/FounderCard";
import { ChristmasBanner } from "@/components/site/ChristmasBanner";
import { BRAND, CONTACT } from "@/lib/site";
import { PortalProvider } from "@/lib/portal/context";
import { getPortalContent } from "@/lib/portal/api";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-primary-deep">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Try again</button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => getPortalContent(),
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Musembi S. Educational Consultancy — Unlocking Potential, Shaping Futures" },
      { name: "description", content: "Quality tuition and learning support, educational guidance, teacher development, research support and professional services in Kikima, Makueni County, Kenya." },
    ],
    scripts: [
      {
        // Apply the saved light/dark choice before the page paints, to avoid a flash.
        children: "try{if(localStorage.getItem('ms-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}",
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: BRAND.name,
          slogan: BRAND.tagline,
          description: BRAND.strapline,
          telephone: "+" + CONTACT.phoneIntl,
          email: CONTACT.email,
          address: { "@type": "PostalAddress", streetAddress: "P.O. Box 112-90125", addressLocality: "Kikima", addressRegion: "Makueni County", addressCountry: "KE" },
          areaServed: "KE",
          openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00" }],
        }),
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Manrope:wght@400;500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo.jpeg", type: "image/jpeg" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const content = Route.useLoaderData();
  const isAdminArea = useRouterState({ select: (st) => st.location.pathname.startsWith("/admin") });

  return (
    <QueryClientProvider client={queryClient}>
      <PortalProvider content={content}>
        {isAdminArea ? (
          <Outlet />
        ) : (
          <>
            <ChristmasBanner />
            <SiteHeader />
            <main>
              <Outlet />
            </main>
            <SiteFooter />
            <FounderCard />
          </>
        )}
        <Toaster position="top-center" richColors />
      </PortalProvider>
    </QueryClientProvider>
  );
}
