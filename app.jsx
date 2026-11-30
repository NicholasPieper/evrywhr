// EVRYWHR — main app: routing, masthead, hero, home sections, footer + Tweaks.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "archive",
  "palette": "Field",
  "displayFont": "Cormorant Garamond",
  "bodyFont": "Montserrat",
  "motion": 60,
  "chaos": 45,
  "density": "regular",
  "grain": true,
  "studioName": "EVRYWHR",
  "tagline": "Go everywhere, do everything.",
  "heroSub": "A creative travel studio. Films, photographs, objects & sound from the gap between the postcard and the place.",
  "manifesto": "We don't shoot destinations. We shoot the distance between a place's reputation and its reality.",
  "loreTitle": "The Lore",
  "loreLead": "Not an about page — a world. Drag the pieces around, open what you like, wander off. It's chaos on purpose."
}/*EDITMODE-END*/;

const DENSITY = { compact: 28, regular: 52, airy: 88 };
const GRAIN_URL = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const VIEW_FOR = { "Lore": "lore", "Projects": "projects", "Photography": "photography", "Dispatches": "dispatches", "Work With Us": "work", "Shop": "shop" };

// ---------- Masthead ---------------------------------------------------------
function Masthead({ theme, copy, go, view, cartCount, onCart }) {
  const NAV = window.EVRYWHR.NAV;
  const [sound, setSound] = useState(false);
  const isActive = (n) => {
    const v = VIEW_FOR[n];
    if (v === "lore") return view.name === "home";
    return view.name === v || (n === "Projects" && view.name === "project");
  };
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 60, display: "flex", alignItems: "center",
      justifyContent: "space-between", gap: 18, padding: "13px var(--pad)",
      borderBottom: `1px solid ${theme.line}`, background: theme.bg, backdropFilter: "blur(8px)"
    }}>
      <button onClick={() => go("home")} style={{ fontFamily: theme.fontLogo, fontWeight: 600, fontSize: 28, letterSpacing: "0.06em",
        background: "transparent", border: "none", cursor: "pointer", color: theme.ink, lineHeight: 1, padding: 0 }}>
        {copy.studioName}<span style={{ color: theme.accent }}>.</span>
      </button>
      <nav style={{ display: "flex", alignItems: "center", gap: 20 }} className="mast-nav">
        {NAV.map((n) => (
          <button key={n} onClick={() => go(VIEW_FOR[n])} className="navlink"
            style={{ fontFamily: theme.fontMono, fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase",
              color: isActive(n) ? theme.accent : theme.muted, background: "transparent", border: "none",
              cursor: "pointer", padding: 0 }}>{n}</button>
        ))}
        <button onClick={() => setSound((s) => !s)} title="ambient sound" className="sound-btn" style={{
          display: "flex", alignItems: "center", gap: 7, cursor: "pointer", background: "transparent",
          border: `1px solid ${theme.line}`, borderRadius: 999, padding: "6px 12px",
          fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
          color: sound ? theme.accent : theme.muted }}>
          <span style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 12 }}>
            {[0, 1, 2].map((i) => <span key={i} style={{ width: 2.5, background: "currentColor", borderRadius: 2,
              height: sound ? 12 : 5, animation: sound ? `eqbar 0.7s ease-in-out ${i * 0.12}s infinite alternate` : "none" }} />)}
          </span>
          {sound ? "on" : "sound"}
        </button>
        <button onClick={onCart} title="bag" style={{ position: "relative", cursor: "pointer",
          background: cartCount > 0 ? theme.accent2 : "transparent",
          border: cartCount > 0 ? "none" : `1px solid ${theme.line}`, borderRadius: 999, padding: "6px 12px", fontFamily: theme.fontMono,
          fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: cartCount > 0 ? theme.onAccent2 : theme.ink }}>
          Bag{cartCount > 0 ? ` · ${cartCount}` : ""}
        </button>
      </nav>
    </header>
  );
}

// ---------- Hero -------------------------------------------------------------
function Hero({ theme, motion, copy, go }) {
  const tickerDur = 40 - (motion / 100) * 24;
  const coords = "17.6°S 149.5°W · CORCOVADO · 43.0°N 47.5°E · MICHOACÁN · TEAHUPO'O · THE DESERT · RANGIROA · ";
  const scrollLore = () => { const el = document.getElementById("lore");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: "smooth" }); };
  const onPhoto = "#f7f4ee";
  const onPhotoMuted = "rgba(247,244,238,0.84)";
  return (
    <section id="top" style={{ position: "relative" }}>
      <div style={{ position: "relative", width: "100%", minHeight: "clamp(580px, 90vh, 960px)",
        display: "flex", alignItems: "flex-end", overflow: "hidden",
        backgroundImage: "url('assets/hero-wave.jpg')", backgroundSize: "cover", backgroundPosition: "center 42%" }}>
        {/* legibility scrim */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
          background: "linear-gradient(180deg, oklch(0.16 0.04 240 / 0.34) 0%, transparent 20%, transparent 34%, oklch(0.12 0.03 240 / 0.42) 64%, oklch(0.09 0.03 240 / 0.74) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
          background: "linear-gradient(90deg, oklch(0.10 0.03 240 / 0.55) 0%, oklch(0.10 0.03 240 / 0.12) 40%, transparent 62%)" }} />
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(120% 80% at 18% 100%, oklch(0.09 0.03 240 / 0.5) 0%, transparent 60%)" }} />

        <div style={{ position: "relative", width: "100%", padding: "clamp(28px,5vw,70px) var(--pad) clamp(30px,4vw,52px)" }}>
          <Eyebrow theme={theme} color={onPhoto}>Creative Travel Studio · Est. Everywhere</Eyebrow>
          <h1 style={{ fontFamily: theme.fontLogo, fontWeight: 600, margin: "10px 0 0", color: onPhoto,
            fontSize: "clamp(72px, 17vw, 250px)", lineHeight: 0.86, letterSpacing: "0.01em",
            textShadow: "0 2px 40px oklch(0.12 0.03 240 / 0.4)" }}>{copy.studioName}</h1>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap",
            gap: "clamp(20px,4vw,60px)", marginTop: "clamp(18px,2.4vw,30px)" }}>
            <div style={{ maxWidth: 600 }}>
              <p style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(24px,3.2vw,42px)",
                lineHeight: 1.04, margin: "0 0 14px", letterSpacing: "-0.01em", color: onPhoto,
                textShadow: "0 1px 24px oklch(0.12 0.03 240 / 0.5)" }}>{copy.tagline}</p>
              <p style={{ fontFamily: theme.fontBody, fontSize: 17.5, lineHeight: 1.6, color: onPhotoMuted,
                maxWidth: 520, margin: 0, textWrap: "pretty", textShadow: "0 1px 18px oklch(0.12 0.03 240 / 0.5)" }}>{copy.heroSub}</p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button onClick={scrollLore} className="btn-primary" style={{ fontFamily: theme.fontMono, fontSize: 12,
                letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", padding: "13px 22px",
                borderRadius: 999, border: "none", background: theme.accent, color: theme.dark ? "#15130f" : "#faf7f0" }}>
                Enter the Lore →</button>
              <button onClick={() => go("projects")} style={{ fontFamily: theme.fontMono, fontSize: 12,
                letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", padding: "13px 22px",
                borderRadius: 999, color: theme.onAccent2, background: theme.accent2, border: "none" }}>
                See the work</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${theme.line}`, borderBottom: `1px solid ${theme.line}`,
        overflow: "hidden", whiteSpace: "nowrap", padding: "10px 0" }}>
        <div style={{ display: "inline-block", animation: `marquee ${tickerDur}s linear infinite`,
          fontFamily: theme.fontMono, fontSize: 12, letterSpacing: "0.18em", color: theme.muted }}>
          {coords + coords}
        </div>
      </div>
    </section>
  );
}

// ---------- Manifesto strip --------------------------------------------------
function ManifestoStrip({ theme, copy }) {
  return (
    <section style={{ padding: "clamp(50px,8vw,110px) var(--pad)" }}>
      <div style={{ maxWidth: 1000 }}>
        <Eyebrow theme={theme}>The Creed</Eyebrow>
        <p style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(30px,5.2vw,72px)",
          lineHeight: 1.04, letterSpacing: "-0.015em", margin: "14px 0 0", textWrap: "balance" }}>{copy.manifesto}</p>
      </div>
    </section>
  );
}

// ---------- Home projects teaser --------------------------------------------
function ProjectRow({ p, i, theme, onOpen }) {
  const [hov, setHov] = useState(false);
  const imgLabel = (p.ph || p.name).toUpperCase();
  return (
    <button onClick={() => onOpen(p.id)} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: "block", width: "100%", textAlign: "left", color: theme.ink, cursor: "pointer",
        borderTop: `1px solid ${theme.line}`, borderLeft: "none", borderRight: "none", borderBottom: "none",
        padding: "22px var(--pad)", background: hov ? theme.surface : "transparent", transition: "background .25s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "54px 1fr auto", alignItems: "center", gap: 18,
        transform: hov ? "translateX(10px)" : "none", transition: "transform .3s cubic-bezier(.16,1,.3,1)" }}>
        <span style={{ fontFamily: theme.fontMono, fontSize: 12, color: theme.accent }}>{String(i + 1).padStart(2, "0")}</span>
        <div>
          <div style={{ fontFamily: theme.fontDisplay, fontSize: "clamp(26px,4vw,46px)", lineHeight: 1,
            letterSpacing: "-0.01em" }}>{p.name}</div>
          <div style={{ fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.04em", color: theme.muted,
            marginTop: 8, maxWidth: 540, overflow: "hidden", maxHeight: hov ? 60 : 0, opacity: hov ? 1 : 0,
            transition: "all .3s ease" }}>{p.blurb}</div>
        </div>
        <div style={{ textAlign: "right", fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.1em",
          textTransform: "uppercase", color: theme.muted }}>
          <div style={{ color: hov ? theme.accent2 : theme.muted }}>{p.kind}</div>
          <div style={{ marginTop: 4 }}>{p.coord}</div>
        </div>
      </div>
      {/* Expandable image area */}
      <div style={{ overflow: "hidden", maxHeight: hov ? 600 : 0, opacity: hov ? 1 : 0,
        transition: "max-height .5s cubic-bezier(.16,1,.3,1), opacity .35s ease" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, paddingTop: 18, paddingLeft: 72 }}>
          <Placeholder label={imgLabel + " · A"} theme={theme} height={220} />
          <Placeholder label={imgLabel + " · B"} theme={theme} height={220} />
        </div>
      </div>
    </button>
  );
}

function ProjectsTeaser({ theme, onOpen, go }) {
  const featured = ["gedo", "scarves", "scoby"];
  const list = featured
    .map((id) => window.EVRYWHR.PROJECTS.find((p) => p.id === id))
    .filter(Boolean);
  return (
    <section style={{ paddingTop: "clamp(30px,5vw,60px)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap",
        gap: 14, padding: "0 var(--pad) 20px" }}>
        <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(40px,8vw,96px)",
          lineHeight: 0.92, margin: 0, letterSpacing: "-0.015em" }}>Selected Work</h2>
        <button onClick={() => go("projects")} style={{ fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.14em",
          textTransform: "uppercase", color: theme.accent2, background: "transparent", border: "none", cursor: "pointer" }}>
          All projects →</button>
      </div>
      <div style={{ borderBottom: `1px solid ${theme.line}` }}>
        {list.map((p, i) => <ProjectRow key={p.id} p={p} i={i} theme={theme} onOpen={onOpen} />)}
      </div>
    </section>
  );
}

function FeaturedShop({ theme, onAdd, go }) {
  const p = window.EVRYWHR.SHOP.find((x) => x.id === "hoodie-gedo");
  const [h, setH] = useState(false);
  if (!p) return null;
  return (
    <section style={{ paddingTop: "clamp(40px,6vw,84px)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px,4vw,56px)",
        alignItems: "center", padding: "clamp(30px,4vw,56px) var(--pad)", borderTop: `1px solid ${theme.line}`,
        borderBottom: `1px solid ${theme.line}` }} className="feat-grid">
        <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
          style={{ position: "relative", overflow: "hidden", borderRadius: 3, cursor: "pointer" }}
          onClick={() => go("shop")}>
          <div style={{ transform: h ? "scale(1.03)" : "scale(1)", transition: "transform .6s ease" }}>
            <Placeholder label={p.ph} theme={theme} ratio="4 / 3" />
          </div>
        </div>
        <div>
          <Eyebrow theme={theme}>Featured · The Shop</Eyebrow>
          <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(32px,4.4vw,58px)",
            lineHeight: 0.98, margin: "16px 0 0", letterSpacing: "-0.015em" }}>{p.name}</h2>
          <p style={{ fontFamily: theme.fontBody, fontSize: "clamp(16px,1.4vw,19px)", lineHeight: 1.5,
            color: theme.muted, margin: "16px 0 0", maxWidth: 460 }}>{p.note}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", marginTop: 26 }}>
            <button className="ev-btn" onClick={() => onAdd(p)} style={{ padding: "13px 26px", borderRadius: 999,
              border: "none", cursor: "pointer", background: theme.accent, color: theme.dark ? "#15130f" : "#faf7f0",
              fontFamily: theme.fontMono, fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Add to bag · ${p.price}</button>
            <button onClick={() => go("shop")} style={{ fontFamily: theme.fontMono, fontSize: 11,
              letterSpacing: "0.14em", textTransform: "uppercase", color: theme.accent2, background: "transparent",
              border: "none", cursor: "pointer" }}>Shop all →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Footer -----------------------------------------------------------
function Footer({ theme, copy, go }) {
  const cols = [
    { h: "Explore", items: [["Lore", "lore"], ["Projects", "projects"], ["Dispatches", "dispatches"], ["Shop", "shop"]] },
    { h: "Work", items: [["Stays", "work"], ["Experiences", "work"], ["Products", "work"], ["Get a quote", "work"]] },
    { h: "Channels", items: [["YouTube", null], ["Instagram", null], ["TikTok", null], ["Spotify", null]] }
  ];
  return (
    <footer style={{ padding: "clamp(60px,9vw,120px) var(--pad) 40px", borderTop: `1px solid ${theme.line}`,
      background: theme.surface }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 28 }} className="foot-grid">
        <div>
          <Eyebrow theme={theme}>Work with us</Eyebrow>
          <p style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(28px,3.4vw,44px)",
            lineHeight: 1.05, margin: "12px 0 18px", letterSpacing: "-0.01em" }}>
            Got a place, a brand, or a wild idea? Let's go everywhere.</p>
          <a href="mailto:hello@evrywhr.studio" style={{ fontFamily: theme.fontMono, fontSize: 13, letterSpacing: "0.06em",
            color: theme.accent, textDecoration: "none", borderBottom: `1px solid ${theme.accent}`, paddingBottom: 2 }}>
            hello@evrywhr.studio</a>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div style={{ fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase",
              color: theme.muted, marginBottom: 14 }}>{c.h}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9, alignItems: "flex-start" }}>
              {c.items.map(([it, v]) => <button key={it} onClick={() => v && go(v)} className="navlink"
                style={{ fontFamily: theme.fontBody, fontSize: 16, color: theme.ink, background: "transparent",
                  border: "none", cursor: "pointer", padding: 0, textAlign: "left" }}>{it}</button>)}
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => go("home")} style={{ display: "block", width: "100%", textAlign: "left", marginTop: 56,
        fontFamily: theme.fontLogo, fontWeight: 600, fontSize: "clamp(60px,16vw,220px)", lineHeight: 0.88, letterSpacing: "0.01em",
        color: theme.ink, background: "transparent", border: "none", cursor: "pointer", padding: 0, overflow: "hidden" }}>
        {copy.studioName}<span style={{ color: theme.accent }}>.</span>
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginTop: 20,
        fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", color: theme.muted }}>
        <span>© {new Date().getFullYear()} {copy.studioName} Studio</span>
        <span>Go everywhere · do everything</span>
      </div>
    </footer>
  );
}

// ---------- Home -------------------------------------------------------------
function Home({ theme, t, copy, go, onOpenProject, onAdd }) {
  return (
    <React.Fragment>
      <Hero theme={theme} motion={t.motion} copy={copy} go={go} />
      <ManifestoStrip theme={theme} copy={copy} />
      <LoreWorld theme={theme} motion={t.motion} chaos={t.chaos} copy={copy} />
      <ProjectsTeaser theme={theme} onOpen={onOpenProject} go={go} />
      <FeaturedShop theme={theme} onAdd={onAdd} go={go} />
    </React.Fragment>
  );
}

// ---------- Tweaks panel -----------------------------------------------------
function Panel({ t, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Direction" />
      <TweakRadio label="World" value={t.direction} options={["archive", "signal"]} onChange={(v) => setTweak("direction", v)} />
      <TweakRadio label="Palette" value={t.palette} options={["Field", "Canyon", "Tide"]} onChange={(v) => setTweak("palette", v)} />
      <TweakSection label="Type" />
      <TweakSelect label="Display" value={t.displayFont} options={["Cormorant Garamond", "Syne", "Hanken Grotesk"]} onChange={(v) => setTweak("displayFont", v)} />
      <TweakSelect label="Body" value={t.bodyFont} options={["Montserrat", "Hanken Grotesk", "Syne"]} onChange={(v) => setTweak("bodyFont", v)} />
      <TweakSection label="Feel" />
      <TweakSlider label="Motion" value={t.motion} min={0} max={100} unit="%" onChange={(v) => setTweak("motion", v)} />
      <TweakSlider label="Chaos" value={t.chaos} min={0} max={100} unit="%" onChange={(v) => setTweak("chaos", v)} />
      <TweakRadio label="Density" value={t.density} options={["compact", "regular", "airy"]} onChange={(v) => setTweak("density", v)} />
      <TweakToggle label="Film grain" value={t.grain} onChange={(v) => setTweak("grain", v)} />
      <TweakSection label="Copy" />
      <TweakText label="Studio" value={t.studioName} onChange={(v) => setTweak("studioName", v)} />
      <TweakText label="Tagline" value={t.tagline} onChange={(v) => setTweak("tagline", v)} />
      <TweakText label="Lore title" value={t.loreTitle} onChange={(v) => setTweak("loreTitle", v)} />
    </TweaksPanel>
  );
}

// ---------- App --------------------------------------------------------------
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [view, setView] = useState({ name: "home" });
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  const theme = window.EVRYWHR.buildTheme(t);
  const pad = DENSITY[t.density] || DENSITY.regular;
  const copy = {
    studioName: t.studioName, tagline: t.tagline, heroSub: t.heroSub, manifesto: t.manifesto,
    loreKicker: "Not an about page", loreTitle: t.loreTitle, loreLead: t.loreLead
  };

  const go = useCallback((name, id) => {
    if (name === "lore") {
      setView({ name: "home" });
      setTimeout(() => { const el = document.getElementById("lore");
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: "smooth" }); }, 60);
      return;
    }
    setView({ name, id });
    window.scrollTo({ top: 0 });
  }, []);
  const openProject = (id) => go("project", id);

  const addToCart = (p) => { setCart((c) => ({ ...c, [p.id]: { ...p, qty: (c[p.id]?.qty || 0) + 1 } })); setCartOpen(true); };
  const changeQty = (id, d) => setCart((c) => {
    const n = { ...c }; const q = (n[id]?.qty || 0) + d;
    if (q <= 0) delete n[id]; else n[id] = { ...n[id], qty: q };
    return n;
  });
  const cartCount = Object.values(cart).reduce((s, it) => s + it.qty, 0);

  const rootStyle = {
    "--bg": theme.bg, "--ink": theme.ink, "--muted": theme.muted, "--line": theme.line,
    "--accent": theme.accent, "--accent2": theme.accent2, "--pad": `clamp(18px, ${pad / 14}vw, ${pad}px)`,
    background: theme.bg, color: theme.ink, minHeight: "100vh", fontFamily: theme.fontBody,
    transition: "background 0.4s ease, color 0.4s ease"
  };

  let body;
  if (view.name === "home") body = <Home theme={theme} t={t} copy={copy} go={go} onOpenProject={openProject} onAdd={addToCart} />;
  else if (view.name === "projects") body = <ProjectsIndex theme={theme} onOpen={openProject} />;
  else if (view.name === "project") body = <ProjectDetail id={view.id} theme={theme} onBack={() => go("projects")} onOpen={openProject} />;
  else if (view.name === "dispatches") body = <DispatchesView theme={theme} />;
  else if (view.name === "work") body = <WorkView theme={theme} />;
  else if (view.name === "shop") body = <ShopView theme={theme} onAdd={addToCart} />;
  else if (view.name === "photography") body = <PortfolioView theme={theme} />;

  return (
    <div style={rootStyle}>
      <style>{`
        .navlink{transition:color .2s ease}
        .navlink:hover{color:${theme.accent} !important}
        .btn-primary,.ev-btn{transition:transform .2s ease, filter .2s ease}
        .btn-primary:hover,.ev-btn:hover{transform:translateY(-2px);filter:brightness(1.04)}
        .ev-back:hover{color:${theme.accent} !important}
        input::placeholder,textarea::placeholder{color:${theme.muted}}
        @media(max-width:820px){
          .hero-grid,.detail-grid,.contact-grid,.feat-grid{grid-template-columns:1fr !important}
          .hero-art{min-height:300px !important}
          .foot-grid{grid-template-columns:1fr 1fr !important}
          .meta-row{grid-template-columns:1fr !important;gap:14px !important}
          .form-row{grid-template-columns:1fr !important}
          .dispatch-row{grid-template-columns:1fr !important;gap:8px !important}
          .mast-nav{gap:12px !important}
        }
      `}</style>

      <Masthead theme={theme} copy={copy} go={go} view={view} cartCount={cartCount} onCart={() => setCartOpen(true)} />
      {body}
      <Footer theme={theme} copy={copy} go={go} />

      <CartDrawer open={cartOpen} cart={cart} theme={theme} onClose={() => setCartOpen(false)} onQty={changeQty} />

      {t.grain && (
        <div style={{ position: "fixed", inset: 0, zIndex: 70, pointerEvents: "none", backgroundImage: GRAIN_URL,
          backgroundSize: "160px 160px", opacity: theme.grain, mixBlendMode: theme.dark ? "screen" : "multiply",
          animation: t.motion > 0 ? `grainshift ${1.2 - (t.motion / 100) * 0.7}s steps(3) infinite` : "none" }} />
      )}

      <Panel t={t} setTweak={setTweak} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
