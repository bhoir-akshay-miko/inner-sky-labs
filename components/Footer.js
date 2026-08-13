// Ported verbatim from the original static site's <footer class="foot">,
// byte-identical across all three original pages.
export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__g">
          <div>
            <a className="brand" href="/" style={{ fontSize: "1.1rem", color: "#fff" }}>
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
            <p className="sm" style={{ marginTop: "16px", maxWidth: "40ch", color: "rgba(255,255,255,.6)" }}>
              Neuro-symbolic foundation models for physical AI, by Miko.
            </p>
          </div>
          <div>
            <p className="mono" style={{ color: "rgba(255,255,255,.45)" }}>
              Explore
            </p>
            <ul style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <li>
                <a className="tl" href="/">
                  Platform
                </a>
              </li>
              <li>
                <a className="tl" href="/kavach">
                  Kavach safety platform
                </a>
              </li>
              <li>
                <a className="tl" href="/robotics">
                  Chidakashi Robotics
                </a>
              </li>
              <li>
                <a className="tl" href="mailto:sneh@miko.ai">
                  sneh@miko.ai
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot__b">
          <p className="xs" style={{ margin: 0, color: "rgba(255,255,255,.5)" }}>
            Chidakashi &mdash; &ldquo;the sky of consciousness&rdquo;
          </p>
          <p className="xs" style={{ margin: 0, color: "rgba(255,255,255,.4)" }}>
            &copy; 2026 RN Chidakashi Technologies Pvt Ltd
          </p>
        </div>
      </div>
    </footer>
  );
}
