"use client";

import { usePathname } from "next/navigation";

// Ported verbatim from the original static site's <header class="nav">,
// identical across all three original pages except which .nl link carries
// aria-current="page" (only in the desktop .nls list, never in the mobile
// .sheet drawer - that asymmetry is intentional in the original and is
// preserved here). Rendered once in the root layout; usePathname() (rather
// than a prop threaded through every page) is what lets one Nav instance
// know which link is "active" for whichever route is current.
//
// Cross-page links are plain <a> tags on purpose, not next/link: the ported
// interaction script (SiteInteractions) binds its scroll-reveal observers
// once on mount, and Next.js's client-side router keeps the root layout
// mounted across navigations rather than remounting it. A hard navigation
// between routes sidesteps that entirely and matches the original site's
// actual behavior (it was always 3 separate page loads).
export default function Nav() {
  const pathname = usePathname();
  const active = pathname === "/kavach" ? "kavach" : pathname === "/robotics" ? "robotics" : "home";

  return (
    <header className="nav">
      <div className="nav__in">
        <a className="brand" href="/" aria-label="Chidakashi home">
          <span className="brand__m">
            <img
              src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/banner_logo_e469e380-868f-400a-88b7-c5b686e96620.png?v=1784020560"
              alt=""
              width="22"
              height="22"
              decoding="async"
            />
          </span>
          <span>Chidakashi</span>
        </a>
        <nav className="nls" aria-label="Primary">
          <a className="nl" href="/" aria-current={active === "home" ? "page" : undefined}>
            Platform
          </a>
          <a className="nl" href="/kavach" aria-current={active === "kavach" ? "page" : undefined}>
            Kavach
          </a>
          <a className="nl" href="/robotics" aria-current={active === "robotics" ? "page" : undefined}>
            Robotics
          </a>
        </nav>
        <a className="btn btn--p btn--s nav__cta" data-open-modal="leadModal">
          Build with us
        </a>
        <button className="burger" aria-label="Menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="sheet">
          <a href="/">Platform</a>
          <a href="/kavach">Kavach</a>
          <a href="/robotics">Robotics</a>
          <a className="btn btn--p" data-open-modal="leadModal">
            Build with us
          </a>
        </div>
      </div>
    </header>
  );
}
