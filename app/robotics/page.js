// Converted from the original robotics.html's body (the rail nav + <main>),
// wrapped in .pg-robotics for the small page-specific CSS overrides in
// globals.css. See ../../components/SiteInteractions.js for the shared
// scroll-reveal/diagram/nav JS this markup depends on ([data-handoff],
// [data-fleet], [data-memmap] diagrams, .rv reveal classes, etc.).
export const metadata = {
  title: "Chidakashi Robotics — Kriya, Prana, Karma",
  description:
    "One policy family, one world-action model and one omni-conditioned foundation model, with every action verified by Kavach.",
  openGraph: {
    title: "Chidakashi Robotics — Kriya, Prana, Karma",
    description:
      "One policy family, one world-action model and one omni-conditioned foundation model, with every action verified by Kavach.",
    type: "website",
  },
};

export default function RoboticsPage() {
  return (
    <div className="pg-robotics">
<nav className="rail" aria-label="Sections">
  <a href="#r1">
    <span>Models</span>
  </a>
  <a href="#r2">
    <span>Research</span>
  </a>
  <a href="#r3">
    <span>Roadmap</span>
  </a>
  <a href="#r4">
    <span>Memory</span>
  </a>
  <a href="#r5">
    <span>In build</span>
  </a>
</nav>
<main id="main">
  {/* 01 */}
  <section className="chapter dark" id="r1" style={{ paddingTop: 'clamp(90px,90px,168px)' }}>
    <div className="wrap">
      <p className="kicker rv">
        <b>01</b>
        Robotics foundational models
      </p>
      <h1 className="h1 bal rv" style={{ marginTop: '20px', transitionDelay: '.05s' }}>Chidakashi Robotics.</h1>
      <p className="lede rv" style={{ marginTop: '20px', transitionDelay: '.1s', maxWidth: '40ch' }}>
        Three models, one action stack &mdash; and every action verified by
        <a href="/kavach" style={{ color: 'var(--coral)', borderBottom: '1.5px solid currentColor' }}>Kavach</a>
        before it reaches an actuator.
      </p>
      <div className="grid g3" style={{ marginTop: 'clamp(30px,4.5vw,50px)' }}>
        <div className="card card--h rv" style={{ transitionDelay: '0.00s' }}>
          <b className="h3">Kriya</b>
          <p className="mono" style={{ marginTop: '7px' }}>Policy &middot; VLA</p>
          <p className="sm" style={{ marginTop: '12px' }}>Single- and multi-arm control at the edge, 30&ndash;120 Hz.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.07s' }}>
          <b className="h3">Karma</b>
          <p className="mono" style={{ marginTop: '7px' }}>World-action model</p>
          <p className="sm" style={{ marginTop: '12px' }}>Obstacle awareness and correction inside the loop.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.14s' }}>
          <b className="h3">Prana</b>
          <p className="mono" style={{ marginTop: '7px' }}>Omni-conditioned</p>
          <p className="sm" style={{ marginTop: '12px' }}>Dense perception paired with a Karma core.</p>
        </div>
      </div>
    </div>
  </section>
  {/* 02 */}
  <section className="chapter" id="r2">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>02</b>
            Architectural research
          </p>
          <h2 className="h2 bal open__h">Four deliberate departures.</h2>
        </div>
        <div>
          <p className="open__l">Differences in how the models are trained and represented &mdash; not in how much data is thrown at them.</p>
        </div>
      </div>
      <div className="grid g2 departure_box">
        <div className="grid g1 rv" style={{ alignItems: 'center', paddingBlock: 'clamp(20px,3.5vw,20px)', }}>
          <div>
            <div className="viz hand" data-handoff role="img" aria-label="Two manipulators meeting for a handoff. At the moment of transfer, arm A's forearm blocks arm B's camera view of the object — vision goes occluded exactly when contact, grip and tactile signals come live.">
              <svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid meet">
                <g className="hch" data-ch="vision">
                  <rect className="hch__bg" x="14" y="12" width="114" height="22" rx="11" />
                  <text className="hch__k" x="27" y="26.5">Vision</text>
                  <text className="hch__v" data-chv x="115" y="26.5" textAnchor="end">&mdash;</text>
                </g>
                <g className="hch" data-ch="contact">
                  <rect className="hch__bg" x="138" y="12" width="114" height="22" rx="11" />
                  <text className="hch__k" x="151" y="26.5">Contact</text>
                  <text className="hch__v" data-chv x="239" y="26.5" textAnchor="end">&mdash;</text>
                </g>
                <g className="hch" data-ch="grip">
                  <rect className="hch__bg" x="262" y="12" width="114" height="22" rx="11" />
                  <text className="hch__k" x="275" y="26.5">Grip</text>
                  <text className="hch__v" data-chv x="363" y="26.5" textAnchor="end">&mdash;</text>
                </g>
                <g className="hch" data-ch="tactile">
                  <rect className="hch__bg" x="386" y="12" width="114" height="22" rx="11" />
                  <text className="hch__k" x="399" y="26.5">Tactile</text>
                  <text className="hch__v" data-chv x="487" y="26.5" textAnchor="end">&mdash;</text>
                </g>
                <line x1="14" y1="266" x2="506" y2="266" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.5" />
                <path className="hand__cone" data-cone d="" />
                <line className="hand__sight" data-sight x1="0" y1="0" x2="0" y2="0" />
                <g data-arm="A">
                  <rect className="hand__base" x="86" y="248" width="48" height="16" rx="6" />
                  <path className="hand__link hand__link--u" data-upper d="" />
                  <path className="hand__link hand__link--f" data-fore d="" />
                  <circle className="hand__joint" data-elbow cx="0" cy="0" r="7" />
                  <text className="hand__lbl" x="110" y="284" textAnchor="middle">Arm A</text>
                </g>
                <g data-arm="B">
                  <rect className="hand__base" x="386" y="248" width="48" height="16" rx="6" />
                  <path className="hand__link hand__link--u" data-upper d="" />
                  <path className="hand__link hand__link--f" data-fore d="" />
                  <circle className="hand__joint" data-elbow cx="0" cy="0" r="7" />
                  <text className="hand__lbl" x="410" y="284" textAnchor="middle">Arm B</text>
                </g>
                <g className="hand__cam">
                  <rect x="447" y="208" width="6" height="44" rx="3" fillOpacity=".3" />
                  <rect x="437" y="190" width="30" height="20" rx="5" />
                  <path d="M437 196 l-13 -6 v20 l13 -6 z" />
                </g>
                <text className="hand__lbl" x="452" y="182" textAnchor="middle">B cam</text>
                <rect className="hand__obj" data-obj x="0" y="0" width="24" height="24" rx="5" />
                <path className="hand__grip hand__grip--a" data-grip-a d="" />
                <path className="hand__grip hand__grip--b" data-grip-b d="" />
                <g className="hand__x" data-x>
                  <line x1="0" y1="0" x2="0" y2="0" />
                  <line x1="0" y1="0" x2="0" y2="0" />
                </g>
              </svg>
            </div>
          </div>
          <div style={{ order: '0' }}>
            <p className="mono"></p>
            <h3 className="h3" style={{ marginTop: '10px' }}><span style={{ color: 'var(--fg-3)' }}>01</span> Handoff is the forcing function</h3>
            <p className="sm" style={{ marginTop: '12px' }}>Coordination learned inside one set of weights, not negotiated at runtime.</p>
            <details className="more">
              <summary>
                <i />
                The field vs Chidakashi
              </summary>
              <div className="more__b">
                <p>
                  <strong>The field:</strong>
                  Schedulers negotiate at runtime and break at handoff: one manipulator occludes the object from the other&rsquo;s camera at the instant transfer must succeed. A scheduler passes a coarse
                  <em>ready</em>
                  ; it cannot pass contact state, grip confidence or the tactile read of release.
                </p>
                <p>
                  <strong>Chidakashi:</strong>
                  Each agent is conditioned on the other&rsquo;s predicted future state, so the handoff is learned inside a single set of weights. The transferring agent&rsquo;s visual and tactile signal is a first-class conditioning input, not a delegation tier.
                </p>
              </div>
            </details>
          </div>
          
        </div>
        <div className="grid g1 rv" style={{ alignItems: 'center', paddingBlock: 'clamp(20px,3.5vw,20px)', }}>
          
          <div>
            
            <div className="viz hand" role="img" aria-label="A shared trunk feeding a task-space head and a joint-space head, so a new robot body adapts on kinematic structure rather than needing a new head.">
              <svg viewBox="0 0 720 300" preserveAspectRatio="xMidYMid meet">
                <text className="lbl" x="14" y="86">Human egocentric video</text>
                <text className="lbl" x="14" y="216" >Robot fleet rollouts</text>
                <rect x="14" y="96" width="128" height="34" rx="9" fill="#33B2E1" fillOpacity=".16" stroke="#33B2E1" strokeWidth="1.2" />
                <rect x="14" y="226" width="128" height="34" rx="9" fill="#33B2E1" fillOpacity=".16" stroke="#33B2E1" strokeWidth="1.2" />
                <path className="draw" style={{ '--len': '180', '--d': '.1s' }} d="M142 113 C 200 113, 210 150, 258 150" fill="none" stroke="#33B2E1" strokeWidth="2" />
                <path className="draw" style={{ '--len': '180', '--d': '.2s' }} d="M142 243 C 200 243, 210 150, 258 150" fill="none" stroke="#33B2E1" strokeWidth="2" />
                <rect x="258" y="106" width="140" height="88" rx="18" fill="#EE6B6B" fillOpacity=".13" stroke="#EE6B6B" strokeWidth="1.8" />
                <text className="lbl-b" x="328" y="146" textAnchor="middle" style={{ fontSize: '16px' }} >Shared trunk</text>
                <text className="lbl" x="328" y="166" textAnchor="middle" style={{ fontSize: '16px' }} >one representation</text>
                <circle className="pulse" cx="328" cy="182" r="4" fill="#EE6B6B" />
                <path className="draw" style={{ '--len': '150', '--d': '.55s' }} d="M398 132 C 452 132, 452 96, 506 96" fill="none" stroke="#EE6B6B" strokeWidth="2" />
                <path className="draw" style={{ '--len': '150', '--d': '.7s' }} d="M398 168 C 452 168, 452 204, 506 204" fill="none" stroke="#EE6B6B" strokeWidth="2" />
                <rect x="506" y="78" width="200" height="38" rx="10" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.4" />
                <text className="lbl-b" x="520" y="102">Task-space head</text>
                <rect x="506" y="186" width="200" height="38" rx="10" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.4" />
                <text className="lbl-b" x="520" y="210">Joint-space head</text>
                <text className="lbl" x="545" y="244">masked per platform</text>
                <text className="lbl" x="450" y="260">adapts on kinematics, not identity</text>
              </svg>
            </div>
            
          </div>
          <div style={{ order: '1' }}>
            {/* <p className="mono">02</p> */}
            <h3 className="h3" style={{ marginTop: '10px' }}><span style={{ color: 'var(--fg-3)' }}>02</span> One trunk, two heads</h3>
            <p className="sm" style={{ marginTop: '12px' }}>A new body adapts on kinematic structure, not on robot identity.</p>
            <details className="more">
              <summary>
                <i />
                The field vs Chidakashi
              </summary>
              <div className="more__b">
                <p>
                  <strong>The field:</strong>
                  One action representation at a fixed dimensionality, so every new morphology needs a new head.
                </p>
                <p>
                  <strong>Chidakashi:</strong>
                  A shared trunk with two heads selected at inference &mdash; an embodiment-agnostic task-space head, and a superset joint vector masked per platform. Because both read one trunk, egocentric human video improves representations under joint-level control it can never supervise.
                </p>
              </div>
            </details>
          </div>
        </div>
        <div className="grid g1 rv" style={{ alignItems: 'center', paddingBlock: ' clamp(20px,3.5vw,20px)', }}>
          <div>
            <div className="viz hand" role="img" aria-label="An ideal commanded trajectory against the real one, which drifts under latency skew, non-uniform motion and wear.">
              <svg viewBox="0 0 480 260" preserveAspectRatio="xMidYMid meet">
                <path d="M40 190 C 150 190, 200 80, 440 80" fill="none" stroke="currentColor" strokeOpacity=".32" strokeWidth="2" strokeDasharray="6 7" />
                <text className="lbl" x="40" y="212">Commanded &mdash; nominal plant</text>
                <path className="occ" style={{ animationName: 'none', opacity: '1' }} d="M40 190 C 96 194, 118 166, 148 172 C 186 180, 196 118, 236 112 C 288 104, 300 96, 344 92 C 392 88, 404 96, 440 86" fill="none" stroke="#EE6B6B" strokeWidth="2.4" strokeLinecap="round" />
                <text className="lbl" x="252" y="52" fill="#EE6B6B">Real &mdash; latency skew,</text>
                <text className="lbl" x="252" y="66" fill="#EE6B6B">drift, wear</text>
                <circle className="obj" cx="40" cy="190" r="5.5" fill="#EE6B6B" style={{ animationName: 'none' }} />
                <g className="occ">
                  <line x1="236" y1="112" x2="236" y2="146" stroke="#EE6B6B" strokeWidth="1.2" strokeDasharray="3 4" />
                  <text className="lbl" x="242" y="160" fill="#EE6B6B">divergence &rarr; safe handoff</text>
                </g>
              </svg>
            </div>
          </div>
          <div style={{ order: '0' }}>
            {/* <p className="mono">03</p> */}
            <h3 className="h3" style={{ marginTop: '10px' }}><span style={{ color: 'var(--fg-3)' }}>03</span> Trained on hardware that drifts</h3>
            <p className="sm" style={{ marginTop: '12px' }}>Non-ideal actuation sits inside the training distribution.</p>
            <details className="more">
              <summary>
                <i />
                The field vs Chidakashi
              </summary>
              <div className="more__b">
                <p>
                  <strong>The field:</strong>
                  Policies assume idealised, well-calibrated hardware &mdash; and no public benchmark measures degradation under actuation drift or sensor loss.
                </p>
                <p>
                  <strong>Chidakashi:</strong>
                  Non-uniform motion, latency skew and drift with wear are in the distribution, so the policy learns closed-loop compensation rather than assuming a nominal plant. Under partial failure it detects the loss from state divergence and hands the task off safely.
                </p>
              </div>
            </details>
          </div>
          
        </div>
        <div className="grid g1 rv" style={{ alignItems: 'center', paddingBlock: 'clamp(20px,3.5vw,20px)', }}>
          <div style={{ order: '1' }}>
            {/* <p className="mono">04</p> */}
            <h3 className="h3" style={{ marginTop: '10px' }}><span style={{ color: 'var(--fg-3)' }}>04</span> A fleet that remembers</h3>
            <p className="sm" style={{ marginTop: '12px' }}>One robot&rsquo;s failed grasp becomes every robot&rsquo;s prior.</p>
            <details className="more">
              <summary>
                <i />
                The field vs Chidakashi
              </summary>
              <div className="more__b">
                <p>
                  <strong>The field:</strong>
                  Policies are memoryless within a task &mdash; every out-of-distribution moment is re-derived from scratch.
                </p>
                <p>
                  <strong>Chidakashi:</strong>
                  Two memories learned together: episodic (
                  <em>what happened here?</em>
                  ) and motor/value (
                  <em>which actions worked?</em>
                  ). Both are federated across the fleet, so failures concentrate experience exactly where near-contact blindness lives.
                </p>
              </div>
            </details>
          </div>
          <div>
            <div className="viz flt" data-fleet role="img" aria-label="Seven robots around a shared memory hub. One unit's grasp fails, the episode is pooled to the hub, and the resulting prior is distributed to every other unit in the fleet.">
              <svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid meet">
                <line className="flt__spoke" data-spoke="0" x1="260.0" y1="62.0" x2="260" y2="158" />
                <line className="flt__spoke" data-spoke="1" x1="405.4" y1="98.1" x2="260" y2="158" />
                <line className="flt__spoke" data-spoke="2" x1="441.3" y1="179.4" x2="260" y2="158" />
                <line className="flt__spoke" data-spoke="3" x1="340.7" y1="244.5" x2="260" y2="158" />
                <line className="flt__spoke" data-spoke="4" x1="179.3" y1="244.5" x2="260" y2="158" />
                <line className="flt__spoke" data-spoke="5" x1="78.7" y1="179.4" x2="260" y2="158" />
                <line className="flt__spoke" data-spoke="6" x1="114.6" y1="98.1" x2="260" y2="158" />
                <circle className="flt__ring" data-ring cx="260" cy="158" r="34" />
                <circle className="flt__hub" cx="260" cy="158" r="19" />
                <path className="flt__hubmark" d="M253 158 l5 5 l9 -10" />
                <g className="flt__node" data-node="0" transform="translate(260.0,62.0)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <g className="flt__node" data-node="1" transform="translate(405.4,98.1)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <g className="flt__node" data-node="2" transform="translate(441.3,179.4)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <g className="flt__node" data-node="3" transform="translate(340.7,244.5)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <g className="flt__node" data-node="4" transform="translate(179.3,244.5)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <g className="flt__node" data-node="5" transform="translate(78.7,179.4)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <g className="flt__node" data-node="6" transform="translate(114.6,98.1)">
                  <rect className="flt__body" x="-16" y="-10" width="32" height="21" rx="7" />
                  <rect className="flt__head" x="-7" y="-18" width="14" height="9" rx="4" />
                  <circle className="flt__whl" cx="-9" cy="13" r="4" />
                  <circle className="flt__whl" cx="9" cy="13" r="4" />
                  <g className="flt__x">
                    <line x1="-7" y1="-32" x2="7" y2="-20" />
                    <line x1="7" y1="-32" x2="-7" y2="-20" />
                  </g>
                  <circle className="flt__tick" cx="17" cy="-15" r="6" />
                </g>
                <circle className="flt__dot flt__dot--in" data-in cx="260" cy="158" r="5" />
                <circle className="flt__dot" data-out="0" cx="260" cy="158" r="4.5" />
                <circle className="flt__dot" data-out="1" cx="260" cy="158" r="4.5" />
                <circle className="flt__dot" data-out="2" cx="260" cy="158" r="4.5" />
                <circle className="flt__dot" data-out="3" cx="260" cy="158" r="4.5" />
                <circle className="flt__dot" data-out="4" cx="260" cy="158" r="4.5" />
                <circle className="flt__dot" data-out="5" cx="260" cy="158" r="4.5" />
                <circle className="flt__dot" data-out="6" cx="260" cy="158" r="4.5" />
                <text className="flt__st" data-status x="16" y="24">Fleet nominal</text>
                <text className="flt__ct" x="504" y="24" textAnchor="end">
                  Priors shared
                  <tspan data-count>0</tspan>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* 03 */}
  <section className="chapter tint" id="r3">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>03</b>
            Roadmap
          </p>
          <h2 className="h2 bal open__h">One stack, four generations.</h2>
        </div>
        <div>
          <p className="open__l">Kriya, Karma and Prana advance together. Generation 1 is live today.</p>
        </div>
      </div>
      <div className="gen rv" data-lit style={{ display: 'grid', gridTemplateColumns: 'minmax(0,.95fr) minmax(0,1.05fr)', gap: 'clamp(18px,3vw,44px)', paddingBlock: 'clamp(24px,3.5vw,42px)', paddingTop: '0px' }}>
        <div>
          <span className="pill pill--o pill--live">
            <span className="dot" />
            Live today
          </span>
          <h3 className="h3" style={{ marginTop: '14px' }}>Generation 1</h3>
          <p className="sm" style={{ marginTop: '8px', maxWidth: '34ch' }}>Single-arm cells, verified at control rate</p>
        </div>
        <div>
          <p className="sm" style={{ color: 'var(--fg)' }}>Kriya drives the edge; Karma corrects inside the loop.</p>
          <div className="gbars">
            <div className="gb">
              <span className="gb__k">Kriya</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '4%', '--d': '0ms' }} />
              </span>
              <span className="gb__v">4B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Karma</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '4%', '--d': '120ms' }} />
              </span>
              <span className="gb__v">4B</span>
            </div>
          </div>
          <details className="more">
            <summary>
              <i />
              What changes
            </summary>
            <div className="more__b">
              <p>Action requests decode continuous chunks at 30&ndash;120 Hz, every chunk verified before execution, while Karma supplies immediate obstacle awareness and short-horizon motion prediction.</p>
            </div>
          </details>
        </div>
      </div>
      <div className="gen rv" data-lit style={{ display: 'grid', gridTemplateColumns: 'minmax(0,.95fr) minmax(0,1.05fr)', gap: 'clamp(18px,3vw,44px)', paddingBlock: 'clamp(24px,3.5vw,42px)', borderTop: '1px solid var(--line)' }}>
        <div>
          <span className="pill pill--i">Next</span>
          <h3 className="h3" style={{ marginTop: '14px' }}>Generation 2</h3>
          <p className="sm" style={{ marginTop: '8px', maxWidth: '34ch' }}>Prana arrives; two arms learn handoff</p>
        </div>
        <div>
          <p className="sm" style={{ color: 'var(--fg)' }}>Joint embodiment becomes a training modality.</p>
          <div className="gbars">
            <div className="gb">
              <span className="gb__k">Kriya</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '12%', '--d': '0ms' }} />
              </span>
              <span className="gb__v">12B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Karma</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '16%', '--d': '120ms' }} />
              </span>
              <span className="gb__v">16B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Prana</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '37%', '--d': '240ms' }} />
              </span>
              <span className="gb__v">9&ndash;37B</span>
            </div>
          </div>
          <details className="more">
            <summary>
              <i />
              What changes
            </summary>
            <div className="more__b">
              <p>Prana pairs omni-perception with a Karma core. Kriya adds multi-arm coordination and closed-loop re-planning of contact-rich pipelines; Karma tracks object state and anticipates scene change. Each agent is conditioned on the other&rsquo;s predicted future state, so the handoff is learned inside the model.</p>
            </div>
          </details>
        </div>
      </div>
      <div className="gen rv" data-lit style={{ display: 'grid', gridTemplateColumns: 'minmax(0,.95fr) minmax(0,1.05fr)', gap: 'clamp(18px,3vw,44px)', paddingBlock: 'clamp(24px,3.5vw,42px)', borderTop: '1px solid var(--line)' }}>
        <div>
          <span className="pill ">Then</span>
          <h3 className="h3" style={{ marginTop: '14px' }}>Generation 3</h3>
          <p className="sm" style={{ marginTop: '8px', maxWidth: '34ch' }}>Long-horizon work, more than one body</p>
        </div>
        <div>
          <p className="sm" style={{ color: 'var(--fg)' }}>The dual action representation lands.</p>
          <div className="gbars">
            <div className="gb">
              <span className="gb__k">Kriya</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '32%', '--d': '0ms' }} />
              </span>
              <span className="gb__v">32B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Karma</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '30%', '--d': '120ms' }} />
              </span>
              <span className="gb__v">30B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Prana</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '48%', '--d': '240ms' }} />
              </span>
              <span className="gb__v">48B</span>
            </div>
          </div>
          <details className="more">
            <summary>
              <i />
              What changes
            </summary>
            <div className="more__b">
              <p>Kriya decomposes long-horizon work over subgoal latents with learned recovery; Karma reasons causally over longer horizons and predicts multi-agent behaviour; Prana pairs dense omni-perception with a 16B Karma core for multi-embodiment control. Trained with non-ideal actuation in the distribution.</p>
            </div>
          </details>
        </div>
      </div>
      <div className="gen rv" data-lit style={{ display: 'grid', gridTemplateColumns: 'minmax(0,.95fr) minmax(0,1.05fr)', gap: 'clamp(18px,3vw,44px)', paddingBlock: 'clamp(24px,3.5vw,42px)', paddingBottom: '0px', borderTop: '1px solid var(--line)' }}>
        <div>
          <span className="pill ">Horizon</span>
          <h3 className="h3" style={{ marginTop: '14px' }}>Generation 4</h3>
          <p className="sm" style={{ marginTop: '8px', maxWidth: '34ch' }}>One stack across bodies &mdash; and a fleet that remembers</p>
        </div>
        <div>
          <p className="sm" style={{ color: 'var(--fg)' }}>Federated episodic-motor memory closes the loop.</p>
          <div className="gbars">
            <div className="gb">
              <span className="gb__k">Kriya</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '90%', '--d': '0ms' }} />
              </span>
              <span className="gb__v">90B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Karma</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '65%', '--d': '120ms' }} />
              </span>
              <span className="gb__v">65B</span>
            </div>
            <div className="gb">
              <span className="gb__k">Prana</span>
              <span className="gb__t">
                <span className="gb__f" style={{ '--w': '100%', '--d': '240ms' }} />
              </span>
              <span className="gb__v">100B</span>
            </div>
          </div>
          <details className="more">
            <summary>
              <i />
              What changes
            </summary>
            <div className="more__b">
              <p>
                Kriya transfers policy across embodiments with dexterous multi-stage manipulation; Karma reasons at simulation depth over rare events; Prana runs dense omni-perception on the flagship Karma core and distils back into lightweight action heads. Capability compounds across units
                <em>shipped</em>
                , not units trained.
              </p>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
  {/* 04 */}
  <section className="chapter dark" id="r4">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>04</b>
            Spatial memory
          </p>
          <h2 className="h2 bal open__h">
            Where becomes an index
            <br />
            into what happened there.
          </h2>
        </div>
        <div>
          <p className="open__l">Objects, events and learnt bounds written into one persistent map frame.</p>
        </div>
      </div>
      <div className="grid g2" style={{ alignItems: 'center' }}>
        <div className="rv">
          <div className="viz mm" data-memmap role="img" aria-label="A robot traversing a three-room floor plan. As it reaches a place it recalls what is stored there — object locations, past events, and learnt safety bounds along the walls.">
            <svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid meet">
              <rect className="mm__floor" x="16" y="40" width="488" height="228" rx="10" />
              <path className="mm__wall" d="M212 40 V150 M212 196 V268" />
              <path className="mm__wall" d="M350 40 V88 M350 136 V268" />
              <text className="mm__room" x="30" y="60">Room A</text>
              <text className="mm__room" x="226" y="60">Room B</text>
              <text className="mm__room" x="366" y="60">Room C</text>
              <line className="mm__bound" data-bound="0" x1="98" y1="52" x2="198" y2="52" />
              <line className="mm__bound" data-bound="1" x1="296" y1="52" x2="340" y2="52" />
              <line className="mm__bound" data-bound="2" x1="436" y1="52" x2="490" y2="52" />
              <line className="mm__bound" data-bound="3" x1="30" y1="256" x2="118" y2="256" />
              <line className="mm__bound" data-bound="4" x1="226" y1="256" x2="300" y2="256" />
              <polygon className="mm__route" points="60,214 152,236 188,192 240,176 300,152 340,118 406,108 462,148 456,236 352,246 250,240 190,198 134,164 92,118 52,140" />
              <g className="mm__it mm__it--obj" data-item="o0" transform="translate(96,96)">
                <circle className="mm__ping" r="9" />
                <rect className="mm__mark" x="-7" y="-7" width="14" height="14" rx="3" />
                <text className="mm__lb" x="0" y="-16" textAnchor="middle">Tray</text>
              </g>
              <g className="mm__it mm__it--obj" data-item="o1" transform="translate(272,214)">
                <circle className="mm__ping" r="9" />
                <rect className="mm__mark" x="-7" y="-7" width="14" height="14" rx="3" />
                <text className="mm__lb" x="0" y="-16" textAnchor="middle">Cup</text>
              </g>
              <g className="mm__it mm__it--obj" data-item="o2" transform="translate(438,196)">
                <circle className="mm__ping" r="9" />
                <rect className="mm__mark" x="-7" y="-7" width="14" height="14" rx="3" />
                <text className="mm__lb" x="0" y="-16" textAnchor="middle">Crate</text>
              </g>
              <g className="mm__it mm__it--ev" data-item="e0" transform="translate(300,146)">
                <circle className="mm__ping" r="9" />
                <circle className="mm__mark" r="7" />
                <text className="mm__lb" x="0" y="-16" textAnchor="middle">Grasp slipped</text>
              </g>
              <g className="mm__it mm__it--ev" data-item="e1" transform="translate(196,176)">
                <circle className="mm__ping" r="9" />
                <circle className="mm__mark" r="7" />
                <text className="mm__lb" x="0" y="-16" textAnchor="middle">People cross</text>
              </g>
              <g className="mm__it mm__it--ev" data-item="e2" transform="translate(356,108)">
                <circle className="mm__ping" r="9" />
                <circle className="mm__mark" r="7" />
                <text className="mm__lb" x="0" y="-16" textAnchor="middle">Contested</text>
              </g>
              <g className="mm__bot" data-bot>
                <circle className="mm__botglow" r="15" />
                <circle className="mm__botbody" r="7.5" />
                <path className="mm__botdir" d="M0 -13 L4.5 -5 L-4.5 -5 Z" />
              </g>
              <text className="mm__st" data-status x="16" y="26">Traversing &mdash; no recall</text>
              <text className="mm__ct" x="504" y="26" textAnchor="end">
                Map entries
                <tspan data-count>0</tspan>
              </text>
            </svg>
          </div>
          <div className="mm__k">
            <i>
              <b className="mm__ko" />
              Objects
            </i>
            <i>
              <b className="mm__ke" />
              Events
            </i>
            <i>
              <b className="mm__kb" />
              Learnt bounds
            </i>
          </div>
        </div>
        <div className="rv" style={{ transitionDelay: '.08s' }}>
          <p className="lede" style={{ color: 'var(--fg)', maxWidth: '34ch' }}>&ldquo;Bring the tray&rdquo; is not a perception problem when the object is out of view. It is retrieval.</p>
          <details className="more">
            <summary>
              <i />
              What the map carries
            </summary>
            <div className="more__b">
              <ul>
                <li>
                  <strong>Objects as persistent memory</strong>
                  &mdash; short-term entries decay with observation; long-term entries persist and are corrected on contradiction, so a moved object updates rather than duplicates.
                </li>
                <li>
                  <strong>Behaviour and time</strong>
                  &mdash; not only what is where, but what happens where. A cell is traversable
                  <em>and</em>
                  historically contested at shift change.
                </li>
                <li>
                  <strong>Retrieval</strong>
                  &mdash; image geolocation returns where a scene was seen; run in reverse, it returns what episodes were recorded here and what has worked before. This transfers across machines, so a room one robot has never entered may be a place the fleet already knows.
                </li>
                <li>
                  <strong>Learnt safety bounds</strong>
                  &mdash; geofences are commissioned by hand today. Here they are revised continuously from observed traffic, near-misses and human occupancy. Localisation confidence is itself a safety signal: drift means slow, stop, re-localise.
                </li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
  {/* 05 */}
  <section className="chapter" id="r5">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>05</b>
            Active research
          </p>
          <h2 className="h2 bal open__h">Four programmes, already running.</h2>
        </div>
        <div>
          <p className="open__l">Not a roadmap. Models in training, measured against live deployment data.</p>
        </div>
      </div>
      <div className="grid g4">
        <div className="card card--h rv" style={{ transitionDelay: '0.00s' }}>
          {/* <div class="shot"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVCIykX0WfKULGG0KVLeefCdsjESE_sDVnreUGZLqrFC_sOH4jCqE7dUDArARm6fx-qNt1C_Z-N_J9jZZdFWCg2zxJH29NweCu6sVZbej15xwwnJHnvtuQbxuXy_M2BA1Tw9CuUrsMFsr47rnrkpKPTy2wYnT7DVNL_cl14VU35JZIcMPUbg5lBkarF2PghBOjmeQOk5zobJcHFF-gdPEQ55q8suNcmGCyaLFES9Xe7YhbHm_9ynXu" alt="Training in imagination" loading="lazy" decoding="async"></div> */}
          <div className="shot">
            <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/taining_in_imagination.jpg?v=1786523169" alt="Training in imagination" loading="lazy" decoding="async" />
          </div>
          <span className="pill pill--i" style={{ marginTop: '15px' }}>In build</span>
          <h3 className="h3" style={{ marginTop: '12px' }}>Training in imagination</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Policies train against imagined consequences, not replayed logs.</p>
          <details className="more">
            <summary>
              <i />
              Detail
            </summary>
            <div className="more__b">
              <p>Karma generates action-conditioned rollouts &mdash; future frames and actions decoded in one forward process. Rare events are sampled deliberately instead of waited for: slip, occlusion, near-collision, recovery. Every rollout is physics-checked before it reaches the trainer.</p>
            </div>
          </details>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.07s' }}>
          {/* <div class="shot"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6KK-dJh0nuSPGJ6UDj8osviOknFNJeezFgOAW4CN5Rr6Due1_aBfLUXL-sxA1aAT6aHiZ36WlBwzfknEXiroc9mmDumUfgB_tFW2guc0tLf9MZe_VDTxWYUYJBjn2qIwwPDxfZPcGS4SN51QdHKdNHwYZOIOmsAgTB4o__VFR44RHojOGW8NjenfRAi122WsvZUMKL136oQMwvpBsESAt1-O82shcYxTa8TLmB-GQvuJNtuiaTb-g" alt="Web-scale egocentric learning" loading="lazy" decoding="async"></div> */}
          <div className="shot">
            <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/web_scale_egocentric_learning.jpg?v=1786523170" alt="Web-scale egocentric learning" loading="lazy" decoding="async" />
          </div>
          <span className="pill pill--i" style={{ marginTop: '15px' }}>In training</span>
          <h3 className="h3" style={{ marginTop: '12px' }}>Web-scale egocentric learning</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Contact events recovered from web video. No annotation.</p>
          <details className="more">
            <summary>
              <i />
              Detail
            </summary>
            <div className="more__b">
              <p>Hand pose, contact events and task boundaries are recovered automatically &mdash; no wrist markers. Recovered action units carry embodiment-agnostic behaviour into the shared trunk, so pretraining scales past what any fleet can record.</p>
            </div>
          </details>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.14s' }}>
          {/* <div class="shot"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP4liZJmok0eBQ5eQ3b9KbvjzTxG3seJVmE-fiVo3nDJdnqL2xLoy21B0OsAi_UPosW033n0Yx7972gEoNNqJsYsYvXln-PkTmb1MwrSnpsoxqwLPWAWCnmTGZAQ2tKPO6L6ADLpXiHJ-4M4Jvm0-vlfUsoT-usz5TY3aVhiNikU89fN-92kfPg3paLIdM1yjpLSGcvNKL3TBy0pIHtOXTtVTZYqEmLyNvJId1-grxvB9nzxd833vP" alt="Minimal teleoperation" loading="lazy" decoding="async"></div> */}
          <div className="shot">
            <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/minimal_teleoperation.jpg?v=1786523170" alt="Minimal teleoperation" loading="lazy" decoding="async" />
          </div>
          <span className="pill pill--i" style={{ marginTop: '15px' }}>In use</span>
          <h3 className="h3" style={{ marginTop: '12px' }}>Minimal teleoperation</h3>
          <p className="sm" style={{ marginTop: '8px' }}>A handful of demos calibrate. The policy generalises the rest.</p>
          <details className="more">
            <summary>
              <i />
              Detail
            </summary>
            <div className="more__b">
              <p>Teleoperation is the most expensive data robotics has, so it isn&rsquo;t spent on volume. Every operator intervention is logged as a preference signal &mdash; a labelled failure, not merely a rescue.</p>
            </div>
          </details>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.21s' }}>
          {/* <div class="shot"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVCIykX0WfKULGG0KVLeefCdsjESE_sDVnreUGZLqrFC_sOH4jCqE7dUDArARm6fx-qNt1C_Z-N_J9jZZdFWCg2zxJH29NweCu6sVZbej15xwwnJHnvtuQbxuXy_M2BA1Tw9CuUrsMFsr47rnrkpKPTy2wYnT7DVNL_cl14VU35JZIcMPUbg5lBkarF2PghBOjmeQOk5zobJcHFF-gdPEQ55q8suNcmGCyaLFES9Xe7YhbHm_9ynXu" alt="Emergent behaviour" loading="lazy" decoding="async"></div> */}
          <div className="shot">
            <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/emergent_behaviour.jpg?v=1786523349" alt="Emergent behaviour" loading="lazy" decoding="async" />
          </div>
          <span className="pill pill--i" style={{ marginTop: '15px' }}>Measured</span>
          <h3 className="h3" style={{ marginTop: '12px' }}>Emergent behaviour</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Zero-shot transfer, treated as a measurement not an anecdote.</p>
          <details className="more">
            <summary>
              <i />
              Detail
            </summary>
            <div className="more__b">
              <p>Zero-shot instruction following, reactive error recovery and cross-embodiment transfer appear without task-specific training, because all three are aligned in one trunk. Held-out benchmarks over unseen objects, unseen goal geometries and perturbed scenes &mdash; a capability counts only when it survives out of distribution.</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
</main>
    </div>
  );
}
