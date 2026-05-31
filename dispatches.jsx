// EVRYWHR — Dispatches (the blog): field notes, gear, itineraries.

function DispatchRow({ d, i, theme }) {
  const [h, setH] = useState(false);
  return (
    <a href="#" onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 22, alignItems: "center",
        textDecoration: "none", color: theme.ink, borderTop: `1px solid ${theme.line}`, padding: "22px 0",
        transform: h ? "translateX(8px)" : "none", transition: "transform .3s cubic-bezier(.16,1,.3,1)" }}
      className="dispatch-row">
      <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase",
        color: theme.accent }}>{d.cat}</span>
      <div>
        <h3 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(24px,3.2vw,38px)",
          lineHeight: 1.02, margin: 0, letterSpacing: "-0.01em", color: h ? theme.accent : theme.ink,
          transition: "color .2s ease" }}>{d.title}</h3>
        <p style={{ fontFamily: theme.fontBody, fontSize: 15.5, lineHeight: 1.5, color: theme.muted,
          margin: "7px 0 0", maxWidth: 560, textWrap: "pretty" }}>{d.excerpt}</p>
      </div>
      <div style={{ textAlign: "right", fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.1em",
        textTransform: "uppercase", color: theme.muted, whiteSpace: "nowrap" }}>
        <div>{d.read}</div><div style={{ marginTop: 4 }}>{d.coord}</div>
      </div>
    </a>
  );
}

function DispatchesView({ theme }) {
  const all = window.EVRYWHR.DISPATCHES;
  const cats = window.EVRYWHR.DISPATCH_CATS;
  const [cat, setCat] = useState("All");
  const feat = all.find((d) => d.feat) || all[0];
  const rest = all.filter((d) => d.id !== feat.id);
  const list = cat === "All" ? rest : rest.filter((d) => d.cat === cat);

  return (
    <div>
      <PageHead theme={theme} kicker="Dispatches · journal · gear · itineraries"
        title="Dispatches"
        lead="Stories from the road, the gear that survived it, and the routes worth stealing. Field notes, honest kit lists, and itineraries you can actually follow." />

      {/* featured */}
      <a href="#" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "clamp(20px,4vw,50px)",
        alignItems: "center", textDecoration: "none", color: theme.ink,
        padding: "clamp(30px,5vw,56px) var(--pad) 0" }} className="feat-grid">
        <Placeholder label="FEATURE · HERO" theme={theme} ratio="4 / 3" />
        <div>
          <Tag theme={theme} active>{feat.cat} · Featured</Tag>
          <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(34px,5vw,64px)",
            lineHeight: 1.02, margin: "16px 0 0", letterSpacing: "-0.015em" }}>{feat.title}</h2>
          <p style={{ fontFamily: theme.fontBody, fontSize: 18, lineHeight: 1.55, color: theme.muted,
            margin: "18px 0 0", maxWidth: 480, textWrap: "pretty" }}>{feat.excerpt}</p>
          <div style={{ fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
            color: theme.accent2, marginTop: 18 }}>Read · {feat.read} →</div>
        </div>
      </a>

      {/* filters */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", padding: "clamp(40px,6vw,72px) var(--pad) 0" }}>
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} style={{ cursor: "pointer", background: "transparent",
            border: "none", padding: 0 }}>
            <Tag theme={theme} active={c === cat}>{c}</Tag>
          </button>
        ))}
      </div>

      {/* list */}
      <div style={{ padding: "clamp(16px,2vw,24px) var(--pad) 100px" }}>
        <div style={{ borderBottom: `1px solid ${theme.line}` }}>
          {list.map((d, i) => <DispatchRow key={d.id} d={d} i={i} theme={theme} />)}
        </div>
        {list.length === 0 && <p style={{ fontFamily: theme.fontBody, color: theme.muted, padding: "30px 0" }}>
          Nothing here yet — more dispatches incoming.</p>}
      </div>
    </div>
  );
}

Object.assign(window, { DispatchesView });
