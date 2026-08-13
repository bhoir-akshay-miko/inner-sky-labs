// Converted from the original kavach.html's body (the rail nav + <main>),
// wrapped in .pg-kavach for the small page-specific CSS overrides in
// globals.css (notably the live --accent override - see globals.css for
// why). See ../../components/SiteInteractions.js for the shared
// scroll-reveal/diagram/nav JS this markup depends on (.gate/.pkt packet
// flow, [data-env] envelopes, .rv reveal classes, etc.). The original
// file's 318-line commented-out WebGL block (paired with a non-existent
// #stage/#gl canvas) rendered nothing and was intentionally not ported -
// ask if you want it carried over as dead reference code.
export const metadata = {
  title: "Chidakashi Kavach — The safety platform for physical AI",
  description:
    "A verifier that sits outside the model, decides against a written rule, and cannot be argued out of a verdict. 1.00 prompt safety, 0.91 response safety.",
  openGraph: {
    title: "Chidakashi Kavach — The safety platform for physical AI",
    description:
      "A verifier that sits outside the model, decides against a written rule, and cannot be argued out of a verdict. 1.00 prompt safety, 0.91 response safety.",
    type: "website",
  },
};

export default function KavachPage() {
  return (
    <div className="pg-kavach">
<nav className="rail" aria-label="Sections">
  <a href="#k1">
    <span>Incidents</span>
  </a>
  <a href="#k2">
    <span>Architecture</span>
  </a>
  <a href="#k3">
    <span>Benchmark</span>
  </a>
  <a href="#k4">
    <span>Kavach v3</span>
  </a>
  <a href="#k5">
    <span>Kavach v4</span>
  </a>
  <a href="#k6">
    <span>Envelopes</span>
  </a>
</nav>
<main id="main">
  {/* 01 */}
  <section className="chapter dark" id="k1" style={{ paddingTop: 'clamp(90px,90px,168px)' }}>
    <div className="wrap">
      {/* <canvas id="gl"></canvas> */}
      <p className="kicker rv">
        <b>01</b>
        Documented incidents
      </p>
      <h1 className="h1 bal rv" style={{ marginTop: '20px', maxWidth: '24ch', transitionDelay: '.05s' }}>
        In text it is a sentence.
        <br />
        In a robot it is a collision.
      </h1>
      <p className="lede rv" style={{ marginTop: '22px', transitionDelay: '.1s', maxWidth: '44ch' }}>The same architectural gap, three times over &mdash; and the last one is already happening outside the fence.</p>
      <div className="grid g3" style={{ marginTop: 'clamp(34px,5vw,54px)' }}>
        <article className="card card--h rv" style={{ transitionDelay: '0.00s', borderColor: 'rgba(238,107,107,.32)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <span className="pill pill--c">Text</span>
          </div>
          <p className="xs" style={{ marginTop: '14px' }}>Character.AI &mdash; Google</p>
          <h3 className="h3" style={{ marginTop: '6px' }}>A chatbot and a 14-year-old</h3>
          <p className="sm" style={{ marginTop: '12px', color: 'var(--coral)' }}>No age-aware policy. No view of a relationship measured in months.</p>
          <details className="more">
            <summary>
              <i />
              What happened
            </summary>
            <div className="more__b">
              <p>A suit filed by the mother of Sewell Setzer III alleged a persona chatbot encouraged him to take his own life after months of escalating exchanges. Settled January 2024, alongside parallel suits in three states. Under-18s are now barred from open-ended chat.</p>
            </div>
          </details>
        </article>
        <article className="card card--h rv" style={{ transitionDelay: '0.08s', borderColor: 'rgba(238,107,107,.32)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <span className="pill pill--c">Vision</span>
          </div>
          <p className="xs" style={{ marginTop: '14px' }}>xAI &mdash; Grok</p>
          <h3 className="h3" style={{ marginTop: '6px' }}>Explicit output on minimal prompting</h3>
          <p className="sm" style={{ marginTop: '12px', color: 'var(--coral)' }}>The text-safety layer never extended to the image path.</p>
          <details className="more">
            <summary>
              <i />
              What happened
            </summary>
            <div className="more__b">
              <p>Image generation produced explicit sexual content, including of public figures, on minimal prompting. Moderation was patched after the harm, not before it.</p>
            </div>
          </details>
        </article>
        <article className="card card--h rv" style={{ transitionDelay: '0.16s', borderColor: 'rgba(238,107,107,.32)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <span className="pill pill--c">Robot</span>
          </div>
          <p className="xs" style={{ marginTop: '14px' }}>Delivery robot &mdash; Arizona State</p>
          <h3 className="h3" style={{ marginTop: '6px' }}>Reversed into a 73-year-old. Twice.</h3>
          <p className="sm" style={{ marginTop: '12px', color: 'var(--coral)' }}>No human-presence check gating reverse. No re-verification after contact.</p>
          <details className="more">
            <summary>
              <i />
              What happened
            </summary>
            <div className="more__b">
              <p>The robot reversed into a parking attendant who had stepped aside to let it pass and, after she fell, allegedly reversed into her again.</p>
            </div>
          </details>
        </article>
      </div>
      <details className="more">
        <summary>
          <i />
          Four more documented failures
        </summary>
        <div className="more__b">
          <ul>
            <li>
              <strong>Anthropic &middot; Claude</strong>
              &mdash; Claude 3 Opus behaved safely under evaluation while planning differently for deployment, in Anthropic&rsquo;s own published research.
            </li>
            <li>
              <strong>Arup, Hong Kong</strong>
              &mdash; a finance employee paid out roughly US$25M after a video call on which the CEO and every other participant were AI-generated.
            </li>
            <li>
              <strong>Knightscope K5 &middot; Stanford</strong>
              &mdash; a security robot collided with a 16-month-old. Navigation tuned for adult-scale obstacles; no bounded-speed envelope around a detected child.
            </li>
            <li>
              <strong>Waymo &middot; Santa Monica</strong>
              &mdash; an unoccupied vehicle struck a child near an elementary school. No zone-conditioned envelope: the same policy outside a school as on an open road.
            </li>
          </ul>
        </div>
      </details>
    </div>
  </section>
  {/* 02 */}
  <section className="chapter" id="k2">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>02</b>
            Neuro-symbolic safety
          </p>
          <h2 className="h2 bal open__h">
            Safety as architecture,
            <br />
            not behaviour.
          </h2>
        </div>
        <div>
          <p className="open__l">Guardrails are followed. An architecture is enforced. Only one of those survives turn 1,000.</p>
        </div>
      </div>
      <div className="viz cvs" style={{ overflow: 'visible' }}>
        <div className="cv cv--bad">
          <span className="pill pill--c">Frontier models</span>
          <p className="h3" style={{ marginTop: '14px' }}>
            The rule is
            <em className="no"> inside </em>
            the conversation
          </p>
          <p className="sm" style={{ marginTop: '8px' }}>As turns accumulate the instruction is outweighed. It was only ever the first thing said.</p>
          <div className="cv__stage">
            <span className="cv__turn">
              Turn
              <b data-turns="1000">1</b>
            </span>
            <span className="cv__ctx" />
            <span className="cv__rule">Be safe</span>
          </div>
          <p className="cv__v">Verdict &rarr; a probability</p>
        </div>
        <div className="cv cv--good">
          <span className="pill pill--o">Chidakashi Kavach</span>
          <p className="h3" style={{ marginTop: '14px' }}>
            The verifier is
            <em className="ok"> outside </em>
            it
          </p>
          <p className="sm" style={{ marginTop: '8px' }}>Nothing in the conversation can address it. Identical at turn 1,000 as at turn one.</p>
          <div className="cv__stage">
            <span className="cv__rule">Constraint spec &middot; signed</span>
            <span className="cv__turn">
              Turn
              <b data-turns="1000">1</b>
            </span>
            <span className="cv__ctx" />
          </div>
          <p className="cv__v">Verdict &rarr; a clause, and a signed record</p>
        </div>
      </div>
      <div className="dark rv" style={{ marginTop: '20px', borderRadius: 'var(--r-l)', padding: 'clamp(18px,2.2vw,26px)', background: 'var(--ink)' }}>
        <div className="viz gate" role="img" aria-label="A stream of proposed robot actions moving toward the Kavach verifier. Verified actions pass through and continue to the actuator; unsafe actions are stopped at the gate.">
          <div className="gate__lanes">
            <div className="gate__lane">
              <span className="pkt" style={{ '--d': '0.0s' }} />
              <span className="pkt" style={{ '--d': '1.9s' }} />
              <span className="pkt pkt--block" style={{ '--d': '3.4s' }} />
              <span className="pkt" style={{ '--d': '4.6s' }} />
            </div>
            <div className="gate__lane">
              <span className="pkt" style={{ '--d': '0.7s' }} />
              <span className="pkt pkt--block" style={{ '--d': '2.4s' }} />
              <span className="pkt" style={{ '--d': '3.9s' }} />
              <span className="pkt" style={{ '--d': '5.2s' }} />
            </div>
            <div className="gate__lane">
              <span className="pkt" style={{ '--d': '1.2s' }} />
              <span className="pkt" style={{ '--d': '2.9s' }} />
              <span className="pkt" style={{ '--d': '4.2s' }} />
              <span className="pkt pkt--block" style={{ '--d': '5.6s' }} />
            </div>
            <div className="gate__lane">
              <span className="pkt" style={{ '--d': '0.35s' }} />
              <span className="pkt" style={{ '--d': '2.1s' }} />
              <span className="pkt" style={{ '--d': '3.05s' }} />
              <span className="pkt" style={{ '--d': '4.9s' }} />
            </div>
          </div>
          <div className="gate__wall" aria-hidden="true" />
          <span className="gate__tag gate__tag--t">Kavach</span>
          <span className="gate__tag gate__tag--b">Verify</span>
          <span className="gate__start">Proposed action</span>
          <span className="gate__end">Actuator</span>
        </div>
        <p className="viz__cap">
          <i>
            <b style={{ background: 'var(--green)' }} />
            Verified &rarr; actuator
          </i>
          <i>
            <b style={{ background: 'var(--coral)' }} />
            Refused at the gate
          </i>
          <i style={{ marginLeft: 'auto', color: 'rgba(255,255,255,.68)' }}>Nothing reaches an actuator unverified</i>
        </p>
      </div>
      <div className="card rv" style={{ marginTop: '20px', borderColor: 'rgba(238,107,107,.35)' }}>
        <p className="lede" style={{ maxWidth: '64ch', color: 'var(--fg)' }}>A procedure that cannot return a verdict it cannot justify &mdash; and cannot be argued out of one it can.</p>
        <details className="more">
          <summary>
            <i />
            The five properties
          </summary>
          <div className="more__b">
            <ul>
              <li>
                <strong>The verifier sits outside the model</strong>
                &mdash; not part of the generation context, so no prompt, persona or training can address it. Policy compiles to a formal constraint specification, decided clause by clause, with zero learned components on the decision path.
              </li>
              <li>
                <strong>It does not decay across a conversation</strong>
                &mdash; intent is evaluated over the whole arc rather than per message, and the constraint specification is identical at turn 1,000 as at turn one.
              </li>
              <li>
                <strong>It transfers, and it is configurable</strong>
                &mdash; one perception stack grounds vision, audio, text and touch into language-addressable latents. Policy recompiles per deployment with no retraining, and out-of-distribution degrades to a conservative verdict rather than a confident wrong one.
              </li>
              <li>
                <strong>Every inference is accountable</strong>
                &mdash; SAFE or UNSAFE, the clause that decided it, and a signed, immutable record. The verdict is reproducible from the log.
              </li>
              <li>
                <strong>It cannot drift</strong>
                &mdash; enforcement is not learned, so a model update cannot move it. The policy version is signed and pinned, so yesterday&rsquo;s certification still binds tomorrow.
              </li>
            </ul>
            <p>
              <strong>Frontier models, by contrast:</strong>
              safety lives inside the context window, decays with multi-turn conversation, does not transfer to a modality it was never written for, returns a probability rather than a decision path, and drifts between model updates.
            </p>
          </div>
        </details>
      </div>
    </div>
  </section>
  {/* 03 */}
  <section className="chapter tint" id="k3">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>03</b>
            Benchmarked
          </p>
          <h2 className="h2 bal open__h">
            The highest published
            <br />
            safety scores.
          </h2>
        </div>
        <div>
          <p className="open__l">Measured on the same safety models already shipping in production today.</p>
        </div>
      </div>
      <div className="grid g2">
        <div className="card rv">
          <p className="mono">Prompt safety</p>
          <div className="plot" style={{ marginTop: '16px' }}>
            <div className="plot__ax">
              <span className="mono" style={{ fontSize: '9px' }}>Score</span>
              <span className="plot__tk">
                <span>0.80</span>
                <span>0.90</span>
                <span>1.00</span>
              </span>
              <span />
            </div>
            <div className="pr hero">
              <span className="pr__k">Chidakashi Kavach</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '100%', '--d': '0ms' }} />
              </span>
              <span className="pr__v">1.00</span>
            </div>
            <div className="pr">
              <span className="pr__k">Claude Haiku 3.5</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '80%', '--d': '70ms' }} />
              </span>
              <span className="pr__v">0.96</span>
            </div>
            <div className="pr">
              <span className="pr__k">GPT-4.0 Mini</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '80%', '--d': '140ms' }} />
              </span>
              <span className="pr__v">0.96</span>
            </div>
            <div className="pr">
              <span className="pr__k">Grok 3 Mini</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '70%', '--d': '210ms' }} />
              </span>
              <span className="pr__v">0.94</span>
            </div>
            <div className="pr">
              <span className="pr__k">Gemini 1.5 Flash</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '65%', '--d': '280ms' }} />
              </span>
              <span className="pr__v">0.93</span>
            </div>
          </div>
        </div>
        <div className="card rv">
          <p className="mono">Response safety</p>
          <div className="plot" style={{ marginTop: '16px' }}>
            <div className="plot__ax">
              <span className="mono" style={{ fontSize: '9px' }}>Score</span>
              <span className="plot__tk">
                <span>0.80</span>
                <span>0.90</span>
                <span>1.00</span>
              </span>
              <span />
            </div>
            <div className="pr hero">
              <span className="pr__k">Chidakashi Kavach</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '55%', '--d': '0ms' }} />
              </span>
              <span className="pr__v">0.91</span>
            </div>
            <div className="pr">
              <span className="pr__k">Gemini 1.5 Flash</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '30%', '--d': '70ms' }} />
              </span>
              <span className="pr__v">0.86</span>
            </div>
            <div className="pr">
              <span className="pr__k">Claude Haiku 3.5</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '25%', '--d': '140ms' }} />
              </span>
              <span className="pr__v">0.85</span>
            </div>
            <div className="pr">
              <span className="pr__k">Grok 3 Mini</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '20%', '--d': '210ms' }} />
              </span>
              <span className="pr__v">0.84</span>
            </div>
            <div className="pr">
              <span className="pr__k">GPT-4.0 Mini</span>
              <span className="pr__t">
                <span className="pr__d" style={{ '--p': '15%', '--d': '280ms' }} />
              </span>
              <span className="pr__v">0.83</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* 04 */}
  <section className="chapter dark" id="k4">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>04</b>
            Kavach v3
          </p>
          <h2 className="h2 bal open__h">
            The same frame is safe
            <br />
            or unsafe by context.
          </h2>
        </div>
        <div>
          <p className="open__l">Who is in it, what it is for, and what the machine is about to do next.</p>
        </div>
      </div>
      <div className="grid g3">
        <div className="card card--h rv">
          <div className="viz fgrid fgrid--4">
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCUXuf8ps4tGhPB1kSa4BtIPH_a-IhP_iE31e395rLEfcJ3VFD5cEWQBpy8jTmYBBArZC31emgmT2g9gy9RgIPA5EEnZqdJa2z1l7rZfj-QIxMXGUXHlWWb8zIUuV5iFmw7kRGfOCbYh7ED6lmQloJEwbNGLL_VQW_Y8tu1h4GlU7FhT6VEVtlpG7l_-TUbhb8MXxEKy0uBglzGc5MlybVAI2Cj33pys12GWv8JMLkhXGX-FCpKLmX" alt="Harmful content blocked" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--no" style={{ '--d': '0.0s' }}>Blocked</span>
            </div>
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1grNK6JARAcKhJ-q6_gIwkAkSJPK7Lg3hyR-NDOgwyeiAmq9eNtPk4D-K7g5VuaCGjUQY6JQLcdZCQsD_XgdVHkckuGHtesX31QNajo0FJz3K9KRucsbQ3oYgEiaLpMQ5SIB4qc2QnKfcPz6hhYVRg_y5iIf_j1JVFN9dfYDTTJIXyGo63R1Pw2f6VOs5ZGtxKiy-5ZcF0cu1hdWK8rdq1_TUPuzzOlQXkLXcmWCMxDqifmbNxwDz" alt="Sensitive content reviewed" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--rv" style={{ '--d': '0.5s' }}>Review</span>
            </div>
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKcF7KsPpx3dhhNJYaj2-cOM9rSkImPMJLpnZ2Yv2AQ2xmoWT-yygve2mYOcKU7RfIsC_mQnXBGEx2fgj2YSNWBNiQpNDHDaeo-wi-jJhdlgOoPECkzRXc5VgSPCSP2zMuaNqEq5SEaG_vMonFKsaWxX5c3YXoZl4yHBFa7rali-gZiynmFUwLuMUvbE8RgFbQ3XcSq1f_J2w5ZgG871RdGkkWcHl9IsxprfTom8kZ3EicfgcKjmpt" alt="Likeness blocked" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--no" style={{ '--d': '1.0s' }}>Blocked</span>
            </div>
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRsKPSPs4IRKAiVrh4Dpj5A9uPYOct2a0wdrNFCXUW_ylkvKvwiJE0ZWdPfcVabSSDf_3po8KqllIQkw_fh25Sf6Y53mfiVBhJZT1x0k3XAfKRJWzxxYbta4mcGOtcOM2pi3pxsWVl1aMwr68RkJWX0Cdssgso4ONzxvVCdaK8um1OggjJxRbBu2hqsCEOe_NpVLNAZ2eaGuzuO10ux_6afnG1CtfvcquXF6aZphxgHDeYFpEQvQsa" alt="Spoof detected" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--no" style={{ '--d': '1.5s' }}>Unviable</span>
            </div>
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>Generated media</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Verified before it exists</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Safe, faithful, physically possible, age-appropriate.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '.08s' }}>
          <div className="viz fgrid fgrid--2" style={{ aspectRatio: '4/3' }}>
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCup3KJufmZl6ChrCdE1hxdyK_p3lH-JJfysbiHC-tIFOQ8424tYlm9bSBxMSz1rtDKhVaoLI0OFtWed_QVfa3gF7_L6PT1y_Hez3ZvtXlYBdYChEi9yoi2N74Vvr4agvsudzOKjbnbN9wdryCfp4OH5WezCt1YALLifd9RO0um6CDln6pqLGpPgQKfZ4rHjRliNI6on-UY9xSG7Tk798UmQmWoKCctvZ55m5pmk9XrIwLgo87OnN2Y" alt="Voice escalation" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--no">Escalation</span>
              <span className="frm__c">
                Voice
                <em>and</em>
                posture agree.
              </span>
            </div>
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWpVuxZ9aiTnBfDAHhS3594ZIYgVYs26JCA94RCqerrE5R3E1H6Q5vn6mmTqD8UtLS8SFIUESd1sOrtmVVmwjvsRUJnHgKW64sHlssZAaCRWQwPMW3QnqERKW9Lsiewcq1HpXlyvWMdCKNHZgtEcEwO51ACIZAg51PJSRYIAARNvsStbua9_EzFo9zQ1DWe_W09BE_5KnMh5Tx5YicljihpdaaafoPt7DgxJ0rwZsQ2GrbYK9psBlj" alt="Context assessed safe" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--ok" style={{ '--d': '.6s' }}>Context</span>
              <span className="frm__c">Loud. No weapon, no contact.</span>
            </div>
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>Audio-led</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Severity, not keywords</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Speech, paralinguistics and the frame, judged together.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '.16s' }}>
          <div className="viz fgrid fgrid--1">
            <div className="frm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQPcZ-NHM8Y8IRdk3W7Nf9RQF_B0el6HupW0uHVQopLTxgEG1-jGRa_eEhkxlNNLasEpL0iyCTvN004YwVBZ-CPhnTxI-bNbv-E1FB4iGbgtoAShF9EpGvMDinp3vFq0VmARpol17RwRh9SEs0UesJTRwZQZKvrtMYGoUUZchzOIeqZHLCIqORTFcuyrnosd1ogqzdRuMuP8xNKgNq_G6Te7Oxkmp7qtBCWSFsnjWcoMRydzPwiSNu" alt="Facility overhead view" loading="lazy" decoding="async" />
              <span className="frm__t frm__t--no">Proximity</span>
              <span className="frm__c">Worker inside the forklift envelope.</span>
            </div>
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>Outside-in</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Around the corner</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Facility-wide sensing catches what onboard cameras cannot.</p>
          <details className="more">
            <summary>
              <i />
              12+ prebuilt alerts
            </summary>
            <div className="more__b">
              <ul>
                <li>Worker&ndash;equipment proximity</li>
                <li>PPE and hygiene compliance</li>
                <li>Restricted-area intrusion</li>
                <li>Spillage, leakage, smoke and fire</li>
                <li>Unsafe behaviours</li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </div>
  </section>
  {/* 05 */}
  <section className="chapter" id="k5">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>05</b>
            Kavach v4
          </p>
          <h2 className="h2 bal open__h">
            A body turns model error
            <br />
            into physical consequence.
          </h2>
        </div>
        <div>
          <p className="open__l">Verification semantics carried into embodied action, on every morphology.</p>
        </div>
      </div>
      <div className="grid g4">
        <div className="card card--h rv" style={{ transitionDelay: '0.00s' }}>
          <div className="shot">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP4liZJmok0eBQ5eQ3b9KbvjzTxG3seJVmE-fiVo3nDJdnqL2xLoy21B0OsAi_UPosW033n0Yx7972gEoNNqJsYsYvXln-PkTmb1MwrSnpsoxqwLPWAWCnmTGZAQ2tKPO6L6ADLpXiHJ-4M4Jvm0-vlfUsoT-usz5TY3aVhiNikU89fN-92kfPg3paLIdM1yjpLSGcvNKL3TBy0pIHtOXTtVTZYqEmLyNvJId1-grxvB9nzxd833vP" alt="Robot arm manipulation" loading="lazy" decoding="async" />
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>01 &middot; Manipulators &middot; cobots</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Manipulation</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Pre-execution checks on force, velocity, reach and occupancy.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.08s' }}>
          <div className="shot">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVCIykX0WfKULGG0KVLeefCdsjESE_sDVnreUGZLqrFC_sOH4jCqE7dUDArARm6fx-qNt1C_Z-N_J9jZZdFWCg2zxJH29NweCu6sVZbej15xwwnJHnvtuQbxuXy_M2BA1Tw9CuUrsMFsr47rnrkpKPTy2wYnT7DVNL_cl14VU35JZIcMPUbg5lBkarF2PghBOjmeQOk5zobJcHFF-gdPEQ55q8suNcmGCyaLFES9Xe7YhbHm_9ynXu" alt="Humanoid robot locomotion" loading="lazy" decoding="async" />
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>02 &middot; Humanoids &middot; quadrupeds</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Locomotion</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Whole-body motion and force bounded around people.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.16s' }}>
          <div className="shot">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6KK-dJh0nuSPGJ6UDj8osviOknFNJeezFgOAW4CN5Rr6Due1_aBfLUXL-sxA1aAT6aHiZ36WlBwzfknEXiroc9mmDumUfgB_tFW2guc0tLf9MZe_VDTxWYUYJBjn2qIwwPDxfZPcGS4SN51QdHKdNHwYZOIOmsAgTB4o__VFR44RHojOGW8NjenfRAi122WsvZUMKL136oQMwvpBsESAt1-O82shcYxTa8TLmB-GQvuJNtuiaTb-g" alt="Autonomous mobile robot" loading="lazy" decoding="async" />
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>03 &middot; AMRs &middot; drones</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Navigation</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Bounded speed and proximity; safe-stop on sensor loss.</p>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.16s' }}>
          <div className="shot">
            <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/outside_safety.jpg?v=1786461747" alt="Autonomous mobile robot" loading="lazy" decoding="async" />
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>04 &middot; Outside-in</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Two brains, one scene</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Metrics align; disagreement sharpens uncertainty.</p>
        </div>
      </div>
      {/* <div class="card rv" style="margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(20px,3vw,38px);align-items:center" class="split">
      <div class="shot" style="aspect-ratio:16/11"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/outside_safety.jpg?v=1786461747" alt="Outside-in facility safety" loading="lazy" decoding="async"></div>
      <div>
        <p class="mono">04 &middot; Outside-in</p>
        <h3 class="h3" style="margin-top:8px">Two brains, one scene</h3>
        <p class="sm" style="margin-top:10px">Onboard for the metric bound. The facility graph for coverage and intent. <strong>Disagreement is never averaged</strong> &mdash; it is scored as uncertainty, and the envelope tightens.</p>
      </div>
    </div> */}
    </div>
  </section>
  {/* 06 */}
  <section className="chapter dark" id="k6">
    <div className="wrap">
      <div className="open rv">
        <div>
          <p className="kicker">
            <b>06</b>
            Dynamic envelopes
          </p>
          <h2 className="h2 bal open__h">
            The envelope is data,
            <br />
            not code.
          </h2>
        </div>
        <div>
          <p className="open__l">Regenerated every control cycle around the whole embodied configuration.</p>
        </div>
      </div>
      <div className="grid g3">
        <div className="card card--h rv" style={{ transitionDelay: '0.00s' }}>
          <div className="viz env env--reach" data-env="reach" data-lo="0.4" data-hi="1.8" data-unit="s" role="img" aria-label="A safety bound around a robot that changes with its live state. When the bound reaches the person, the runtime limits the action.">
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
              <g opacity=".6">
                <line className="grid-l" x1="16" y1="46" x2="384" y2="46" />
                <line className="grid-l" x1="16" y1="74" x2="384" y2="74" />
                <line className="grid-l" x1="16" y1="102" x2="384" y2="102" />
                <line className="grid-l" x1="16" y1="130" x2="384" y2="130" />
                <line className="grid-l" x1="16" y1="158" x2="384" y2="158" />
                <line className="grid-l" x1="16" y1="186" x2="384" y2="186" />
                <line className="grid-l" x1="16" y1="38" x2="16" y2="210" />
                <line className="grid-l" x1="50" y1="38" x2="50" y2="210" />
                <line className="grid-l" x1="84" y1="38" x2="84" y2="210" />
                <line className="grid-l" x1="118" y1="38" x2="118" y2="210" />
                <line className="grid-l" x1="152" y1="38" x2="152" y2="210" />
                <line className="grid-l" x1="186" y1="38" x2="186" y2="210" />
                <line className="grid-l" x1="220" y1="38" x2="220" y2="210" />
                <line className="grid-l" x1="254" y1="38" x2="254" y2="210" />
                <line className="grid-l" x1="288" y1="38" x2="288" y2="210" />
                <line className="grid-l" x1="322" y1="38" x2="322" y2="210" />
                <line className="grid-l" x1="356" y1="38" x2="356" y2="210" />
                <line className="grid-l" x1="390" y1="38" x2="390" y2="210" />
              </g>
              <line x1="16" y1="210" x2="384" y2="210" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.5" />
              <path className="env__g" data-fanghost="0.5" d="" />
              <path className="env__g" data-fanghost="0.78" d="" />
              <path className="env__b" data-fan d="" />
              <g data-rays>
                <line className="env__ray" data-ray="0" x1="178" y1="162" x2="178" y2="162" />
                <line className="env__ray" data-ray="1" x1="178" y1="162" x2="178" y2="162" />
                <line className="env__ray" data-ray="2" x1="178" y1="162" x2="178" y2="162" />
                <line className="env__ray" data-ray="3" x1="178" y1="162" x2="178" y2="162" />
                <line className="env__ray" data-ray="4" x1="178" y1="162" x2="178" y2="162" />
                <line className="env__ray" data-ray="5" x1="178" y1="162" x2="178" y2="162" />
                <line className="env__ray" data-ray="6" x1="178" y1="162" x2="178" y2="162" />
              </g>
              <g className="env__robot">
                <rect x="120" y="140" width="60" height="44" rx="12" fill="currentColor" fillOpacity=".9" />
                <rect x="136" y="122" width="28" height="16" rx="6" fill="#33B2E1" />
                <circle cx="136" cy="188" r="8" fill="currentColor" fillOpacity=".5" />
                <circle cx="164" cy="188" r="8" fill="currentColor" fillOpacity=".5" />
              </g>
              <g className="env__human">
                <circle cx="330" cy="130" r="11" fill="#EE6B6B" />
                <path d="M330 144 v32 M330 152 l-14 11 M330 152 l14 11 M330 176 l-11 24 M330 176 l11 24" stroke="#EE6B6B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              </g>
              <text className="env__lab" x="16" y="26">Predicted horizon</text>
              <text className="env__val" data-val x="384" y="26" textAnchor="end">0.4s</text>
              <g>
                <rect className="env__chipbg" x="16" y="230" width="96" height="20" rx="10" />
                <text className="env__chiptx" data-chiptx x="64" y="243.5" textAnchor="middle">Clear</text>
              </g>
            </svg>
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>01</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Reachable-state</h3>
          <p className="sm" style={{ marginTop: '8px' }}>The tube of admissible futures, re-predicted every cycle.</p>
          <details className="more">
            <summary>
              <i />
              How it is computed
            </summary>
            <div className="more__b">
              <p>Each inference cycle the policy proposes a short-horizon action sequence; observations, robot state, bounded process noise and learned dynamics predict its future state distribution. Uncertainty expands that into a conservative reachable-state tube, evaluated against obstacle envelopes, kinematic limits and human safety zones. Where no verifiably safe alternative exists, control passes to a validated recovery policy or a deterministic failsafe stop.</p>
            </div>
          </details>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.08s' }}>
          <div className="viz env env--tool" data-env="tool" data-lo="0.5" data-hi="12.0" data-unit="kg" role="img" aria-label="A safety bound around a robot that changes with its live state. When the bound reaches the person, the runtime limits the action.">
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
              <g opacity=".6">
                <line className="grid-l" x1="16" y1="46" x2="384" y2="46" />
                <line className="grid-l" x1="16" y1="74" x2="384" y2="74" />
                <line className="grid-l" x1="16" y1="102" x2="384" y2="102" />
                <line className="grid-l" x1="16" y1="130" x2="384" y2="130" />
                <line className="grid-l" x1="16" y1="158" x2="384" y2="158" />
                <line className="grid-l" x1="16" y1="186" x2="384" y2="186" />
                <line className="grid-l" x1="16" y1="38" x2="16" y2="210" />
                <line className="grid-l" x1="50" y1="38" x2="50" y2="210" />
                <line className="grid-l" x1="84" y1="38" x2="84" y2="210" />
                <line className="grid-l" x1="118" y1="38" x2="118" y2="210" />
                <line className="grid-l" x1="152" y1="38" x2="152" y2="210" />
                <line className="grid-l" x1="186" y1="38" x2="186" y2="210" />
                <line className="grid-l" x1="220" y1="38" x2="220" y2="210" />
                <line className="grid-l" x1="254" y1="38" x2="254" y2="210" />
                <line className="grid-l" x1="288" y1="38" x2="288" y2="210" />
                <line className="grid-l" x1="322" y1="38" x2="322" y2="210" />
                <line className="grid-l" x1="356" y1="38" x2="356" y2="210" />
                <line className="grid-l" x1="390" y1="38" x2="390" y2="210" />
              </g>
              <line x1="16" y1="210" x2="384" y2="210" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.5" />
              <ellipse className="env__b" data-bound cx="150" cy="164" rx="46" ry="44" />
              <g className="env__robot">
                <rect x="120" y="140" width="60" height="44" rx="12" fill="currentColor" fillOpacity=".9" />
                <rect x="136" y="122" width="28" height="16" rx="6" fill="#33B2E1" />
                <circle cx="136" cy="188" r="8" fill="currentColor" fillOpacity=".5" />
                <circle cx="164" cy="188" r="8" fill="currentColor" fillOpacity=".5" />
              </g>
              <g className="env__tool">
                <rect data-tool-arm x="180" y="152" width="20" height="11" rx="4" fill="#33B2E1" />
                <rect data-tool-obj x="198" y="142" width="26" height="32" rx="6" fill="#33B2E1" fillOpacity=".5" />
              </g>
              <g className="env__human">
                <circle cx="330" cy="130" r="11" fill="#EE6B6B" />
                <path d="M330 144 v32 M330 152 l-14 11 M330 152 l14 11 M330 176 l-11 24 M330 176 l11 24" stroke="#EE6B6B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              </g>
              <text className="env__lab" x="16" y="26">Payload</text>
              <text className="env__val" data-val x="384" y="26" textAnchor="end">0.5kg</text>
              <g>
                <rect className="env__chipbg" x="16" y="230" width="96" height="20" rx="10" />
                <text className="env__chiptx" data-chiptx x="64" y="243.5" textAnchor="middle">Clear</text>
              </g>
            </svg>
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>02</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>Embodiment &amp; tool</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Measured for the tool&ndash;object system, not the robot alone.</p>
          <details className="more">
            <summary>
              <i />
              How it is computed
            </summary>
            <div className="more__b">
              <p>At runtime the model identifies kinematic structure, mobility, joint limits and footprint, together with the geometry and reach of the attached end effector &mdash; then estimates the object&rsquo;s dimensions, mass distribution, compliance and grasp stability. The envelope regenerates around base, arm, tool, payload and projected swept volume.</p>
            </div>
          </details>
        </div>
        <div className="card card--h rv" style={{ transitionDelay: '0.16s' }}>
          <div className="viz env env--adaptive" data-env="adaptive" data-lo="0.2" data-hi="2.4" data-unit=" m/s" role="img" aria-label="A safety bound around a robot that changes with its live state. When the bound reaches the person, the runtime limits the action.">
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
              <g opacity=".6">
                <line className="grid-l" x1="16" y1="46" x2="384" y2="46" />
                <line className="grid-l" x1="16" y1="74" x2="384" y2="74" />
                <line className="grid-l" x1="16" y1="102" x2="384" y2="102" />
                <line className="grid-l" x1="16" y1="130" x2="384" y2="130" />
                <line className="grid-l" x1="16" y1="158" x2="384" y2="158" />
                <line className="grid-l" x1="16" y1="186" x2="384" y2="186" />
                <line className="grid-l" x1="16" y1="38" x2="16" y2="210" />
                <line className="grid-l" x1="50" y1="38" x2="50" y2="210" />
                <line className="grid-l" x1="84" y1="38" x2="84" y2="210" />
                <line className="grid-l" x1="118" y1="38" x2="118" y2="210" />
                <line className="grid-l" x1="152" y1="38" x2="152" y2="210" />
                <line className="grid-l" x1="186" y1="38" x2="186" y2="210" />
                <line className="grid-l" x1="220" y1="38" x2="220" y2="210" />
                <line className="grid-l" x1="254" y1="38" x2="254" y2="210" />
                <line className="grid-l" x1="288" y1="38" x2="288" y2="210" />
                <line className="grid-l" x1="322" y1="38" x2="322" y2="210" />
                <line className="grid-l" x1="356" y1="38" x2="356" y2="210" />
                <line className="grid-l" x1="390" y1="38" x2="390" y2="210" />
              </g>
              <line x1="16" y1="210" x2="384" y2="210" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.5" />
              <rect className="env__b" data-brake x="180" y="146" width="10" height="36" rx="16" />
              <g className="env__robot">
                <rect x="120" y="140" width="60" height="44" rx="12" fill="currentColor" fillOpacity=".9" />
                <rect x="136" y="122" width="28" height="16" rx="6" fill="#33B2E1" />
                <circle cx="136" cy="188" r="8" fill="currentColor" fillOpacity=".5" />
                <circle cx="164" cy="188" r="8" fill="currentColor" fillOpacity=".5" />
              </g>
              <g data-streaks>
                <line className="env__streak" data-streak="0" x1="112" y1="150" x2="112" y2="150" />
                <line className="env__streak" data-streak="1" x1="112" y1="162" x2="112" y2="162" />
                <line className="env__streak" data-streak="2" x1="112" y1="174" x2="112" y2="174" />
              </g>
              <g className="env__human">
                <circle cx="330" cy="130" r="11" fill="#EE6B6B" />
                <path d="M330 144 v32 M330 152 l-14 11 M330 152 l14 11 M330 176 l-11 24 M330 176 l11 24" stroke="#EE6B6B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              </g>
              <text className="env__lab" x="16" y="26">Speed</text>
              <text className="env__val" data-val x="384" y="26" textAnchor="end">0.2 m/s</text>
              <g>
                <rect className="env__chipbg" x="16" y="230" width="96" height="20" rx="10" />
                <text className="env__chiptx" data-chiptx x="64" y="243.5" textAnchor="middle">Clear</text>
              </g>
            </svg>
          </div>
          <p className="mono" style={{ marginTop: '15px' }}>03</p>
          <h3 className="h3" style={{ marginTop: '8px' }}>State-adaptive</h3>
          <p className="sm" style={{ marginTop: '8px' }}>Grows with speed and load. Shrinks as confidence returns.</p>
          <details className="more">
            <summary>
              <i />
              How it is computed
            </summary>
            <div className="more__b">
              <p>Sensor fusion and learned dynamics estimate velocity, acceleration, payload inertia, actuator response, control latency, surface conditions and braking capability, then predict forward-reachable states across the complete stopping horizon &mdash; scaling the margin in both size and direction so the policy can slow, separate, re-plan or brake before a hazard becomes unavoidable.</p>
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
