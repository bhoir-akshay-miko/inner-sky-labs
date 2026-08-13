// Ported verbatim from the original static site's closing
// <section class="chapter" id="build">, byte-identical across all three
// original pages. The "Talk to us" button's data-open-modal attribute is
// wired up by SiteInteractions.js, matching the original.
export default function CtaSection() {
  return (
    <section className="chapter" id="build" style={{ paddingBottom: "clamp(52px,7vw,92px)" }}>
      <div className="wrap">
        <div className="cta rv">
          <div className="ring-orbit">
            <span className="ripple"></span>
            <span className="ripple"></span>
            <span className="ripple"></span>
          </div>
          <div className="cta__b" aria-hidden="true"></div>
          <div style={{ position: "relative" }}>
            <p className="h1 bal" style={{ maxWidth: "20ch" }}>
              Every robot will need a reason to be trusted.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", marginTop: "30px" }}>
              <button
                className="btn btn--g"
                type="button"
                data-open-modal="leadModal"
                style={{ background: "#121212", color: "#fff", borderColor: "#121212" }}
              >
                Talk to us
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <a className="btn btn--g" href="mailto:sneh@miko.ai">
                sneh@miko.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
