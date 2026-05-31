// EVRYWHR — Work With Us: services + contact form.

function ServiceCard({ s, theme }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ borderTop: `1px solid ${theme.line}`, paddingTop: 18 }}>
      <div style={{ overflow: "hidden", borderRadius: 3, marginBottom: 16 }}>
        <div style={{ transform: h ? "scale(1.03)" : "scale(1)", transition: "transform .5s ease" }}>
          <Placeholder label={s.eg} theme={theme} ratio="16 / 10" />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <span style={{ fontFamily: theme.fontMono, fontSize: 12, color: theme.accent, paddingTop: 6 }}>{s.tag}</span>
        <h3 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(26px,3vw,40px)",
          lineHeight: 1.08, margin: 0, letterSpacing: "-0.01em" }}>{s.name}</h3>
      </div>
      <p style={{ fontFamily: theme.fontBody, fontSize: 16, lineHeight: 1.55, color: theme.muted,
        margin: "14px 0 0", textWrap: "pretty" }}>{s.blurb}</p>
    </div>
  );
}

function ContactForm({ theme }) {
  const [f, setF] = useState({ name: "", email: "", type: "Stays", budget: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const types = window.EVRYWHR.SERVICES.map((s) => s.name).concat(["Something else"]);

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 1;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) er.email = 1;
    if (!f.msg.trim()) er.msg = 1;
    setErr(er);
    if (Object.keys(er).length === 0) setSent(true);
  };

  const field = (k, label, type) => (
    <label style={{ display: "block" }}>
      <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase",
        color: err[k] ? theme.accent : theme.muted, display: "block", marginBottom: 7 }}>
        {label}{err[k] ? " · required" : ""}</span>
      <input value={f[k]} onChange={(e) => set(k, e.target.value)} type={type || "text"}
        style={{ width: "100%", padding: "12px 14px", background: theme.bg, color: theme.ink,
          border: `1px solid ${err[k] ? theme.accent : theme.line}`, borderRadius: 3, fontFamily: theme.fontBody,
          fontSize: 16, outline: "none" }} />
    </label>
  );

  if (sent) {
    return (
      <div style={{ padding: "44px 36px", background: theme.surface, border: `1px solid ${theme.line}`,
        borderRadius: 4, textAlign: "center" }}>
        <div style={{ fontSize: 38, color: theme.accent2 }}>✦</div>
        <h3 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: 34, margin: "10px 0 8px" }}>
          Message launched.</h3>
        <p style={{ fontFamily: theme.fontBody, fontSize: 16.5, color: theme.muted, margin: 0 }}>
          We read everything. Expect a reply from a strange timezone — usually within a few days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row">
        {field("name", "Your name")}
        {field("email", "Email", "email")}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row">
        <label style={{ display: "block" }}>
          <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase",
            color: theme.muted, display: "block", marginBottom: 7 }}>Project type</span>
          <select value={f.type} onChange={(e) => set("type", e.target.value)}
            style={{ width: "100%", padding: "12px 14px", background: theme.bg, color: theme.ink,
              border: `1px solid ${theme.line}`, borderRadius: 3, fontFamily: theme.fontBody, fontSize: 16, outline: "none" }}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        {field("budget", "Rough budget (optional)")}
      </div>
      <label style={{ display: "block" }}>
        <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase",
          color: err.msg ? theme.accent : theme.muted, display: "block", marginBottom: 7 }}>
          The idea{err.msg ? " · required" : ""}</span>
        <textarea value={f.msg} onChange={(e) => set("msg", e.target.value)} rows={5}
          style={{ width: "100%", padding: "12px 14px", background: theme.bg, color: theme.ink,
            border: `1px solid ${err.msg ? theme.accent : theme.line}`, borderRadius: 3, fontFamily: theme.fontBody,
            fontSize: 16, outline: "none", resize: "vertical" }} />
      </label>
      <div><Btn theme={theme} kind="solid">Send it →</Btn></div>
    </form>
  );
}

function WorkView({ theme }) {
  const services = window.EVRYWHR.SERVICES;
  const steps = [
    ["01", "Say hi", "Tell us the place, the brand, the wild idea. No deck required."],
    ["02", "We scout", "We come back with a treatment — the angle, the story, the gap worth filming."],
    ["03", "We go", "Small crew, real access, the long way round. We shoot the truth of it."],
    ["04", "You get a world", "Film, stills, shorts, sound — a whole little universe, delivered."]
  ];
  return (
    <div>
      <PageHead theme={theme} kicker="Work with us"
        title="Hire the chaos"
        lead="Got a place, a brand, or a wild idea? We make travel films, photography and sound that feel like being there — not like an ad pretending to be." />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "clamp(24px,3vw,40px)",
        padding: "clamp(36px,5vw,64px) var(--pad) 0" }}>
        {services.map((s) => <ServiceCard key={s.id} s={s} theme={theme} />)}
      </div>

      {/* process */}
      <div style={{ padding: "clamp(50px,8vw,100px) var(--pad) 0" }}>
        <Eyebrow theme={theme}>How it goes</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 28, marginTop: 22 }}>
          {steps.map(([n, t, b]) => (
            <div key={n} style={{ borderTop: `1px solid ${theme.line}`, paddingTop: 16 }}>
              <div style={{ fontFamily: theme.fontDisplay, fontSize: 46, color: parseInt(n) % 2 === 1 ? theme.accent : theme.accent2, lineHeight: 1 }}>{n}</div>
              <h4 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: 24, margin: "8px 0 6px" }}>{t}</h4>
              <p style={{ fontFamily: theme.fontBody, fontSize: 15, lineHeight: 1.5, color: theme.muted, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </div>

      {/* contact */}
      <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: "clamp(24px,5vw,70px)",
        padding: "clamp(50px,8vw,100px) var(--pad) 100px", alignItems: "start" }} className="contact-grid">
        <div>
          <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(36px,5vw,64px)",
            lineHeight: 0.95, margin: 0, letterSpacing: "-0.015em" }}>Let's go<br />everywhere.</h2>
          <p style={{ fontFamily: theme.fontBody, fontSize: 16.5, lineHeight: 1.55, color: theme.muted, marginTop: 16 }}>
            Or skip the form —{" "}
            <a href="mailto:hello@evrywhr.studio" style={{ color: theme.accent, textDecoration: "none",
              borderBottom: `1px solid ${theme.accent}` }}>hello@evrywhr.studio</a></p>
        </div>
        <ContactForm theme={theme} />
      </div>
    </div>
  );
}

Object.assign(window, { WorkView });
