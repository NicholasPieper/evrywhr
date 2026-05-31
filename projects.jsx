// EVRYWHR — Projects index + detail pages.

function ProjThumb({ p, theme, big }) {
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: big ? "16 / 9" : "4 / 3",
      backgroundImage: `repeating-linear-gradient(135deg, ${theme.line} 0 1px, transparent 1px 9px)`,
      border: `1px solid ${theme.line}`, borderRadius: 3, overflow: "hidden",
      display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase",
        color: theme.muted }}>{p.kind.split("·")[0].trim()}</span>
    </div>
  );
}

function ProjectCard({ p, i, theme, onOpen }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={() => onOpen(p.id)} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textAlign: "left", background: "transparent", border: "none", cursor: "pointer", padding: 0,
        color: theme.ink, transform: h ? "translateY(-4px)" : "none", transition: "transform .3s cubic-bezier(.16,1,.3,1)" }}>
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 3 }}>
        <ProjThumb p={p} theme={theme} />
        <div style={{ position: "absolute", inset: 0, background: theme.accent, opacity: h ? 0.08 : 0,
          transition: "opacity .3s ease", pointerEvents: "none" }} />
        <span style={{ position: "absolute", top: 10, left: 12, fontFamily: theme.fontMono, fontSize: 11,
          color: theme.accent }}>{String(i + 1).padStart(2, "0")}</span>
        {p.seriesRole === "channel" && (
          <span style={{ position: "absolute", top: 10, right: 12, fontFamily: theme.fontMono, fontSize: 9.5,
            letterSpacing: "0.14em", textTransform: "uppercase", color: theme.onAccent2,
            background: theme.accent2, padding: "4px 9px", borderRadius: 999 }}>The Channel</span>
        )}
      </div>
      <h3 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(22px,2.4vw,30px)",
        lineHeight: 1.05, margin: "14px 0 0", letterSpacing: "-0.01em" }}>{p.name}</h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, marginTop: 8 }}>
        <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase",
          color: theme.accent }}>{p.kind}</span>
        <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.1em", textTransform: "uppercase",
          color: theme.muted, whiteSpace: "nowrap" }}>{p.coord}</span>
      </div>
    </button>
  );
}

function FilmMini({ p, theme, onOpen }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={() => onOpen(p.id)} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textAlign: "left", background: "transparent", border: "none", cursor: "pointer", padding: 0,
        color: theme.ink, transform: h ? "translateY(-3px)" : "none", transition: "transform .3s cubic-bezier(.16,1,.3,1)" }}>
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 3 }}>
        <ProjThumb p={p} theme={theme} />
        <div style={{ position: "absolute", inset: 0, background: theme.accent, opacity: h ? 0.1 : 0,
          transition: "opacity .3s ease", pointerEvents: "none" }} />
      </div>
      <h4 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(17px,1.5vw,21px)",
        lineHeight: 1.08, margin: "10px 0 0", letterSpacing: "-0.01em" }}>{p.name}</h4>
      <span style={{ display: "block", fontFamily: theme.fontMono, fontSize: 10, letterSpacing: "0.1em",
        textTransform: "uppercase", color: theme.muted, marginTop: 5 }}>{p.coord}</span>
    </button>
  );
}

function ChannelFeature({ channel, films, theme, onOpen }) {
  if (!channel) return null;
  return (
    <section style={{ border: `1px solid ${theme.line}`, borderRadius: 4, background: theme.surface,
      padding: "clamp(22px,3.4vw,44px)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap",
        gap: 18, marginBottom: "clamp(24px,3vw,36px)" }}>
        <div style={{ maxWidth: 620 }}>
          <Eyebrow theme={theme}>Flagship · The Channel</Eyebrow>
          <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(34px,5.2vw,68px)",
            lineHeight: 0.94, margin: "12px 0 0", letterSpacing: "-0.018em" }}>{channel.name}</h2>
          <p style={{ fontFamily: theme.fontBody, fontSize: "clamp(16px,1.4vw,19px)", lineHeight: 1.5,
            color: theme.muted, margin: "14px 0 0" }}>{channel.blurb}</p>
        </div>
        <button className="ev-btn" onClick={() => onOpen(channel.id)} style={{ padding: "13px 24px", borderRadius: 999,
          border: "none", cursor: "pointer", background: theme.accent, color: theme.dark ? "#15130f" : "#faf7f0",
          fontFamily: theme.fontMono, fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase",
          whiteSpace: "nowrap" }}>Enter the channel →</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
        gap: "clamp(16px,1.8vw,26px)" }}>
        {films.map((f) => <FilmMini key={f.id} p={f} theme={theme} onOpen={onOpen} />)}
      </div>
    </section>
  );
}

function ProjectsIndex({ theme, onOpen }) {
  const all = window.EVRYWHR.PROJECTS;
  const channel = all.find((p) => p.seriesRole === "channel");
  const films = all.filter((p) => p.series === "gede" && p.seriesRole !== "channel");
  const standalone = all.filter((p) => !p.series);
  return (
    <div>
      <PageHead theme={theme} kicker="Field Work · 2023 — now"
        title="Projects"
        lead="Films, photographs and objects from the gap between a place's reputation and its reality. Everything here started as a question we didn't have the answer to." />
      <div style={{ padding: "clamp(34px,5vw,60px) var(--pad) 90px", display: "flex", flexDirection: "column",
        gap: "clamp(34px,4.5vw,60px)" }}>
        <ChannelFeature channel={channel} films={films} theme={theme} onOpen={onOpen} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px,3vw,44px)" }} className="feat-grid">
          {standalone.map((p, i) => <ProjectCard key={p.id} p={p} i={i} theme={theme} onOpen={onOpen} />)}
        </div>
      </div>
    </div>
  );
}

// ---- Detail ----------------------------------------------------------------
function MiniPlayer({ theme, label }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 18px",
      background: theme.surface, border: `1px solid ${theme.line}`, borderRadius: 3 }}>
      <button onClick={() => setPlaying((p) => !p)} style={{ width: 46, height: 46, borderRadius: 999,
        cursor: "pointer", flexShrink: 0, background: theme.accent, color: theme.dark ? "#15130f" : "#faf7f0",
        border: "none", fontSize: 16 }}>{playing ? "❚❚" : "▶"}</button>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: theme.fontMono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
          color: theme.muted, marginBottom: 7 }}>{label} · {playing ? "now playing" : "Spotify playlist"}</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 26 }}>
          {Array.from({ length: 22 }).map((_, b) => (
            <div key={b} style={{ width: 3, background: theme.accent, borderRadius: 2, height: playing ? undefined : 5,
              animation: playing ? `eqbar ${0.7 + (b % 5) * 0.1}s ease-in-out ${b * 0.05}s infinite alternate` : "none" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({ id, theme, onBack, onOpen }) {
  const p = window.EVRYWHR.PROJECTS.find((x) => x.id === id);
  const d = window.EVRYWHR.PROJECT_DETAIL[id];
  const list = window.EVRYWHR.PROJECTS;
  const isChannel = p.seriesRole === "channel";
  const isEpisode = p.series === "gede" && !isChannel;
  const channel = list.find((x) => x.seriesRole === "channel");
  const films = list.filter((x) => x.series === "gede" && x.seriesRole !== "channel");
  const standalone = list.filter((x) => !x.series);
  const related = isChannel
    ? standalone
    : isEpisode
      ? [...films.filter((f) => f.id !== id), ...standalone].slice(0, 3)
      : [channel, ...standalone.filter((x) => x.id !== id)].filter(Boolean).slice(0, 3);
  if (!p || !d) return null;
  const meta = [["Year", d.year], ["Discipline", d.role], ["Location", d.location]];
  return (
    <div style={{ padding: "clamp(24px,4vw,46px) var(--pad) 60px" }}>
      <BackLink theme={theme} onClick={onBack} label="All projects" />
      <div style={{ marginTop: 26 }}>
        {isEpisode && channel && (
          <button onClick={() => onOpen(channel.id)} style={{ display: "inline-flex", alignItems: "center", gap: 8,
            background: "transparent", border: "none", cursor: "pointer", padding: 0, marginBottom: 12,
            fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: theme.muted }}>
            <span style={{ color: theme.accent2 }}>Part of →</span> {channel.name}
          </button>
        )}
        <Eyebrow theme={theme}>{p.kind}</Eyebrow>
        <h1 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(44px,9vw,128px)",
          lineHeight: 0.86, margin: "10px 0 0", letterSpacing: "-0.02em" }}>{p.name}</h1>
        <p style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(22px,3vw,38px)",
          lineHeight: 1.08, margin: "16px 0 0", color: theme.muted, maxWidth: 760, textWrap: "balance" }}>{d.tagline}</p>
      </div>

      {/* hero media */}
      <div style={{ position: "relative", marginTop: 30 }}>
        <Placeholder label={d.hasVideo ? "▷  WATCH · FILM" : "PHOTO SERIES"} theme={theme} ratio="16 / 9" />
      </div>

      {/* meta row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, margin: "26px 0 0",
        borderTop: `1px solid ${theme.line}`, borderBottom: `1px solid ${theme.line}`, padding: "20px 0" }} className="meta-row">
        {meta.map(([k, v]) => (
          <div key={k}>
            <div style={{ fontFamily: theme.fontMono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
              color: theme.muted, marginBottom: 6 }}>{k}</div>
            <div style={{ fontFamily: theme.fontBody, fontSize: 15.5, color: theme.ink }}>{v}</div>
          </div>
        ))}
      </div>

      {/* body + side */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "clamp(24px,5vw,70px)", marginTop: 38 }} className="detail-grid">
        <div>
          {d.body.map((para, i) => (
            <p key={i} style={{ fontFamily: theme.fontBody, fontSize: 19, lineHeight: 1.62, margin: "0 0 18px",
              color: i === 0 ? theme.ink : theme.muted, textWrap: "pretty" }}>{para}</p>
          ))}
          <div style={{ marginTop: 8 }}>
            <Btn theme={theme} kind="solid" href="#">{d.watch} →</Btn>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {d.hasPlaylist && <MiniPlayer theme={theme} label={`${p.name} playlist`} />}
          {d.note && (
            <div style={{ padding: "20px 22px", background: theme.surface, border: `1px solid ${theme.line}`,
              borderRadius: 3, borderLeft: `2px solid ${theme.accent}` }}>
              <div style={{ fontFamily: theme.fontMono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
                color: theme.accent, marginBottom: 10 }}>From the field</div>
              <p style={{ fontFamily: theme.fontBody, fontSize: 16, lineHeight: 1.55, fontStyle: "italic",
                margin: 0, color: theme.ink, textWrap: "pretty" }}>{d.note}</p>
            </div>
          )}
          {d.hasShop && (
            <div style={{ padding: "20px 22px", background: theme.surface, border: `1px solid ${theme.line}`, borderRadius: 3 }}>
              <div style={{ fontFamily: theme.fontMono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
                color: theme.accent, marginBottom: 8 }}>In the shop soon</div>
              <p style={{ fontFamily: theme.fontBody, fontSize: 15.5, lineHeight: 1.5, margin: 0, color: theme.muted }}>
                The Deserts collection — one-of-one chiffon scarves. Join the waitlist.</p>
            </div>
          )}
        </div>
      </div>

      {/* channel: the films */}
      {isChannel && films.length > 0 && (
        <div style={{ marginTop: 54 }}>
          <Eyebrow theme={theme}>The films</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 28, marginTop: 18 }}>
            {films.map((f, i) => <ProjectCard key={f.id} p={f} i={i} theme={theme} onOpen={onOpen} />)}
          </div>
        </div>
      )}

      {/* gallery */}
      {d.gallery && d.gallery.length > 0 && (
        <div style={{ marginTop: 50 }}>
          <Eyebrow theme={theme}>Selects</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 16, marginTop: 16 }}>
            {d.gallery.map((g, i) => <Placeholder key={i} label={g} theme={theme} ratio={i % 3 === 0 ? "3 / 4" : "4 / 3"} />)}
          </div>
        </div>
      )}

      {/* next projects */}
      <div style={{ marginTop: 64, borderTop: `1px solid ${theme.line}`, paddingTop: 28 }}>
        <Eyebrow theme={theme}>{isEpisode ? "More from the channel" : isChannel ? "Elsewhere in the studio" : "Keep wandering"}</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 28, marginTop: 18 }}>
          {related.map((o, i) => <ProjectCard key={o.id} p={o} i={i} theme={theme} onOpen={onOpen} />)}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProjectsIndex, ProjectDetail });
