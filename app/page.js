// Converted from the original index.html's body (the rail nav + <main>),
// wrapped in .pg-home for the small page-specific CSS overrides in
// globals.css. See ../../components/SiteInteractions.js for the shared
// scroll-reveal/diagram/nav JS this markup depends on (data-n counters,
// .rv reveal classes, .viz/.gate/.streams diagrams, etc.).
export const metadata = {
  title: "Chidakashi — Neuro-symbolic foundation models for physical AI, by Miko",
  description:
    "Perception, action and safety models that let machines live safely among humans. 500K robots, 140 countries, every action verified before it moves.",
  openGraph: {
    title: "Chidakashi — Neuro-symbolic foundation models for physical AI, by Miko",
    description:
      "Perception, action and safety models that let machines live safely among humans. 500K robots, 140 countries, every action verified before it moves.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="pg-home">
      <nav className="rail" aria-label="Sections">
        <a href="#s1">
          <span>Platform</span>
        </a>
        <a href="#s2">
          <span>The stack</span>
        </a>
        <a href="#s3">
          <span>Proof</span>
        </a>
        <a href="#s4">
          <span>The gap</span>
        </a>
        <a href="#s5">
          <span>Benchmark</span>
        </a>
        <a href="#s6">
          <span>In the field</span>
        </a>
        <a href="#s7">
          <span>Data</span>
        </a>
        <a href="#s8">
          <span>The loop</span>
        </a>
      </nav>
      <main id="main" className="pg-home__main">
        {/* 01 HERO */}
        <section className="chapter dark" id="s1" style={{ paddingTop: 'clamp(90px,90px,168px)', paddingBottom: 'clamp(30px,5vw,68px)' }}>
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <p className="kicker rv">
                  <b>01</b>
                  Foundation models for physical AI
                </p>
                <h1 className="d1 rv" style={{ marginTop: '20px', transitionDelay: '.05s' }}>
                  Chidakashi
                  <span style={{ color: 'var(--coral)' }}>.</span>
                </h1>
                <p className="lede rv" style={{ marginTop: '22px', transitionDelay: '.1s', fontSize: 'clamp(1.2rem,1rem + 1.1vw,1.75rem)', color: '#fff', maxWidth: '33ch', fontWeight: '500', letterSpacing: '-.028em', lineHeight: '1.2' }}>Machines that act &mdash; and a layer that decides whether they may.</p>
                <p className="sm rv" style={{ marginTop: '18px', transitionDelay: '.15s', maxWidth: '45ch' }}>Neuro-symbolic perception, action and safety models. By Miko.</p>
                <div className="rv" style={{ display: 'flex', flexWrap: 'wrap', gap: '11px', marginTop: '30px', transitionDelay: '.2s' }}>
                  <a className="btn btn--p" href="#s2">
                    See the stack
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a className="btn btn--g" href="/kavach">Meet Kavach</a>
                </div>
              </div>
              <div className="rv" style={{ transitionDelay: '.12s' }}>
                <div className="viz orb" role="img" aria-label="The Kavach core at the centre of eight robot embodiments — companion, mobile, industrial arm, quadruped, underwater, humanoid, CCTV and vehicle — orbiting it.">
                  <span className="orb__ring" style={{ '--i': '2%', '--t': '0deg', '--sy': '1', '--sp': '150s' }} />
                  <span className="orb__ring orb__ring--hot" style={{ '--i': '9%', '--t': '24deg', '--sy': '.58', '--sp': '96s' }} />
                  <span className="orb__ring orb__ring--dash" style={{ '--i': '9%', '--t': '-38deg', '--sy': '.52', '--sp': '124s' }} />
                  <span className="orb__ring" style={{ '--i': '18%', '--t': '70deg', '--sy': '.46', '--sp': '82s' }} />
                  <span className="orb__ring orb__ring--dash" style={{ '--i': '26%', '--t': '-12deg', '--sy': '.70', '--sp': '110s' }} />
                  <span className="orb__spark" style={{ '--sx': '18%', '--sy2': '31%', '--sd': '3.2s', '--d': '0s', '--sc': '#fff' }} />
                  <span className="orb__spark" style={{ '--sx': '77%', '--sy2': '24%', '--sd': '2.6s', '--d': '.7s', '--sc': '#EE6B6B' }} />
                  <span className="orb__spark" style={{ '--sx': '86%', '--sy2': '62%', '--sd': '3.6s', '--d': '1.3s', '--sc': '#fff' }} />
                  <span className="orb__spark" style={{ '--sx': '12%', '--sy2': '69%', '--sd': '2.9s', '--d': '1.9s', '--sc': '#EE6B6B' }} />
                  <span className="orb__spark" style={{ '--sx': '46%', '--sy2': '9%', '--sd': '3.4s', '--d': '.4s', '--sc': '#fff' }} />
                  <span className="orb__spark" style={{ '--sx': '58%', '--sy2': '91%', '--sd': '3.0s', '--d': '2.2s', '--sc': '#fff' }} />
                  <span className="orb__halo" aria-hidden="true" />
                  <span className="orb__pulse" aria-hidden="true" />
                  <span className="orb__pulse" aria-hidden="true" />
                  <span className="orb__pulse" aria-hidden="true" />
                  <div className="orb__spin">
                    <div className="orb__node" style={{ '--a': '0deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/companion.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Companion</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '45deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/mobile.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Mobile</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '90deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/industrial_arm.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Industrial arm</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '135deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/qudruped.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Quadruped</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '180deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/underwater.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Underwater</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '225deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/humanoid.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Humanoid</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '270deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/cctv.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">CCTV</span>
                      </div>
                    </div>
                    <div className="orb__node" style={{ '--a': '315deg' }}>
                      <div className="orb__cell">
                        <span className="orb__ico">
                          <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/car.png?v=1786441062" alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="orb__lb">Car</span>
                      </div>
                    </div>
                  </div>
                  <div className="orb__core">
                    <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/banner_logo_e469e380-868f-400a-88b7-c5b686e96620.png?v=1784020560" alt="" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="chapter dark" id="s1b" style={{ paddingBlock: '0 var(--sec)' }}>
          <div className="wrap">
            <div className="kpis rvs" data-stagger="70">
              <div className="kpi">
                <p className="kpi__n">
                  <span data-n="500" data-post="K">0</span>
                </p>
                <p className="kpi__l">Robots in real homes</p>
              </div>
              <div className="kpi">
                <p className="kpi__n">
                  <span data-n="100" data-post="M+">0</span>
                </p>
                <p className="kpi__l">Hours moderated</p>
              </div>
              <div className="kpi">
                <p className="kpi__n">
                  <span data-n="140" data-post="+">0</span>
                </p>
                <p className="kpi__l">Countries</p>
              </div>
              <div className="kpi">
                <p className="kpi__n">
                  <span data-n="22">0</span>
                </p>
                <p className="kpi__l">Patents &middot; 10 granted</p>
              </div>
            </div>
          </div>
        </section>
        {/* 02 THE STACK */}
        <section className="chapter" id="s2">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>02</b>
                  The platform
                </p>
                <h2 className="h2 bal open__h">
                  Three model classes.
                  <br />
                  One machine mind.
                </h2>
              </div>
              <div>
                <p className="open__l">Perception, action and safety &mdash; versioned and licensable on their own.</p>
              </div>
            </div>
            <div className="rv">
              <div className="viz flow" role="img" aria-label="Left to right: sensed input feeds the perception models Drishti, Shruti and Sparsh; those feed the action models Kriya and the World-Action Model; every generated action passes through Kavach for verification before it reaches an actuator; the actuator changes the world, which feeds back into perception.">
                <div className="flow__track">
                  {/* <div class="fstage fstage--in">
            <div class="fstage__h"><b>Input</b><span>The world, as sensed</span></div>
            <div class="fstage__b"><div class="fshot" style="--sd:0s"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0ZDbAw6sx_EbPRBAsUgc-9tTLh2XWSdW6iF5NOX_JgONotqVo4f3hyt_B6wdmzSpKqPv9CfxabQA176Fo6XAkQxLczef-_WHUL5CWCFke_IoZQ9oWucpJGpsvuJBb2KQbzGsuZvrhfA7TSJBrcNwi3AB1jxvfo0MMgG0y65BWBjKM4aeoAV-JKRRMIMgfDFvFdN-hdoMmbGuFlcvy0bhT-AGkxYz--t5bzKG62T1yzRvYa9caMGUW" alt="Vision" loading="lazy" decoding="async"><span>Vision</span></div><div class="fshot" style="--sd:0.15s"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCspgSzrowYZEpFTdQYZqy4t_CalO55WU9cxdJEhHPBMPc-wF3OgYugKvcPnIguAwf7Ryj_MUqmUqCEeY8Wv08lo7T8LUT_-ArAWD6KqjkFPZCubTSmYEpmLyvIaCoA-w9VU_dbqjIJvnj2NuVF9TxmEUyhRVDOZyaNLZqhp-dvuwOcQWCO2OGqf-GumTHcZ-SboYQ-hmhkZck0wSa2PoJgsRrSESIMwTIMduAFtV1sUIINpXLe1y2o" alt="First-person" loading="lazy" decoding="async"><span>First-person</span></div></div>
          </div> */}
                  <div className="fstage fstage--in">
                    <div className="fstage__h">
                      <b>Input</b>
                      <span>The world, as sensed</span>
                    </div>
                    <div className="fstage__b">
                      <div className="fshot" style={{ '--sd': '0s' }}>
                        <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/vision.jpg?v=1786518936" alt="Vision" loading="lazy" decoding="async" />
                        <span>Vision</span>
                      </div>
                      <div className="fshot" style={{ '--sd': '0.15s' }}>
                        <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/first_person_view.jpg?v=1786519224" alt="First-person" loading="lazy" decoding="async" />
                        <span>First-person</span>
                      </div>
                    </div>
                  </div>
                  <span className="farr">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className="fstage">
                    <div className="fstage__h">
                      <b>Perception</b>
                      <span>Grounds it</span>
                    </div>
                    <div className="fstage__b">
                      <div className="fnode " style={{ '--sd': '1.6s' }}>
                        <img className="fstage_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/drishti.svg?v=1786692400" />
                        <b>Drishti</b>
                        <span>Vision</span>
                      </div>
                      <div className="fnode " style={{ '--sd': '1.75s' }}>
                        <img className="fstage_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/shruti.svg?v=1786692400" />
                        <b>Shruti</b>
                        <span>Audio</span>
                      </div>
                      <div className="fnode " style={{ '--sd': '1.9s' }}>
                        <img className="fstage_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/sparsh.svg?v=1786692400" />
                        <b>Sparsh</b>
                        <span>Tactile</span>
                      </div>
                    </div>
                  </div>
                  <span className="farr">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className="fstage fstage--act">
                    <div className="fstage__h">
                      <b>Action</b>
                      <span>Plans and generates</span>
                    </div>
                    <div className="fstage__b">
                      <div className="fnode badge_box" style={{ '--sd': '3.2s' }}>
                        <img className="fstage_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/kriya.svg?v=1786692400" />
                        <b>Kriya</b>
                        <span>VLA policy</span>
                      </div>
                      <div className="fnode badge_box" style={{ '--sd': '3.35s' }}>
                        <img className="fstage_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/prana.svg?v=1786692400" />
                        <span className="highlight_feature">World-Action Model</span>
                        <b>Prana + Karma</b>
                        <span>Predicts the next frame and action.</span>
                      </div>
                    </div>
                  </div>
                  <span className="farr farr--hot">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className="fstage fstage--gate">
                    <div className="fstage__h">
                      <b>Safety</b>
                      <span>Verifies every action</span>
                    </div>
                    <div className="fstage__b">
                      {/* <div className="fnode fnode--gate" style={{ '--sd': '4.8s' }}>
                        <b>Kavach</b>
                        <span>Verified actuation</span>
                      </div> */}
                      <div className="kavach_box">
                        <img className="kavach1" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/kavach1.png?v=1786705991" alt="Kavach"  />
                        <img className="kavach2" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/kavach2_new.png?v=1786706287" alt="Kavach"  />
                        <img className="kavach3" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/kavach3_new.png?v=1786705991" alt="Kavach"  />
                        <div className="kavach_text">
                          <b>Kavach</b>
                          <span>Verified actuation</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="farr farr--hot">
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className="fstage fstage--out">
                    <div className="fstage__h">
                      <b>Actuator</b>
                      <span>Executes it</span>
                    </div>
                    {/* <div class="fstage__b"><div class="fshot" style="--sd:6.4s">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAA0CQAMxBywFxslbdJdywZ-DKxL3d1gJFJ7IOIsNztlHDYVi1IO4THt59soE_2bn667UxZBrU_lFsw5cXIMCjeRDvvX9hygUAw71fbSPqlfAjTp4dgj26FmeC2QXGp5zSSEo0sVyeXK4Vj7MAJjN4gfFTPmv9o3mVo9agK2mgXWjxq9LsH7HQJQB3f8YG8VNFyv6HrrH4cnJvxcN2r0Dk4b__x8M2_0UFJTFtvtwEJ3M1AK3ycich" alt="Industrial arm" loading="lazy" decoding="async"><span>Industrial arm</span></div><div class="fshot" style="--sd:6.55s"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP4liZJmok0eBQ5eQ3b9KbvjzTxG3seJVmE-fiVo3nDJdnqL2xLoy21B0OsAi_UPosW033n0Yx7972gEoNNqJsYsYvXln-PkTmb1MwrSnpsoxqwLPWAWCnmTGZAQ2tKPO6L6ADLpXiHJ-4M4Jvm0-vlfUsoT-usz5TY3aVhiNikU89fN-92kfPg3paLIdM1yjpLSGcvNKL3TBy0pIHtOXTtVTZYqEmLyNvJId1-grxvB9nzxd833vP" alt="Precision cell" loading="lazy" decoding="async"><span>Precision cell</span></div>
            </div> */}
                    <div className="fstage__b">
                      <div className="fshot" style={{ '--sd': '6.4s' }}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP4liZJmok0eBQ5eQ3b9KbvjzTxG3seJVmE-fiVo3nDJdnqL2xLoy21B0OsAi_UPosW033n0Yx7972gEoNNqJsYsYvXln-PkTmb1MwrSnpsoxqwLPWAWCnmTGZAQ2tKPO6L6ADLpXiHJ-4M4Jvm0-vlfUsoT-usz5TY3aVhiNikU89fN-92kfPg3paLIdM1yjpLSGcvNKL3TBy0pIHtOXTtVTZYqEmLyNvJId1-grxvB9nzxd833vP" alt="Industrial arm" loading="lazy" decoding="async" />
                        <span>Industrial arm</span>
                      </div>
                      <div className="fshot" style={{ '--sd': '6.55s' }}>
                        <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/precision_cell.jpg?v=1786519319" alt="Precision cell" loading="lazy" decoding="async" />
                        <span>Precision cell</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flow__loop">
                  <svg viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M984 0 V72 Q984 88 968 88 H32 Q16 88 16 72 V4" fill="none" stroke="currentColor" strokeOpacity=".42" strokeWidth="1.5" />
                  </svg>
                  {/* <svg viewBox="0 0 20 20" style={{ position: 'absolute', left: '6px', top: '-8px', width: '20px', height: '20px' }} aria-hidden="true">
                    <path d="M10 3 L10 14 M6 7 L10 3 L14 7" fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg> */}
                  <span className="flow__cap">Every action alters the environment</span>
                </div>
              </div>
            </div>
            <div className="grid stack_grid g3 rv" style={{ marginTop: 'clamp(40px,3.5vw,42px)' }}>
              <div className="card">
                <div className="stack_grid_head">
                  <div className="stack_grid_head__icon">
                    <img className="stack_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/perception.png?v=1786708964" alt="Perception " />
                  </div>
                  <div className="stack_grid_head__text">
                    <p className="mono">Perception</p>
                    <h3 className="h4">One grounding for every sense</h3>
                  </div>
                </div>
                
                <p className="sm" style={{ marginTop: '8px' }}>Vision, audio and touch become latents a rule can be written against.</p>
                <details className="more">
                  <summary>
                    <i />
                    The models
                  </summary>
                  <div className="more__b">
                    <ul>
                      <li>
                        <strong>Drishti</strong>
                        &mdash; vision
                      </li>
                      <li>
                        <strong>Shruti</strong>
                        &mdash; audio and speech
                      </li>
                      <li>
                        <strong>Sparsh</strong>
                        &mdash; tactile and force
                      </li>
                      <li>
                        <strong>Lipi</strong>
                        &mdash; language
                      </li>
                    </ul>
                  </div>
                </details>
              </div>
              <div className="card">
                <div className="stack_grid_head">
                  <div className="stack_grid_head__icon">
                    <img className="stack_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/action.png?v=1786708964" alt="Action" />
                  </div>
                  <div className="stack_grid_head__text">
                    <p className="mono">Action</p>
                    <h3 className="h4" >It anticipates, then acts</h3>
                  </div>
                </div>
                
                
                <p className="sm" style={{ marginTop: '8px' }}>The World-Action Model predicts the next frames and the next action together.</p>
                <details className="more">
                  <summary>
                    <i />
                    The models
                  </summary>
                  <div className="more__b">
                    <ul>
                      <li>
                        <strong>Kriya</strong>
                        &mdash; the VLA policy family, decoding continuous action chunks at 30&ndash;120 Hz
                      </li>
                      <li>
                        <strong>Karma</strong>
                        &mdash; the world model: obstacle awareness, short-horizon prediction, rapid correction
                      </li>
                      <li>
                        <strong>Prana</strong>
                        &mdash; omni-conditioned perception paired with a Karma core
                      </li>
                      <li>
                        <strong>WAM = Prana + Karma</strong>
                        &mdash; a reasoning core that understands scenes, instructions and physical context
                      </li>
                    </ul>
                  </div>
                </details>
                <a className="tl" style={{ marginTop: '16px' }} href="/robotics">
                  Inside the robotics stack
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
              <div className="card" style={{ borderColor: 'rgba(238,107,107,.4)' }}>
                <div className="stack_grid_head">
                  <div className="stack_grid_head__icon">
                    <img className="stack_icon" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/safety.png?v=1786708964" alt="Safety" />
                  </div>
                  <div className="stack_grid_head__text">
                    <p className="mono" style={{ color: 'var(--accent)' }}>Safety</p>
                    <h3 className="h4" >The verifier sits outside the model</h3>
                  </div>
                </div>
                
                
                <p className="sm" style={{ marginTop: '8px' }}>No prompt, persona or training can address it. Zero learned components on the decision path.</p>
                <details className="more">
                  <summary>
                    <i />
                    Why that matters
                  </summary>
                  <div className="more__b">
                    <p>Because Kavach is never part of the generation context, there is nothing in a conversation &mdash; or a task &mdash; that can argue it into a different verdict. Policy compiles to a formal constraint specification and is decided clause by clause, so every verdict comes with the clause that produced it and a signed, reproducible record.</p>
                  </div>
                </details>
                <a className="tl" style={{ marginTop: '16px' }} href="/kavach">
                  How it enforces
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* 03 PROOF */}
        <section className="chapter tint" id="s3">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>03</b>
                  The proving ground
                </p>
                <h2 className="h2 bal open__h">
                  Ten years against the least
                  <br />
                  forgiving users in robotics.
                </h2>
              </div>
              <div>
                <p className="open__l">Children. 100+ engineers building for real-time edge nodes the whole time.</p>
              </div>
            </div>
            <div className="mq rv" aria-label="A decade of shipped product lineage">
              <ul className="mq__r">
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_miko1.png?v=1786624067" alt="Miko 1" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_miko2.png?v=1786624067" alt="Miko 2" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_miko3.png?v=1786624067" alt="Miko 3" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_mini.png?v=1786624067" alt="Miko Mini" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_sparky.png?v=1786624067" alt="Sparky" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_mcg.png?v=1786624067" alt="MCG" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_miko1.png?v=1786624067" alt="Miko 1" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_miko2.png?v=1786624067" alt="Miko 2" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_miko3.png?v=1786624067" alt="Miko 3" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_mini.png?v=1786624067" alt="Miko Mini" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_sparky.png?v=1786624067" alt="Sparky" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
                <li>
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/manas_mcg.png?v=1786624067" alt="MCG" loading="lazy" decoding="async" style={{ height: 'clamp(52px,7vw,80px)', width: 'auto', objectFit: 'contain' }} />
                </li>
              </ul>
            </div>
            <div className="grid g3 rvs" style={{ marginTop: 'clamp(30px,4vw,46px)' }} data-stagger="70">
              <div className="card">
                <p className="kpi__n" style={{ fontSize: 'clamp(1.7rem,1rem+2vw,2.6rem)' }}>
                  <span data-n="500" data-post="K">0</span>
                </p>
                <p className="kpi__l">Robots deployed</p>
              </div>
              <div className="card">
                <p className="kpi__n" style={{ fontSize: 'clamp(1.7rem,1rem+2vw,2.6rem)' }}>
                  <span data-n="100" data-pre="$" data-post="M">0</span>
                </p>
                <p className="kpi__l">Cumulative revenue</p>
              </div>
              <div className="card">
                <p className="kpi__n" style={{ fontSize: 'clamp(1.7rem,1rem+2vw,2.6rem)' }}>#1</p>
                <p className="kpi__l">Kids robot brand</p>
              </div>
            </div>
            <div className="card rv" style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '22px', alignItems: 'center', justifyContent: 'space-between' }}>
              <p className="mono" style={{ margin: '0' }}>Retail &amp; licensing &middot; eight global brands</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(10px,3vw,0px)', alignItems: 'center' }}>
                <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/partners1.png?v=1786394472" alt="Partner brands" loading="lazy" decoding="async" style={{ maxHeight: '44px', width: 'auto', opacity: '.8' }} />
                <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/partners2_new.png?v=1786601971" alt="Partner brands" loading="lazy" decoding="async" style={{ maxHeight: '44px', width: 'auto', opacity: '.8' }} />
              </div>
            </div>
          </div>
        </section>
        {/* 04 THE TOWER */}
        <section className="chapter dark" id="s4">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>04</b>
                  The gap
                </p>
                <h2 className="h2 bal open__h">
                  Nine layers are crowded.
                  <br />
                  The tenth is empty.
                </h2>
              </div>
              <div>
                <p className="open__l">Every layer of physical AI has incumbents fighting over it &mdash; except the one that decides whether a machine may act.</p>
              </div>
            </div>
            <div className="viz rv" style={{ overflow: 'visible' }} role="img" aria-label="Nine layers of the physical-AI stack, each crowded with established incumbents. The tenth layer, safety and verification, has none.">
              <div className="smap__grid">
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">01</span>
                    <span className="h4">Robot AI / foundation model</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '0ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z" />
                      </svg>
                      <span className="co__n">NVIDIA</span>
                    </span>
                    <span className="co" style={{ '--d': '45ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m5.99,1.62a8.54,8.54 0 0 0 -2.54,6.83c0.35,4.4 4.51,7.99 8.28,7.99c3.5,0 4.88,-3.06 4.54,-5.14a4.32,4.32 0 0 0 -0.95,-2.07c0.63,0.34 1.24,0.77 1.81,1.3c1.52,1.41 2.44,3.23 2.58,5.1c0.33,4.13 -2.73,8.37 -7.85,8.37c-1.69,0 -3.48,-0.43 -4.98,-1.14c-4.06,-1.92 -6.88,-6.06 -6.88,-10.86c0,-4.43 2.41,-8.3 5.99,-10.38zm6.15,-1.62c1.69,0 3.48,0.43 4.98,1.14a12,12 0 0 1 6.88,10.86c0,4.43 -2.41,8.3 -5.99,10.38a8.54,8.54 0 0 0 2.54,-6.83c-0.35,-4.4 -4.51,-7.99 -8.28,-7.99c-3.5,0 -4.88,3.06 -4.54,5.14a4.3,4.3 0 0 0 0.96,2.07a8.72,8.72 0 0 1 -1.81,-1.3c-1.52,-1.41 -2.44,-3.23 -2.59,-5.1c-0.33,-4.13 2.73,-8.37 7.85,-8.37z" />
                      </svg>
                      <span className="co__n">Google DeepMind</span>
                    </span>
                    <span className="co" style={{ '--d': '90ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Figure</span>
                    </span>
                    <span className="co" style={{ '--d': '135ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Physical Intelligence</span>
                    </span>
                    <span className="co" style={{ '--d': '180ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Skild AI</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">02</span>
                    <span className="h4">Compute / edge AI chips</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '60ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z" />
                      </svg>
                      <span className="co__n">NVIDIA</span>
                    </span>
                    <span className="co" style={{ '--d': '105ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 0C6.22933 0 1.5761 4.48645 1.5761 10.47394c0 6.00417 4.65323 10.47394 10.4239 10.47394.98402 0 1.93468-.13343 2.8353-.3836l1.13412 2.9187c.11675.31688.35025.51702.7672.51702h1.80125c.43364 0 .75052-.28353.55038-.83391l-1.46768-3.81932c2.88534-1.81793 4.80333-5.03683 4.80333-8.8895C22.4239 4.48644 17.77067 0 12 0m4.53648 16.5615l-1.31758-3.41904c-.11675-.28353-.35024-.55038-.85059-.55038h-1.71786c-.43363 0-.7672.28353-.56706.83391l1.73454 4.48645c-.56706.1501-1.18416.21682-1.81793.21682-4.2196 0-7.22168-3.31897-7.22168-7.65532C4.77832 6.1376 7.7804 2.81862 12 2.81862s7.22168 3.31898 7.22168 7.65532c0 2.5351-1.01737 4.70327-2.6852 6.08756" />
                      </svg>
                      <span className="co__n">Qualcomm</span>
                    </span>
                    <span className="co" style={{ '--d': '150ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5.419 8.534h1.614v6.911H5.419v-.72c-.71.822-1.573.933-2.07.933C1.218 15.658 0 13.882 0 11.985c0-2.253 1.542-3.633 3.37-3.633.507 0 1.4.132 2.049.984zm-3.765 3.491c0 1.198.751 2.202 1.918 2.202 1.015 0 1.959-.74 1.959-2.181 0-1.512-.934-2.233-1.959-2.233-1.167-.01-1.918.974-1.918 2.212zm7.297-3.49h1.613v.618a3 3 0 0 1 .67-.578c.314-.183.619-.233.984-.233.396 0 .822.06 1.269.324l-.66 1.462a1.432 1.432 0 0 0-.822-.244c-.345 0-.69.05-1.005.376-.446.477-.446 1.136-.446 1.593v3.582H8.94zm5.56 0h1.614v.639c.538-.66 1.177-.822 1.705-.822.72 0 1.4.345 1.786 1.015.579-.822 1.441-1.015 2.05-1.015.842 0 1.573.396 1.969 1.086.132.233.365.74.365 1.745v4.272h-1.614V11.65c0-.771-.08-1.086-.152-1.228-.101-.264-.345-.609-.923-.609-.396 0-.741.213-.954.508-.284.395-.315.984-.315 1.572v3.562H18.43V11.65c0-.771-.081-1.086-.152-1.228-.102-.264-.345-.609-.924-.609-.396 0-.74.213-.954.508-.284.395-.314.984-.314 1.572v3.562h-1.573z" />
                      </svg>
                      <span className="co__n">Arm</span>
                    </span>
                    <span className="co" style={{ '--d': '195ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m6.79652 7.91376 2.52079 4.08625-2.52079 4.08623-4.27103-4.93862.00088 4.93805-2.52138.00057L0 16.0792V7.91376h2.52402l4.27103 4.93864.0003-4.93864m14.85075 2.89478c0-.55173-.27337-.86734-1.0366-.86734h-3.18808v2.31194h3.40456c.59222 0 .82012-.5576.82012-1.04216v-.40244zm-.62975-2.89478C23.41922 7.91376 24 9.10757 24 10.70705v.96034c0 1.2164-.53502 2.61319-2.3231 2.61319h-4.259l.00117 1.80509h-.00117L14.8974 12l2.52079-4.08625h3.59816m-6.74569.0001h-.4614l-1.70183 2.71646-1.70184-2.71645H7.4184l2.52109 4.08596-2.52109 4.08623h2.9872l1.70184-2.71615 1.70183 2.71615h.4664l2.52019-.00029-2.5205-4.08594 2.5208-4.08596h-2.52549z" />
                      </svg>
                      <span className="co__n">NXP</span>
                    </span>
                    <span className="co" style={{ '--d': '240ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M 23.818 5.61 L 6.402 5.61 C 5.125 5.609 3.968 6.362 3.452 7.529 L 0.014 15.811 C -0.036 15.931 0.052 16.063 0.182 16.061 L 8.046 16.061 C 8.601 16.061 8.848 15.523 8.412 15.093 L 5.524 12.388 C 4.008 10.9 4.658 7.45 7.81 7.45 L 23.206 7.45 C 23.283 7.451 23.352 7.402 23.378 7.329 L 23.987 5.857 C 23.996 5.835 24.001 5.811 24 5.787 C 23.997 5.689 23.917 5.61 23.818 5.61 M 22.082 9.826 L 19.126 9.826 C 18.932 9.825 18.756 9.94 18.681 10.118 L 15.369 18.118 C 15.355 18.144 15.347 18.173 15.347 18.202 C 15.348 18.302 15.429 18.383 15.529 18.381 L 16.632 18.381 C 17.93 18.387 19.105 17.613 19.612 16.418 L 22.244 10.063 C 22.252 10.042 22.257 10.019 22.257 9.996 C 22.253 9.902 22.176 9.828 22.082 9.826 M 16.271 10.005 C 16.271 9.905 16.189 9.825 16.089 9.825 L 7.706 9.825 C 7.251 9.825 6.853 10.38 7.335 10.825 L 10.104 13.404 C 10.104 13.404 11.224 14.437 10.984 15.916 C 10.778 17.219 9.889 18.016 9.241 18.302 C 9.208 18.31 9.196 18.351 9.219 18.376 C 9.23 18.387 9.246 18.392 9.261 18.388 L 12.489 18.388 C 12.683 18.39 12.859 18.275 12.934 18.095 L 16.256 10.068 C 16.266 10.049 16.271 10.027 16.271 10.005" />
                      </svg>
                      <span className="co__n">STMicroelectronics</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">03</span>
                    <span className="h4">Sensors</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '120ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.5505 9.8881c.921 0 1.6574.2303 2.2209.7423.3848.3485.5999.8454.5939 1.3665a1.9081 1.9081 0 0 1-.5939 1.3726c-.5272.4848-1.3483.7423-2.221.7423-.8725 0-1.6785-.2575-2.2148-.7423-.3908-.3485-.609-.8484-.603-1.3726 0-.518.2182-1.015.603-1.3665.5-.4545 1.3847-.7423 2.2149-.7423zm.003 3.6692c.4606 0 .8878-.1606 1.1878-.4575.2999-.2999.4332-.6605.4332-1.1029 0-.4242-.1484-.821-.4333-1.1029-.2938-.2908-.7332-.4545-1.1877-.4545s-.8938.1637-1.1907.4545c-.2848.2818-.4333.6787-.4333 1.103-.006.409.1485.806.4333 1.1029.2969.2939.7332.4575 1.1907.4575zm-4.8418-1.9665c.1605.0424.315.094.4666.1636a1.352 1.352 0 0 1 .3787.2576c.197.206.309.4817.306.7665a.9643.9643 0 0 1-.3787.7788 2.0662 2.0662 0 0 1-.709.3485 3.7231 3.7231 0 0 1-1.1938.1697c-.352 0-.5467-.0406-.8138-.0962l-.077-.016c-.294-.0666-.5817-.1575-.8575-.2787a.0695.0695 0 0 0-.0424-.0121c-.0454 0-.0818.0394-.0818.0848v.203H.1212v-1.4786h.5242a.7559.7559 0 0 0 .1363.418c.2121.2607.4394.3607.6575.4395.3666.1212.7514.1848 1.1362.1969.5526 0 .8756-.134.9455-.163l.009-.0037.0062-.0023c.0616-.0226.3119-.1143.3119-.3916 0-.2743-.2338-.334-.387-.373l-.022-.0058c-.1708-.046-.562-.0872-.9897-.1323l-.1526-.016c-.4848-.0515-.9696-.1273-1.1968-.1758-.4977-.1097-.6942-.2917-.816-.4045l-.0082-.0076A1.0192 1.0192 0 0 1 0 11.1608c0-.497.3394-.797.7575-.9817.4454-.2.9756-.288 1.4392-.288.8211.0031 1.4877.2697 1.727.394.097.0515.1455-.0121.1455-.0606v-.1484h.5272v1.2876h-.4727a.9056.9056 0 0 0-.2939-.4909 1.289 1.289 0 0 0-.297-.1787c-.3968-.1667-.821-.2515-1.2513-.2455-.4423 0-.8665.085-1.0786.2153-.1333.0818-.2.1848-.2.306 0 .1727.1454.2424.2182.2636.1967.0597.6328.103.972.1369.0736.0073.1426.0142.2036.0206.3272.0334 1.012.1243 1.315.2zm18.1673-.9966v-.4787H24v.4696h-.4757c-.1727 0-.2424.0334-.3727.1788l-1.4271 1.63a.098.098 0 0 0-.0182.0698v.7423a1.106 1.106 0 0 0 .0121.103.1496.1496 0 0 0 .1.0909.9368.9368 0 0 0 .1303.009h.4848v.4698h-2.5724v-.4697h.4606a.9343.9343 0 0 0 .1302-.0091.1627.1627 0 0 0 .1031-.091.5626.5626 0 0 0 .009-.1v-.7422c0-.0242 0-.0242-.0333-.0636a606.7592 606.7592 0 0 0-1.4119-1.6028c-.0758-.0788-.2061-.2061-.406-.2061h-.4576v-.4696h2.5876v.4696h-.3121c-.0697 0-.1182.0697-.0576.1455 0 0 .8696 1.0392.8787 1.0513.0091.0122.0152.0122.0273.003.0121-.009.8938-1.0453.8999-1.0543a.0912.0912 0 0 0-.0182-.1273.1095.1095 0 0 0-.0606-.0182zm-6.284-.0031h.4848c.2212 0 .2606.0848.2636.2909l.0273 1.5664-2.5815-2.324H11.944v.4697h.412c.297 0 .3182.1636.3182.309v2.2138c.0004.1285.0009.295-.1818.295h-.506v.4667h2.1634v-.4697h-.5273c-.212 0-.2211-.097-.2242-.303v-1.8816l2.9724 2.6511h.7575l-.0394-2.9966c.003-.218.0182-.2908.2424-.2908h.4726v-.4697H15.595Z" />
                      </svg>
                      <span className="co__n">Sony</span>
                    </span>
                    <span className="co" style={{ '--d': '165ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12C23.996 5.374 18.626.004 12 0zm0 22.88C5.991 22.88 1.12 18.009 1.12 12S5.991 1.12 12 1.12 22.88 5.991 22.88 12c-.006 6.006-4.874 10.874-10.88 10.88zm4.954-18.374h-.821v4.108h-8.24V4.506h-.847a8.978 8.978 0 0 0 0 14.988h.846v-4.108h8.24v4.108h.822a8.978 8.978 0 0 0 0-14.988zM6.747 17.876a7.86 7.86 0 0 1 0-11.752v11.752zm9.386-3.635h-8.24V9.734h8.24v4.507zm1.12 3.61V6.124a7.882 7.882 0 0 1 0 11.727z" />
                      </svg>
                      <span className="co__n">Bosch</span>
                    </span>
                    <span className="co" style={{ '--d': '210ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.42 7.345v9.18h1.651v-9.18zM0 7.475v1.737h1.737V7.474zm9.78.352v6.053c0 .513.044.945.13 1.292.087.34.235.618.44.828.203.21.475.359.803.451.334.093.754.136 1.255.136h.216v-1.533c-.24 0-.445-.012-.593-.037a.672.672 0 0 1-.39-.173.693.693 0 0 1-.173-.377 4.002 4.002 0 0 1-.037-.606v-2.182h1.193v-1.416h-1.193V7.827zm-3.505 2.312c-.396 0-.76.08-1.082.241-.327.161-.6.384-.822.668l-.087.117v-.902H2.658v6.256h1.639v-3.214c.018-.588.16-1.02.433-1.299.29-.297.642-.445 1.044-.445.476 0 .841.149 1.082.433.235.284.359.686.359 1.2v3.324h1.663V12.97c.006-.89-.229-1.595-.686-2.09-.458-.495-1.1-.742-1.917-.742zm10.065.006a3.252 3.252 0 0 0-2.306.946c-.29.29-.525.637-.692 1.033a3.145 3.145 0 0 0-.254 1.273c0 .452.08.878.241 1.274.161.395.39.742.674 1.032.284.29.637.526 1.045.693.408.173.86.26 1.342.26 1.397 0 2.262-.637 2.782-1.23l-1.187-.904c-.248.297-.841.699-1.583.699-.464 0-.847-.105-1.138-.321a1.588 1.588 0 0 1-.593-.872l-.019-.056h4.915v-.587c0-.451-.08-.872-.235-1.267a3.393 3.393 0 0 0-.661-1.033 3.013 3.013 0 0 0-1.02-.692 3.345 3.345 0 0 0-1.311-.248zm-16.297.118v6.256h1.651v-6.256zm16.278 1.286c1.132 0 1.664.797 1.664 1.255l-3.32.006c0-.458.525-1.255 1.656-1.261zm7.073 3.814a.606.606 0 0 0-.606.606.606.606 0 0 0 .606.606.606.606 0 0 0 .606-.606.606.606 0 0 0-.606-.606zm-.008.105a.5.5 0 0 1 .002 0 .5.5 0 0 1 .5.501.5.5 0 0 1-.5.5.5.5 0 0 1-.5-.5.5.5 0 0 1 .498-.5zm-.233.155v.699h.13v-.285h.093l.173.285h.136l-.18-.297a.191.191 0 0 0 .118-.056c.03-.03.05-.074.05-.136 0-.068-.02-.117-.063-.154-.037-.038-.105-.056-.185-.056zm.13.099h.154c.019 0 .037.006.056.012a.064.064 0 0 1 .037.031c.013.013.012.031.012.056a.124.124 0 0 1-.012.055.164.164 0 0 1-.037.031c-.019.006-.037.013-.056.013h-.154Z" />
                      </svg>
                      <span className="co__n">Intel</span>
                    </span>
                    <span className="co" style={{ '--d': '255ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Ouster</span>
                    </span>
                    <span className="co" style={{ '--d': '300ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Keyence</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">04</span>
                    <span className="h4">Actuators / joints / motion</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '180ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M1.478 10.016c.24 0 .59.046 1.046.14v.726a2.465 2.465 0 0 0-.946-.213c-.41 0-.615.118-.615.354 0 .088.041.16.124.216.069.045.258.14.568.286.446.208.743.388.89.541.176.182.264.417.264.705 0 .415-.172.73-.516.949-.279.176-.64.264-1.085.264-.375 0-.753-.046-1.133-.139v-.755c.41.135.774.203 1.09.203.437 0 .655-.121.655-.362a.302.302 0 0 0-.095-.227c-.065-.065-.232-.155-.5-.27-.481-.208-.795-.384-.94-.53a.999.999 0 0 1-.284-.73c0-.377.137-.666.413-.864.272-.196.626-.294 1.064-.294zm21.19 0c.246 0 .565.04.956.123l.09.016v.727a2.471 2.471 0 0 0-.948-.213c-.409 0-.612.118-.612.354 0 .088.04.16.123.216.066.043.256.139.57.286.443.208.74.388.889.541.176.182.264.417.264.705 0 .415-.172.73-.514.949-.28.176-.643.264-1.087.264-.376 0-.754-.046-1.134-.139v-.755c.407.135.77.203 1.09.203.437 0 .655-.121.655-.362 0-.09-.03-.166-.092-.227-.066-.065-.233-.155-.503-.27-.48-.206-.793-.382-.94-.53a.997.997 0 0 1-.284-.732c0-.376.137-.664.413-.862.272-.196.627-.294 1.064-.294zm-12.674.066l.92 2.444.942-2.444h1.257v3.825h-.968v-2.708l-1.072 2.747h-.632l-1.052-2.747v2.708H8.67v-3.825zm-5.587 0v3.825H3.386v-3.825zm3.554 0v.692H6.327v.864H7.75v.63H6.327v.908h1.677v.73h-2.66v-3.824zm8.707 0v.692h-1.634v.864h1.422v.63h-1.422v.908h1.677v.73H14.05v-3.824zm1.898 0l1.255 2.56v-2.56h.719v3.825h-1.15l-1.288-2.595v2.595h-.72v-3.825z" />
                      </svg>
                      <span className="co__n">Siemens</span>
                    </span>
                    <span className="co" style={{ '--d': '225ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M13.086 16.594v-4.427h3.035c.25.418.362.947.362 1.476 0 1.559-1.17 2.867-2.84 2.951zm-.279-4.455v4.455h-2.784v-4.455zm3.147-.278h-2.868V7.406h.668c1.086 0 1.949.863 1.949 1.949 0 .64-.334 1.225-.835 1.587.417.223.807.529 1.086.919m-3.147-4.455v4.455h-2.784V7.406zm7.796 9.188v-4.427h3.035c.251.418.362.947.362 1.476 0 1.559-1.169 2.867-2.84 2.951zm-.278-4.455v4.455h-2.784v-4.455zm3.146-.278h-2.868V7.406h.668c1.086 0 1.949.863 1.949 1.949 0 .64-.334 1.225-.835 1.587.418.223.808.529 1.086.919m-3.146-4.455v4.455h-2.784V7.406zM1.587 12.139h2.868v2.506H2.979l-.668 1.949H0zm2.868-4.733v4.455H1.671l1.587-4.455zm.278 7.239v-2.506h2.868l1.587 4.455H6.877l-.668-1.949zm2.784-2.784H4.733V7.406H5.93z" />
                      </svg>
                      <span className="co__n">ABB</span>
                    </span>
                    <span className="co" style={{ '--d': '270ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Harmonic Drive</span>
                    </span>
                    <span className="co" style={{ '--d': '315ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">maxon</span>
                    </span>
                    <span className="co" style={{ '--d': '360ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Nabtesco</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">05</span>
                    <span className="h4">Robot hands / end effectors</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '240ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">SCHUNK</span>
                    </span>
                    <span className="co" style={{ '--d': '285ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Robotiq</span>
                    </span>
                    <span className="co" style={{ '--d': '330ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">OnRobot</span>
                    </span>
                    <span className="co" style={{ '--d': '375ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Shadow Robot</span>
                    </span>
                    <span className="co" style={{ '--d': '420ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Universal Robots</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">06</span>
                    <span className="h4">Batteries / power / thermal</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '300ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">CATL</span>
                    </span>
                    <span className="co" style={{ '--d': '345ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M14.522 14.078h3.27v1.33h-4.847v-6.83h1.577v5.5zm6.74-1.274h1.284v1.195c-.236.09-.698.18-1.137.18-1.42 0-1.893-.721-1.893-2.186 0-1.398.45-2.221 1.869-2.221.791 0 1.24.248 1.612.722l.982-.903c-.6-.855-1.646-1.114-2.629-1.114-2.208 0-3.368 1.205-3.368 3.504 0 2.288 1.047 3.528 3.358 3.528 1.06 0 2.096-.27 2.66-.665V11.53h-2.739v1.274zM5.291 6.709a5.29 5.29 0 1 1 0 10.582 5.291 5.291 0 1 1 0-10.582m3.16 8.457a4.445 4.445 0 0 0 1.31-3.161v-.242l-.22.001H6.596v.494h2.662l-.001.015a3.985 3.985 0 0 1-3.965 3.708 3.95 3.95 0 0 1-2.811-1.165 3.952 3.952 0 0 1-1.164-2.811c0-1.061.414-2.059 1.164-2.81a3.951 3.951 0 0 1 2.81-1.164l.252.003v-.495l-.251-.003a4.475 4.475 0 0 0-4.47 4.469c0 1.194.465 2.316 1.309 3.161a4.444 4.444 0 0 0 3.16 1.31 4.444 4.444 0 0 0 3.162-1.31m-2.91-1.297V9.644H5.04v4.72h1.556v-.495H5.543zm-1.265-3.552a.676.676 0 1 0-.675.674.676.676 0 0 0 .675-.674" />
                      </svg>
                      <span className="co__n">LG Energy Solution</span>
                    </span>
                    <span className="co" style={{ '--d': '390ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19.8166 10.2808l.0459 2.6934h-.023l-.7793-2.6934h-1.2837v3.3925h.8481l-.0458-2.785h.023l.8366 2.785h1.2264v-3.3925zm-16.149 0l-.6418 3.427h.9284l.4699-3.1175h.0229l.4585 3.1174h.9169l-.6304-3.4269zm5.1805 0l-.424 2.6132h-.023l-.424-2.6132H6.5788l-.0688 3.427h.8596l.023-3.0832h.0114l.573 3.0831h.8711l.5731-3.083h.023l.0228 3.083h.8596l-.0802-3.4269zm-7.2664 2.4527c.0343.0802.0229.1949.0114.2522-.0229.1146-.1031.2292-.3324.2292-.2177 0-.3438-.126-.3438-.3095v-.3323H0v.2636c0 .7679.6074.9971 1.2493.9971.6189 0 1.1346-.2178 1.2149-.7794.0458-.298.0114-.4928 0-.5616-.1605-.722-1.467-.9283-1.5588-1.3295-.0114-.0688-.0114-.1375 0-.1834.023-.1146.1032-.2292.3095-.2292.2063 0 .321.126.321.3095v.2063h.8595v-.2407c0-.745-.6762-.8596-1.1576-.8596-.6074 0-1.1117.2063-1.2034.7564-.023.149-.0344.2866.0114.4585.1376.7106 1.364.9169 1.5358 1.3524m11.152 0c.0343.0803.0228.1834.0114.2522-.023.1146-.1032.2292-.3324.2292-.2178 0-.3438-.126-.3438-.3095v-.3323h-.917v.2636c0 .7564.596.9857 1.2379.9857.6189 0 1.1232-.2063 1.2034-.7794.0459-.298.0115-.4814 0-.5616-.1375-.7106-1.4327-.9284-1.5243-1.318-.0115-.0688-.0115-.1376 0-.1835.0229-.1146.1031-.2292.3094-.2292.1948 0 .321.126.321.3095v.2063h.848v-.2407c0-.745-.6647-.8596-1.146-.8596-.6075 0-1.1004.1948-1.192.7564-.023.149-.023.2866.0114.4585.1376.7106 1.341.9054 1.513 1.3524m2.8882.4585c.2407 0 .3094-.1605.3323-.2522.0115-.0343.0115-.0917.0115-.126v-2.533h.871v2.4642c0 .0688 0 .1948-.0114.2292-.0573.6419-.5616.8482-1.192.8482-.6303 0-1.1346-.2063-1.192-.8482 0-.0344-.0114-.1604-.0114-.2292v-2.4642h.871v2.533c0 .0458 0 .0916.0115.126 0 .0917.0688.2522.3095.2522m7.1518-.0344c.2522 0 .3324-.1605.3553-.2522.0115-.0343.0115-.0917.0115-.126v-.4929h-.3553v-.5043H24v.917c0 .0687 0 .1145-.0115.2292-.0573.6303-.596.8481-1.2034.8481-.6075 0-1.1461-.2178-1.2034-.8481-.0115-.1147-.0115-.1605-.0115-.2293v-1.444c0-.0574.0115-.172.0115-.2293.0802-.6419.596-.8482 1.2034-.8482s1.1347.2063 1.2034.8482c.0115.1031.0115.2292.0115.2292v.1146h-.8596v-.1948s0-.0803-.0115-.1261c-.0114-.0802-.0802-.2521-.3438-.2521-.2521 0-.321.1604-.3438.2521-.0115.0458-.0115.1032-.0115.1605v1.5702c0 .0458 0 .0916.0115.126 0 .0917.0917.2522.3323.2522" />
                      </svg>
                      <span className="co__n">Samsung SDI</span>
                    </span>
                    <span className="co" style={{ '--d': '435ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3.157 11.4852c.0399-.6914-.4884-1.2842-1.1798-1.324H0v3.58h1.084v-1.1h.66c.166 0 .333-.02.496-.059.497-.103.87-.52.917-1.025v-.072zm-1.081.005a.35.35 0 0 1-.337.301c-.081.007-.15.007-.23.007h-.425v-.777h.632a.36.36 0 0 1 .36.326.658.658 0 0 1 0 .143zm3.6781 1.45c0-.278-.01-.511-.01-.786a1.654 1.654 0 0 0-.057-.42.666.666 0 0 0-.332-.43 1.046 1.046 0 0 0-.316-.118 2.63 2.63 0 0 0-1.065-.02c-.1.015-.197.043-.29.082a.77.77 0 0 0-.455.5.597.597 0 0 0-.024.261.124.124 0 0 0 .014.048l.86.02a.386.386 0 0 1 .025-.153.262.262 0 0 1 .162-.162.49.49 0 0 1 .342 0 .23.23 0 0 1 .156.157.15.15 0 0 1-.02.13.22.22 0 0 1-.1.078l-.074.024c-.113.03-.228.055-.343.075a6.7928 6.7928 0 0 0-.276.05 3.2483 3.2483 0 0 0-.365.095.787.787 0 0 0-.295.173.621.621 0 0 0-.205.393.792.792 0 0 0 .012.299.71.71 0 0 0 .509.54c.277.084.574.068.841-.043a.83.83 0 0 0 .344-.248c.018.059.038.117.057.176.012.032.03.061.051.087h.948a.414.414 0 0 1-.068-.207c-.0138-.2-.0225-.4004-.026-.601zm-.956-.088a.431.431 0 0 1-.067.193.406.406 0 0 1-.182.145.627.627 0 0 1-.21.054.453.453 0 0 1-.163-.013.244.244 0 0 1-.12-.074.204.204 0 0 1-.057-.106.17.17 0 0 1 .064-.174.314.314 0 0 1 .105-.063c.095-.035.19-.066.288-.093.118-.034.232-.078.342-.131a.907.907 0 0 1 0 .262zm3.262-1.712a1.038 1.038 0 0 0-.755.054 1.662 1.662 0 0 0-.393.262l-.023-.27h-.919v2.559h.982v-1.42a.413.413 0 0 1 .06-.221.383.383 0 0 1 .482-.16c.081.032.142.1.167.183.013.043.02.087.02.131v1.484h1.01v-1.652a1.205 1.205 0 0 0-.06-.394.822.822 0 0 0-.572-.558l.001.002zm5.9501 1.25a1.076 1.076 0 0 0-.42-.231l-.106-.03a4.543 4.543 0 0 0-.58-.122 1.8502 1.8502 0 0 1-.156-.03.3.3 0 0 1-.068-.024.117.117 0 0 1-.059-.152v-.008a.222.222 0 0 1 .131-.105.491.491 0 0 1 .316 0c.107.03.178.133.17.244h.902a.9.9 0 0 0-.055-.31.551.551 0 0 0-.184-.255.848.848 0 0 0-.242-.138 1.196 1.196 0 0 0-.262-.073 2.627 2.627 0 0 0-.642-.037 2.033 2.033 0 0 0-.366.054 1.082 1.082 0 0 0-.444.211.693.693 0 0 0-.28.526.72.72 0 0 0 .052.316.675.675 0 0 0 .393.393c.09.036.183.064.278.082l.554.104c.07.01.138.028.205.051.06.018.103.07.113.131a.19.19 0 0 1-.052.176.304.304 0 0 1-.17.086.492.492 0 0 1-.262-.025.368.368 0 0 1-.105-.061.263.263 0 0 1-.089-.131.41.41 0 0 1-.02-.138h-.932v.055a.773.773 0 0 0 .256.555.99.99 0 0 0 .426.24c.329.098.676.12 1.014.065.16-.023.313-.073.455-.148a.935.935 0 0 0 .176-.118.778.778 0 0 0 .246-.852.632.632 0 0 0-.193-.302v.001zm6.1982-2.226h.957v.676h-.957v-.676zm0 1.024h.957v2.558h-.957v-2.558zm2.872 1.505a1.1666 1.1666 0 0 1-.018.154.393.393 0 0 1-.096.199.299.299 0 0 1-.185.098.364.364 0 0 1-.316-.1.53.53 0 0 1-.152-.26 1.168 1.168 0 0 1 .012-.703.41.41 0 0 1 .178-.232.36.36 0 0 1 .407.017c.092.068.153.17.17.284h.874a.78.78 0 0 0-.09-.417 1.12 1.12 0 0 0-.724-.564 1.711 1.711 0 0 0-.806-.02c-.48.094-.863.456-.984.93a1.383 1.383 0 0 0-.031.621c.023.149.075.291.152.42.095.171.227.32.385.435.189.148.416.239.655.262.18.02.36.012.538-.025a1.24 1.24 0 0 0 .685-.38.928.928 0 0 0 .263-.719h-.917zm-3.704-1.553a1.038 1.038 0 0 0-.755.054 1.656 1.656 0 0 0-.393.262l-.031-.27h-.9181v2.559h.984v-1.428a.425.425 0 0 1 .06-.221.393.393 0 0 1 .484-.16c.08.033.14.1.164.183a.453.453 0 0 1 .021.14v1.483h1.016v-1.652a1.2 1.2 0 0 0-.06-.394.822.822 0 0 0-.572-.558v.002zm-7.8792 1.8c0-.278-.01-.511-.012-.786 0-.142-.018-.283-.054-.42a.675.675 0 0 0-.333-.43 1.056 1.056 0 0 0-.315-.118 2.637 2.637 0 0 0-1.067-.02c-.1.015-.196.043-.289.082a.766.766 0 0 0-.456.5.617.617 0 0 0-.025.261.149.149 0 0 0 .015.048l.86.02a.384.384 0 0 1 .024-.153.262.262 0 0 1 .163-.162.49.49 0 0 1 .342 0 .23.23 0 0 1 .156.157.15.15 0 0 1-.021.13.213.213 0 0 1-.098.078l-.075.024c-.113.03-.228.055-.343.075a6.3141 6.3141 0 0 0-.274.05 3.2042 3.2042 0 0 0-.366.095.762.762 0 0 0-.296.173.617.617 0 0 0-.21.393.753.753 0 0 0 .012.299c.056.26.252.469.508.54.277.084.575.068.842-.043a.808.808 0 0 0 .335-.245c.017.058.036.116.057.173.01.032.029.062.052.087h.948a.418.418 0 0 1-.054-.207 13.4697 13.4697 0 0 1-.026-.601zm-.97-.084a.435.435 0 0 1-.07.189.371.371 0 0 1-.167.145.656.656 0 0 1-.205.054.466.466 0 0 1-.175-.015.248.248 0 0 1-.122-.073.214.214 0 0 1-.055-.105.172.172 0 0 1 .057-.17.344.344 0 0 1 .105-.063 4.83 4.83 0 0 1 .288-.093c.118-.035.233-.079.344-.131.01.087.01.175 0 .262zm5.483-1.72a1.858 1.858 0 0 0-.577 0 1.33 1.33 0 0 0-.747.371 1.21 1.21 0 0 0-.383.798c-.02.185-.003.372.048.551.073.278.239.522.47.693.147.117.32.197.504.235.26.055.527.055.787 0 .184-.038.359-.118.507-.235.23-.17.3961-.415.4681-.693a1.42 1.42 0 0 0 .05-.55 1.208 1.208 0 0 0-.383-.799 1.33 1.33 0 0 0-.743-.37l-.001-.001zm.06 1.814a.388.388 0 0 1-.513.193.371.371 0 0 1-.194-.193.903.903 0 0 1-.072-.246 1.42 1.42 0 0 1 .012-.515.657.657 0 0 1 .1-.247.374.374 0 0 1 .622 0 .627.627 0 0 1 .105.247c.034.17.038.344.01.515a.885.885 0 0 1-.07.246z" />
                      </svg>
                      <span className="co__n">Panasonic</span>
                    </span>
                    <span className="co" style={{ '--d': '480ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">BYD</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">07</span>
                    <span className="h4">Materials / structure</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '360ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Toray</span>
                    </span>
                    <span className="co" style={{ '--d': '405ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Hexcel</span>
                    </span>
                    <span className="co" style={{ '--d': '450ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">BASF</span>
                    </span>
                    <span className="co" style={{ '--d': '495ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Covestro</span>
                    </span>
                    <span className="co" style={{ '--d': '540ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">DuPont</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">08</span>
                    <span className="h4">Simulation / training / robot OS</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '420ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z" />
                      </svg>
                      <span className="co__n">NVIDIA</span>
                    </span>
                    <span className="co" style={{ '--d': '465ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2.807 0C1.353 0 .173 1.22.173 2.722c0 1.504 1.18 2.723 2.634 2.723 1.455 0 2.635-1.22 2.635-2.723S4.262 0 2.807 0zM12 0c-1.455 0-2.634 1.22-2.634 2.722 0 1.504 1.18 2.723 2.634 2.723 1.455 0 2.634-1.22 2.634-2.723S13.454 0 12 0zm9.193 0c-1.455 0-2.635 1.22-2.635 2.722 0 1.504 1.18 2.723 2.635 2.723 1.455 0 2.634-1.22 2.634-2.723S22.647 0 21.193 0zM2.807 9.277C1.353 9.277.173 10.497.173 12s1.18 2.722 2.634 2.722c1.455 0 2.635-1.219 2.635-2.722 0-1.504-1.18-2.723-2.635-2.723zm9.193 0c-1.455 0-2.634 1.22-2.634 2.723s1.18 2.722 2.634 2.722c1.455 0 2.634-1.219 2.634-2.722 0-1.504-1.18-2.723-2.634-2.723zm9.193 0c-1.455 0-2.635 1.22-2.635 2.723s1.18 2.722 2.635 2.722c1.455 0 2.634-1.219 2.634-2.722 0-1.504-1.18-2.723-2.634-2.723zM2.807 18.555c-1.454 0-2.634 1.22-2.634 2.722C.173 22.781 1.353 24 2.807 24c1.455 0 2.635-1.22 2.635-2.723s-1.18-2.722-2.635-2.722zm9.193 0c-1.455 0-2.634 1.22-2.634 2.722C9.366 22.781 10.546 24 12 24c1.455 0 2.634-1.22 2.634-2.723s-1.18-2.722-2.634-2.722zm9.193 0c-1.455 0-2.635 1.22-2.635 2.722 0 1.504 1.18 2.723 2.635 2.723 1.455 0 2.634-1.22 2.634-2.723s-1.18-2.722-2.634-2.722z" />
                      </svg>
                      <span className="co__n">ROS</span>
                    </span>
                    <span className="co" style={{ '--d': '510ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z" />
                      </svg>
                      <span className="co__n">Unity</span>
                    </span>
                    <span className="co" style={{ '--d': '555ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Gazebo</span>
                    </span>
                    <span className="co" style={{ '--d': '600ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">MuJoCo</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
                <div className="smc">
                  <div className="smc__h">
                    <span className="smc__n">09</span>
                    <span className="h4">Humanoid OEMs</span>
                  </div>
                  <div className="smc__wall">
                    <span className="co" style={{ '--d': '480ms' }}>
                      <svg className="co__m" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 5.362l2.475-3.026s4.245.09 8.471 2.054c-1.082 1.636-3.231 2.438-3.231 2.438-.146-1.439-1.154-1.79-4.354-1.79L12 24 8.619 5.034c-3.18 0-4.188.354-4.335 1.792 0 0-2.146-.795-3.229-2.43C5.28 2.431 9.525 2.34 9.525 2.34L12 5.362l-.004.002H12v-.002zm0-3.899c3.415-.03 7.326.528 11.328 2.28.535-.968.672-1.395.672-1.395C19.625.612 15.528.015 12 0 8.472.015 4.375.61 0 2.349c0 0 .195.525.672 1.396C4.674 1.989 8.585 1.435 12 1.46v.003z" />
                      </svg>
                      <span className="co__n">Tesla</span>
                    </span>
                    <span className="co" style={{ '--d': '525ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Figure</span>
                    </span>
                    <span className="co" style={{ '--d': '570ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Agility Robotics</span>
                    </span>
                    <span className="co" style={{ '--d': '615ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Unitree</span>
                    </span>
                    <span className="co" style={{ '--d': '660ms' }}>
                      <span className="co__m co__m--dot" aria-hidden="true" />
                      <span className="co__n">Boston Dynamics</span>
                    </span>
                  </div>
                  <p className="smc__c">Contested &middot; and others</p>
                </div>
              </div>
              <div className="smap__gap">
                <span className="smc__n">10</span>
                <div>
                  <p className="smap__l">Safety &amp; verification</p>
                  <div className="smap__t" />
                  <p className="smap__c">No incumbent</p>
                </div>
                <span className="smap__m">
                  <b />
                  Chidakashi
                </span>
              </div>
              <div className="smap__k">
                <i>
                  <span className="co__m co__m--dot" />
                  Incumbents present
                </i>
                <i>
                  <b style={{ border: '1px dashed rgba(238,107,107,.6)' }} />
                  Nobody
                </i>
              </div>
            </div>
            <div className="grid g2" style={{ marginTop: 'clamp(30px,4vw,46px)', alignItems: 'stretch' }}>
              <div className="card rv">
                <p className="mono">Where the field actually is</p>
                <div style={{ marginTop: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                    <p className="sm" style={{ margin: '0', color: 'var(--fg)' }}>Can walk, lift, navigate</p>
                    <span className="pill pill--o">Solved</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                    <p className="sm" style={{ margin: '0', color: 'var(--fg)' }}>Can answer questions</p>
                    <span className="pill pill--o">Solved</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                    <p className="sm" style={{ margin: '0', color: 'var(--fg)' }}>Allowed into a home</p>
                    <span className="pill pill--c">Unsolved</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                    <p className="sm" style={{ margin: '0', color: 'var(--fg)' }}>Accepted in a hospital</p>
                    <span className="pill pill--c">Unsolved</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                    <p className="sm" style={{ margin: '0', color: 'var(--fg)' }}>Left alone with a child</p>
                    <span className="pill pill--c">Unsolved</span>
                  </div>
                </div>
              </div>
              <div className="card rv" style={{ transitionDelay: '.08s', borderColor: 'rgba(238,107,107,.4)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <blockquote className="h3 bal" style={{ fontWeight: '600', lineHeight: '1.22' }}>&ldquo;A robot that can carry boxes but makes humans instinctively uncomfortable is not a product. It is a liability.&rdquo;</blockquote>
                <p className="xs" style={{ marginTop: '20px', color: 'var(--accent)' }}>A humanoid kicked a child at an amusement park &mdash; China, June 2024.</p>
                <a className="tl" style={{ marginTop: '16px' }} href="/kavach">
                  The documented incidents
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* 05 BENCHMARK */}
        <section className="chapter" id="s5">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>05</b>
                  Benchmarked &amp; published
                </p>
                <h2 className="h2 bal open__h">
                  The highest published
                  <br />
                  safety scores.
                </h2>
              </div>
              <div>
                <p className="open__l">
                  <span style={{ color: 'var(--accent)', fontWeight: '700' }}>1.00</span>
                  prompt safety and
                  <span style={{ color: 'var(--accent)', fontWeight: '700' }}>0.91</span>
                  response safety, on models already in production.
                </p>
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
            <div className="grid g3" style={{ marginTop: '18px' }}>
              <div className="card rv" style={{ transitionDelay: '0.00s' }}>
                <h3 className="h4">More accurate</h3>
                <p className="sm" style={{ marginTop: '8px' }}>Beats every flagship model in the set on both measures.</p>
              </div>
              <div className="card rv" style={{ transitionDelay: '0.07s' }}>
                <h3 className="h4">Inside the loop</h3>
                <p className="sm" style={{ marginTop: '8px' }}>Verdicts at control-loop latency, not datacenter latency.</p>
              </div>
              <div className="card rv" style={{ transitionDelay: '0.14s' }}>
                <h3 className="h4">Harder to break</h3>
                <p className="sm" style={{ marginTop: '8px' }}>The margin widens under multi-turn escalation and injection.</p>
              </div>
            </div>
            <div className="grid g3" style={{ marginTop: '18px' }}>
              <div className="card rv" data-lit style={{ transitionDelay: '0.00s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <span className="h3">Kavach</span>
                  <span className="pill pill--c">v2</span>
                </div>
                <p className="h4" style={{ marginTop: '12px' }}>Benchmarked and published</p>
                <p className="sm" style={{ marginTop: '7px' }}>The scores above.</p>
              </div>
              <div className="card rv" data-lit style={{ transitionDelay: '0.08s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <span className="h3">Kavach</span>
                  <span className="pill pill--c">v3</span>
                </div>
                <p className="h4" style={{ marginTop: '12px' }}>Vision, audio, larger opponents</p>
                <p className="sm" style={{ marginTop: '7px' }}>Holds against frontier reasoning models.</p>
              </div>
              <div className="card rv" data-lit style={{ transitionDelay: '0.16s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <span className="h3">Kavach</span>
                  <span className="pill pill--c">v4</span>
                </div>
                <p className="h4" style={{ marginTop: '12px' }}>Into physical embodiment</p>
                <p className="sm" style={{ marginTop: '7px' }}>The same semantics over embodied action.</p>
              </div>
            </div>
            <a className="tl rv" style={{ marginTop: '26px' }} href="/kavach">
              The Kavach safety platform
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </section>
        {/* 06 DEPLOYMENTS */}
        <section className="chapter tint" id="s6">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>06</b>
                  In the field
                </p>
                <h2 className="h2 bal open__h">Factories. Classrooms. Games.</h2>
              </div>
              <div>
                <p className="open__l">Corporate partnerships, government mandates, real environments.</p>
              </div>
            </div>
            <div className="grid g3">
              <article className="card card--h rv" style={{ transitionDelay: '0.00s' }}>
                <div className="shot">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_X4zUmK-_o5CfBMf-V9uWUHEbPNOQJlB0r8Y-rAhm22quVd8g_EhTNYwiktF3dnziQsfnV-OkVkUmEY4YfoaRuphZHAPrwHyKHSSf3gLd3-F1KOLiH_KEMTPJ28QY0efc0eisRTzYeH2EGfr-rdIdcNBjZDyLdcb9Fajwcm7TomP7p-YJsrG6m6UDUe8TQaJYpavQNcD55se24LfqzK2v11wVRF9MkChibXv8VPdrGnKUDPQrM41V" alt="Industrial robot arm on a factory line" loading="lazy" decoding="async" />
                </div>
                <span className="pill pill--c" style={{ marginTop: '16px' }}>Factory</span>
                <h3 className="h3" style={{ marginTop: '12px' }}>Physical AI on the line</h3>
                <p className="sm" style={{ marginTop: '8px' }}>Robots on the floor, monitored for quality and safety.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>The Chidakashi action stack plans and executes across robots on the line, Chidakashi Perception drives continuous industrial monitoring, and every action is gated by Kavach before it reaches an actuator.</p>
                  </div>
                </details>
              </article>
              <article className="card card--h rv" style={{ transitionDelay: '0.08s' }}>
                <div className="shot">
                  {/* <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRSYAI-uSadfF54TrLIk_kctpnzgUxLUOa_GtR_V-Ue-6k8tismDhlFQLbHjXhcme2NsxCH6rISuaFx6mujXGULm3xA59CVrkX151l4JobZxN2Nc5G02MdsyZIaJAJZGmhF1crwO1SORy00dfAqAtS24qbfknERvjJzGzFb8fMGZWAzaYovYjb8HQwGOF-jLMMjdzVrnk4Do5C14hmlmly59kZfd5ku0vVuEc9e6ZGjJO5D8KqaIOP" alt="A robot interacting with a child" loading="lazy" decoding="async"> */}
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/education.jpg?v=1786519714" alt="A robot interacting with a child" loading="lazy" decoding="async" />
                </div>
                <span className="pill pill--c" style={{ marginTop: '16px' }}>Education</span>
                <h3 className="h3" style={{ marginTop: '12px' }}>Reading fluency, three languages</h3>
                <p className="sm" style={{ marginTop: '8px' }}>Assessed daily. Every interaction moderated by Kavach.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>Built on Shruti&rsquo;s speech understanding. Each child builds an egocentric understanding model that maps progress across the school year and surfaces classroom-level insight to teachers.</p>
                  </div>
                </details>
              </article>
              <article className="card card--h rv" style={{ transitionDelay: '0.16s' }}>
                <div className="shot">
                  {/* <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAA0CQAMxBywFxslbdJdywZ-DKxL3d1gJFJ7IOIsNztlHDYVi1IO4THt59soE_2bn667UxZBrU_lFsw5cXIMCjeRDvvX9hygUAw71fbSPqlfAjTp4dgj26FmeC2QXGp5zSSEo0sVyeXK4Vj7MAJjN4gfFTPmv9o3mVo9agK2mgXWjxq9LsH7HQJQB3f8YG8VNFyv6HrrH4cnJvxcN2r0Dk4b__x8M2_0UFJTFtvtwEJ3M1AK3ycich" alt="Game environment" loading="lazy" decoding="async"> */}
                  <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/gaming.jpg?v=1786520209" alt="Game environment" loading="lazy" decoding="async" />
                </div>
                <span className="pill pill--c" style={{ marginTop: '16px' }}>Gaming</span>
                <h3 className="h3" style={{ marginTop: '12px' }}>Kavach inside a gaming major</h3>
                <p className="sm" style={{ marginTop: '8px' }}>Shruti and Kavach powering NPCs, approved portfolio-wide.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>Running inside the customer&rsquo;s own stack. COPPA and child-safety compliance carried by the models themselves rather than a downstream filter &mdash; a regulatory and brand priority for the customer.</p>
                  </div>
                </details>
              </article>
            </div>
          </div>
        </section>
        {/* 07 DATA LAB */}
        <section className="chapter dark" id="s7">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>07</b>
                  Chidakashi Data Lab
                </p>
                <h2 className="h2 bal open__h">
                  Four streams. Four distributions
                  <br />
                  nobody else reaches.
                </h2>
              </div>
              <div>
                <p className="open__l">Most of it arrives as a byproduct of operations already running.</p>
              </div>
            </div>
            <div className="rv">
              <div className="viz streams" role="img" aria-label="Four independent data-capture streams converging into one model.">
                <svg viewBox="0 0 700 340" preserveAspectRatio="xMidYMid meet">
                  <path className="flow" d="M150 46 C 320 46, 380 169, 545 169" fill="none" stroke="#EE6B6B" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '0.0s' }} />
                  <circle cx="150" cy="46" r="4.5" fill="#EE6B6B" />
                  <text className="lbl" x="138" y="49.5" textAnchor="end">Data factory</text>
                  <path className="flow" d="M150 128 C 320 128, 380 169, 545 169" fill="none" stroke="#EE6B6B" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '0.4s' }} />
                  <circle cx="150" cy="128" r="4.5" fill="#EE6B6B" />
                  <text className="lbl" x="138" y="131.5" textAnchor="end">Manufacturing</text>
                  <path className="flow" d="M150 210 C 320 210, 380 169, 545 169" fill="none" stroke="#EE6B6B" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '0.8s' }} />
                  <circle cx="150" cy="210" r="4.5" fill="#EE6B6B" />
                  <text className="lbl" x="138" y="213.5" textAnchor="end">Homes</text>
                  <path className="flow" d="M150 292 C 320 292, 380 169, 545 169" fill="none" stroke="#EE6B6B" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: '1.2s' }} />
                  <circle cx="150" cy="292" r="4.5" fill="#EE6B6B" />
                  <text className="lbl" x="138" y="295.5" textAnchor="end">Digital twin</text>
                  <circle className="core" cx="580" cy="169" r="46" fill="#EE6B6B" fillOpacity=".12" stroke="#EE6B6B" strokeWidth="1.5" />
                  <circle className="core" cx="580" cy="169" r="26" fill="#EE6B6B" fillOpacity=".9" />
                  <text className="lbl-b" x="580" y="245" textAnchor="middle">One model</text>
                  <text className="lbl" x="580" y="264" textAnchor="middle">Every class</text>
                </svg>
              </div>
            </div>
            <div className="grid g4" style={{ marginTop: 'clamp(0px,3vw,0px)' }}>
              <div className="card card--h rv" style={{ transitionDelay: '0.00s' }}>
                <p className="mono">Stream 01</p>
                <h3 className="h4" style={{ marginTop: '9px' }}>Data factory</h3>
                <p className="sm" style={{ marginTop: '8px' }}>40+ tools, 20+ household tasks, scored every run.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>Allo-centric cameras and tactile instrumentation across physical-AI embodiments: human egocentric video, force-torque, teleoperation and autonomous rollouts. Scoring drives success-rate optimisation, autonomy-level assessment and safety testing.</p>
                  </div>
                </details>
              </div>
              <div className="card card--h rv" style={{ transitionDelay: '0.07s' }}>
                <p className="mono">Stream 02</p>
                <h3 className="h4" style={{ marginTop: '9px' }}>Manufacturing</h3>
                <p className="sm" style={{ marginTop: '8px' }}>50+ instrumented stations. Real technique, real clutter.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>Time-synchronised egocentric video, depth and force telemetry off work already happening &mdash; the long-tail distribution industrial policies have to generalise over, segmented and labelled to the process step.</p>
                  </div>
                </details>
              </div>
              <div className="card card--h rv" style={{ transitionDelay: '0.14s' }}>
                <p className="mono">Stream 03</p>
                <h3 className="h4" style={{ marginTop: '9px' }}>Homes</h3>
                <p className="sm" style={{ marginTop: '8px' }}>The household distribution. Gloves and 3-camera rigs.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>The hardest distribution to buy and easiest to get wrong: variable lighting, clutter, soft objects and people moving unpredictably through the workspace.</p>
                  </div>
                </details>
              </div>
              <div className="card card--h rv" style={{ transitionDelay: '0.21s' }}>
                <p className="mono">Stream 04</p>
                <h3 className="h4" style={{ marginTop: '9px' }}>Digital twin</h3>
                <p className="sm" style={{ marginTop: '8px' }}>Every real trajectory, multiplied in simulation.</p>
                <details className="more">
                  <summary>
                    <i />
                    Detail
                  </summary>
                  <div className="more__b">
                    <p>Mirrors real premises to de-risk sim-to-real. Video-generation and world models synthesise additional egocentric viewpoints aligned to real captured data.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
        {/* 08 FLYWHEEL */}
        <section className="chapter" id="s8">
          <div className="wrap">
            <div className="open rv">
              <div>
                <p className="kicker">
                  <b>08</b>
                  The loop
                </p>
                <h2 className="h2 bal open__h">
                  The audit verdict is
                  <br />
                  the reward signal.
                </h2>
              </div>
              <div>
                <p className="open__l">The fleet&rsquo;s own experience trains the next version. One loop, every model class.</p>
              </div>
            </div>
            <div className="viz wheel" role="img" aria-label="A five-stage closed loop: deploy, audit, improve, validate, release — returning to deploy.">
              <svg viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <linearGradient id="swp" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#EE6B6B" stopOpacity="0" />
                    <stop offset="100%" stopColor="#EE6B6B" stopOpacity=".95" />
                  </linearGradient>
                </defs>
                <circle cx="200" cy="200" r="136" fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="136" fill="none" stroke="currentColor" strokeOpacity=".07" strokeWidth="26" />
                <g className="wheel__sweep">
                  <path d="M200 64 A136 136 0 0 1 318 265" fill="none" stroke="url(#swp)" strokeWidth="26" strokeLinecap="round" />
                  <circle cx="200" cy="64" r="6" fill="#EE6B6B" />
                </g>
              </svg>
              <div className="wheel__hub">
                <b>
                  Audited outcome
                  <br />
                  = Reward signal
                </b>
                <span>Closed loop</span>
              </div>
              <div className="wn wn1" >
                <div className="wn__c" style={{ '--d': '0.00s' }}>
                  <span className="wn__n">1</span>
                  <p className="wn__t">Deploy</p>
                  <p className="wn__d">Edge, in the loop</p>
                </div>
              </div>
              <div className="wn wn2" >
                <div className="wn__c" style={{ '--d': '3.00s' }}>
                  <span className="wn__n">2</span>
                  <p className="wn__t">Audit</p>
                  <p className="wn__d">Cloud replays the trace</p>
                </div>
              </div>
              <div className="wn wn3" >
                <div className="wn__c" style={{ '--d': '6.00s' }}>
                  <span className="wn__n">3</span>
                  <p className="wn__t">Improve</p>
                  <p className="wn__d">Retrain in simulation</p>
                </div>
              </div>
              <div className="wn wn4" >
                <div className="wn__c" style={{ '--d': '9.00s' }}>
                  <span className="wn__n">4</span>
                  <p className="wn__t">Validate</p>
                  <p className="wn__d">Sim-to-real bench</p>
                </div>
              </div>
              <div className="wn wn5" >
                <div className="wn__c" style={{ '--d': '12.00s' }}>
                  <span className="wn__n">5</span>
                  <p className="wn__t">Release</p>
                  <p className="wn__d">Signed, versioned</p>
                </div>
              </div>
            </div>
            <div className="rv" style={{ marginTop: 'clamp(0px,4vw,0px)' }}>
              <div className="viz roster" style={{ overflow: 'visible' }} role="img" aria-label="All eight models — Drishti, Lipi, Shruti and Sparsh for perception; Kriya, Prana and Karma for action; Kavach for safety — are improved by the same five-stage loop.">
                <div className="roster__grid">
                  <div className="rgrp">
                    <div className="rgrp__h">
                      <b>Perception</b>
                      <span>grounds</span>
                    </div>
                    <div className="rgrp__p">
                      <span className="rmod">Drishti</span>
                      <span className="rmod">Lipi</span>
                      <span className="rmod">Shruti</span>
                      <span className="rmod">Sparsh</span>
                    </div>
                  </div>
                  <div className="rgrp">
                    <div className="rgrp__h">
                      <b>Action</b>
                      <span>plans</span>
                    </div>
                    <div className="rgrp__p">
                      <span className="rmod">Kriya</span>
                      <span className="rmod">Prana</span>
                      <span className="rmod">Karma</span>
                    </div>
                  </div>
                  <div className="rgrp rgrp--hot">
                    <div className="rgrp__h">
                      <b>Safety</b>
                      <span>verifies</span>
                    </div>
                    <div className="rgrp__p">
                      <span className="rmod rmod--hot">Kavach</span>
                    </div>
                  </div>
                </div>
                <div className="roster__rail">
                  <i />
                </div>
                <p className="roster__cap">
                  <span>
                    One loop &middot;
                    <b>all eight models</b>
                  </span>
                  <span>Release-gated throughout</span>
                </p>
              </div>
            </div>
            <div className="rv" style={{ marginTop: '16px' }}>
              <details className="more">
                <summary>
                  <i />
                  How the loop runs, stage by stage
                </summary>
                <div className="more__b">
                  <ul>
                    <li>
                      <strong>Deploy</strong>
                      &mdash; models run inside the control loop within a bounded latency and power envelope, emitting a signed trace of every inference.
                    </li>
                    <li>
                      <strong>Audit</strong>
                      &mdash; a high-reasoning world model replays that trace in the cloud, with no latency budget, adjudicating what the edge model perceived, planned and permitted.
                    </li>
                    <li>
                      <strong>Improve</strong>
                      &mdash; confirmed misses are reproduced in generated worlds; synthetic rollouts train candidates through RL and self-play, entirely off the real-time path.
                    </li>
                    <li>
                      <strong>Validate</strong>
                      &mdash; every candidate runs the same scenario suite in simulation and then on physical rigs, with no operator deciding what to try.
                    </li>
                    <li>
                      <strong>Release</strong>
                      &mdash; improvements ship only as versioned, signed artifacts, after regression against the full audited trail plus adversarial red-teaming.
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
