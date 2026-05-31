// EVRYWHR — Lore world. Draggable, floating fragments over a field you can wander.
const { useState, useRef, useEffect, useCallback } = React;

// Hand-placed base layout (% of field) for a pleasing scatter; chaos spreads it.
const LORE_BASE = [
  { x: 15, y: 24 }, { x: 39, y: 13 }, { x: 65, y: 19 }, { x: 84, y: 38 },
  { x: 21, y: 56 }, { x: 47, y: 64 }, { x: 73, y: 63 }, { x: 35, y: 85 }
];

function seeded(i) { const s = Math.sin(i * 999.13) * 43758.5453; return s - Math.floor(s); }

// ---------- Animated equalizer for the Frequencies player --------------------
function Equalizer({ playing, color }) {
  const bars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 44 }}>
      {bars.map((b) => (
        <div key={b} style={{
          width: 4, background: color, borderRadius: 2,
          height: playing ? undefined : 6,
          animation: playing ? `eqbar 0.9s ease-in-out ${b * 0.08}s infinite alternate` : "none"
        }} />
      ))}
    </div>
  );
}

// ---------- Striped placeholder ---------------------------------------------
function Placeholder({ label, ratio, theme, height }) {
  return (
    <div style={{
      position: "relative", width: "100%",
      aspectRatio: ratio || "16 / 9", height,
      backgroundImage: `repeating-linear-gradient(135deg, ${theme.line} 0 1px, transparent 1px 9px)`,
      border: `1px solid ${theme.line}`, borderRadius: 2,
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <span style={{ fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.12em",
        textTransform: "uppercase", color: theme.muted }}>{label}</span>
    </div>
  );
}

// ---------- Fragment detail panel -------------------------------------------
function FragmentPanel({ frag, theme, onClose }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!frag) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 80, display: "flex",
      alignItems: "center", justifyContent: "center", padding: "24px",
      background: theme.dark ? "oklch(0 0 0 / 0.6)" : "oklch(0.2 0.02 60 / 0.42)",
      backdropFilter: "blur(3px)", animation: "fadein 0.25s ease"
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        position: "relative", width: "min(620px, 94vw)", maxHeight: "86vh", overflowY: "auto",
        background: theme.surface, color: theme.ink, border: `1px solid ${theme.line}`,
        borderRadius: 4, padding: "38px 40px 42px",
        boxShadow: theme.dark ? "0 40px 90px oklch(0 0 0 / 0.6)" : "0 40px 90px oklch(0.2 0.02 60 / 0.28)",
        animation: "panelin 0.3s cubic-bezier(0.16,1,0.3,1)"
      }}>
        <button onClick={onClose} aria-label="close" style={{
          position: "absolute", top: 18, right: 18, width: 34, height: 34, cursor: "pointer",
          background: "transparent", border: `1px solid ${theme.line}`, borderRadius: 999,
          color: theme.muted, fontSize: 16, lineHeight: 1
        }}>✕</button>

        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16,
          fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: theme.accent }}>
          <span>{frag.kicker}</span><span style={{ color: theme.muted }}>{frag.coord}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "14px 0 8px" }}>
          <div style={{ width: 56, height: 56, borderRadius: 999, flexShrink: 0, display: "flex",
            alignItems: "center", justifyContent: "center", background: "#F4F1E6", border: `1px solid ${theme.line}` }}>
            <LoreIcon id={frag.id} size={38} />
          </div>
          <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(34px, 6vw, 56px)",
            lineHeight: 0.96, margin: 0, letterSpacing: "-0.01em" }}>{frag.label}</h2>
        </div>

        <div style={{ height: 1, background: theme.line, margin: "18px 0 22px" }} />

        {frag.isPlayer && (
          <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 20px", marginBottom: 22,
            background: theme.surface2, border: `1px solid ${theme.line}`, borderRadius: 3 }}>
            <button onClick={() => setPlaying((p) => !p)} style={{
              width: 52, height: 52, borderRadius: 999, cursor: "pointer", flexShrink: 0,
              background: theme.accent, color: theme.dark ? "#15130f" : "#faf7f0", border: "none",
              fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {playing ? "❚❚" : "▶"}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: theme.fontMono, fontSize: 10, letterSpacing: "0.14em",
                textTransform: "uppercase", color: theme.muted, marginBottom: 8 }}>
                {playing ? "the archive · side a" : "paused"}
              </div>
              <Equalizer playing={playing} color={theme.accent} />
            </div>
          </div>
        )}

        {frag.isMap && (
          <div style={{ position: "relative", marginBottom: 22 }}>
            <Placeholder label="WORLD MAP" ratio="2 / 1" theme={theme} />
            {frag.pins.map((p, i) => (
              <div key={i} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-50%)" }}>
                <div style={{ width: 9, height: 9, borderRadius: 999, background: theme.accent,
                  boxShadow: `0 0 0 4px ${theme.accent}22`, animation: "pinpulse 2s ease-in-out infinite" }} />
                <span style={{ position: "absolute", left: 14, top: -4, whiteSpace: "nowrap",
                  fontFamily: theme.fontMono, fontSize: 9.5, letterSpacing: "0.08em", color: theme.ink,
                  textTransform: "uppercase" }}>{p.place}</span>
              </div>
            ))}
          </div>
        )}

        {frag.isReel && <div style={{ marginBottom: 22 }}><Placeholder label="▷  PLAY REEL · 90 SEC" theme={theme} /></div>}

        {frag.body.map((para, i) => (
          <p key={i} style={{ fontFamily: theme.fontBody, fontSize: 17.5, lineHeight: 1.62,
            margin: "0 0 15px", color: i === 0 ? theme.ink : theme.muted, textWrap: "pretty" }}>{para}</p>
        ))}

        <div style={{ marginTop: 24, fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.16em",
          textTransform: "uppercase", color: theme.accent }}>— {frag.tag} —</div>
      </div>
    </div>
  );
}

// ---------- One floating, draggable icon ------------------------------------
function LoreNode({ frag, pos, theme, motion, idx, onOpen, onDrag }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(false);
  const floatDur = 7 - (motion / 100) * 3;       // faster bob with more motion
  const floatAmt = 4 + (motion / 100) * 12;

  const onDown = (e) => {
    e.stopPropagation();
    const el = ref.current;
    el.setPointerCapture(e.pointerId);
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false };
    setActive(true);
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.sx, dy = e.clientY - drag.current.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.current.moved = true;
    const parent = ref.current.parentElement.getBoundingClientRect();
    onDrag(frag.id, {
      x: Math.max(2, Math.min(98, drag.current.ox + (dx / parent.width) * 100)),
      y: Math.max(4, Math.min(96, drag.current.oy + (dy / parent.height) * 100))
    });
  };
  const onUp = (e) => {
    const moved = drag.current && drag.current.moved;
    drag.current = null;
    setActive(false);
    if (!moved) onOpen(frag);
  };

  return (
    <div ref={ref} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
      style={{
        position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`,
        transform: "translate(-50%,-50%)", cursor: active ? "grabbing" : "grab",
        zIndex: active ? 30 : 10, touchAction: "none", userSelect: "none"
      }}>
      <div className="lore-node" style={{
        animation: active ? "none" : `floaty ${floatDur}s ease-in-out ${idx * 0.4}s infinite alternate`,
        ["--amt"]: `${floatAmt}px`
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          transform: active ? "scale(1.08)" : "scale(1)", transition: "transform 0.2s ease"
        }}>
          <div style={{
            width: 74, height: 74, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center",
            background: "#F4F1E6", border: `1px solid ${theme.line}`, overflow: "hidden",
            boxShadow: active
              ? `0 18px 40px ${theme.dark ? "oklch(0 0 0 / 0.5)" : "oklch(0.2 0.02 60 / 0.25)"}`
              : `0 6px 18px ${theme.dark ? "oklch(0 0 0 / 0.35)" : "oklch(0.2 0.02 60 / 0.12)"}`
          }}><LoreIcon id={frag.id} size={46} /></div>
          <span style={{ fontFamily: theme.fontMono, fontSize: 10.5, letterSpacing: "0.14em",
            textTransform: "uppercase", color: theme.ink, background: theme.bg, padding: "2px 7px",
            borderRadius: 999, whiteSpace: "nowrap" }}>{frag.label}</span>
        </div>
      </div>
    </div>
  );
}

// ---------- The world --------------------------------------------------------
function LoreWorld({ theme, motion, chaos, copy }) {
  const data = window.EVRYWHR.LORE;
  const initial = useCallback(() => {
    const spread = chaos / 100;
    const o = {};
    data.forEach((f, i) => {
      const b = LORE_BASE[i] || { x: 50, y: 50 };
      const jx = (seeded(i + 1) - 0.5) * 60 * spread;
      const jy = (seeded(i + 7) - 0.5) * 46 * spread;
      o[f.id] = { x: Math.max(6, Math.min(94, b.x + jx)), y: Math.max(8, Math.min(92, b.y + jy)) };
    });
    return o;
  }, [chaos, data]);

  const [pos, setPos] = useState(initial);
  const [open, setOpen] = useState(null);
  useEffect(() => { setPos(initial()); }, [chaos]); // eslint-disable-line

  const setOne = (id, p) => setPos((prev) => ({ ...prev, [id]: p }));
  const scatter = () => {
    setPos(() => {
      const o = {};
      data.forEach((f, i) => { o[f.id] = { x: 8 + Math.random() * 84, y: 12 + Math.random() * 78 }; });
      return o;
    });
  };

  return (
    <section id="lore" style={{ position: "relative", padding: "0 0 40px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        flexWrap: "wrap", gap: 16, padding: "0 var(--pad) 8px" }}>
        <div>
          <div className="eyebrow">{copy.loreKicker}</div>
          <h2 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, margin: "6px 0 0",
            fontSize: "clamp(40px, 8vw, 96px)", lineHeight: 0.92, letterSpacing: "-0.015em" }}>
            {copy.loreTitle}
          </h2>
        </div>
        <div style={{ maxWidth: 380 }}>
          <p style={{ fontFamily: theme.fontBody, fontSize: 16.5, lineHeight: 1.55, color: theme.muted, margin: 0, textWrap: "pretty" }}>
            {copy.loreLead}
          </p>
          <button onClick={scatter} style={{
            marginTop: 14, fontFamily: theme.fontMono, fontSize: 11, letterSpacing: "0.14em",
            textTransform: "uppercase", cursor: "pointer", color: theme.onAccent2, background: theme.accent2,
            border: "none", borderRadius: 999, padding: "9px 16px" }}>
            ⟲ Scatter the field
          </button>
        </div>
      </div>

      <div style={{
        position: "relative", margin: "22px var(--pad) 0", height: "min(720px, 78vh)",
        border: `1px solid ${theme.line}`, borderRadius: 4, overflow: "hidden",
        background: `radial-gradient(120% 100% at 50% 0%, ${theme.surface} 0%, ${theme.bg} 70%)`
      }}>
        {/* faint coordinate grid */}
        <div style={{ position: "absolute", inset: 0, opacity: theme.dark ? 0.4 : 0.5,
          backgroundImage: `linear-gradient(${theme.line} 1px, transparent 1px), linear-gradient(90deg, ${theme.line} 1px, transparent 1px)`,
          backgroundSize: "64px 64px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 14, left: 16, fontFamily: theme.fontMono, fontSize: 10.5,
          letterSpacing: "0.14em", textTransform: "uppercase", color: theme.muted, pointerEvents: "none" }}>
          drag the pieces · tap to open
        </div>
        {data.map((f, i) => (
          <LoreNode key={f.id} frag={f} idx={i} pos={pos[f.id] || { x: 50, y: 50 }}
            theme={theme} motion={motion} onOpen={setOpen} onDrag={setOne} />
        ))}
      </div>

      {open && <FragmentPanel frag={open} theme={theme} onClose={() => setOpen(null)} />}
    </section>
  );
}

Object.assign(window, { LoreWorld, Placeholder });
