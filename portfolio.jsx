// EVRYWHR — Photography Portfolio: justified gallery + fullscreen viewer.
// Images live in assets/portfolio/ as AVIF / WebP (640, 1280, 2048 wide) with a
// JPEG fallback; the list + sizes + tiny blur placeholders are in portfolio-data.js.

const PF_DIR = "assets/portfolio/";
const PF_GAP = 10;

function pfSources(p) {
  const set = (ext) => p.sizes.map((w) => `${PF_DIR}${p.id}-${w}.${ext} ${w}w`).join(", ");
  const largest = p.sizes[p.sizes.length - 1];
  return { avif: set("avif"), webp: set("webp"), jpg: `${PF_DIR}${p.id}-${largest}.jpg` };
}

// Light copy deterrents: no context menu, no drag, no long-press save.
const pfBlock = (e) => e.preventDefault();

// Break photos into rows that fill the width exactly, keeping every aspect ratio.
function pfRows(photos, width, target) {
  const rows = [];
  let row = [], sum = 0;
  photos.forEach((p, i) => {
    row.push({ p, i }); sum += p.w / p.h;
    const h = (width - PF_GAP * (row.length - 1)) / sum;
    if (h <= target) { rows.push({ items: row, h }); row = []; sum = 0; }
  });
  if (row.length) {
    const h = (width - PF_GAP * (row.length - 1)) / sum;
    const prev = rows[rows.length - 1];
    // A short leftover row would look orphaned: fold it into the row above instead.
    if (prev && h > target * 1.6) {
      const items = prev.items.concat(row);
      const s = items.reduce((a, { p }) => a + p.w / p.h, 0);
      rows[rows.length - 1] = { items, h: (width - PF_GAP * (items.length - 1)) / s };
    } else rows.push({ items: row, h: Math.min(target, h) });
  }
  return rows;
}

function PfTile({ p, i, w, h, eager, onOpen, theme }) {
  const [loaded, setLoaded] = React.useState(false);
  const [seen, setSeen] = React.useState(eager);
  const ref = React.useRef(null);
  const imgRef = React.useRef(null);
  React.useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth) setLoaded(true);
    if (seen || !ref.current || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { rootMargin: "0px 0px -8% 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const s = pfSources(p);
  return (
    <button ref={ref} onClick={() => onOpen(i)} className="pf-tile" aria-label={`Open photo ${i + 1}`}
      style={{ position: "relative", width: w, height: h, flex: "none", padding: 0, border: "none",
        cursor: "zoom-in", overflow: "hidden", borderRadius: 2, background: theme.surface2,
        backgroundImage: `url(${p.lqip})`, backgroundSize: "cover", backgroundPosition: "center",
        opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(26px)",
        transition: "opacity .9s ease, transform 1.1s cubic-bezier(.16,1,.3,1)" }}>
      <picture>
        <source type="image/avif" srcSet={s.avif} sizes={`${Math.ceil(w)}px`} />
        <source type="image/webp" srcSet={s.webp} sizes={`${Math.ceil(w)}px`} />
        <img ref={imgRef} src={s.jpg} alt="" width={p.w} height={p.h} draggable={false}
          loading={eager ? "eager" : "lazy"} decoding="async" fetchpriority={eager ? "high" : "auto"}
          onLoad={() => setLoaded(true)} className="pf-img"
          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover",
            opacity: loaded ? 1 : 0, transition: "opacity .6s ease, transform 1.2s cubic-bezier(.16,1,.3,1)" }} />
      </picture>
      <span className="pf-shield" />
    </button>
  );
}

function PfViewer({ photos, index, onClose, onStep }) {
  const p = photos[index];
  const s = pfSources(p);
  const touch = React.useRef(null);
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose, onStep]);
  // Warm the neighbours so stepping through feels instant.
  React.useEffect(() => {
    [1, -1].forEach((d) => {
      const n = photos[(index + d + photos.length) % photos.length];
      const img = new Image(); img.sizes = "100vw"; img.srcset = pfSources(n).webp;
    });
  }, [index]);
  const ctl = { position: "absolute", background: "transparent", border: "none", cursor: "pointer",
    color: "rgba(247,244,238,0.82)", fontSize: 30, lineHeight: 1, padding: 18, zIndex: 2 };
  return (
    <div role="dialog" aria-modal="true" onClick={onClose} onContextMenu={pfBlock}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current; touch.current = null;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1); }}
      className="pf-protect"
      style={{ position: "fixed", inset: 0, zIndex: 90, background: "rgba(10,12,12,0.96)",
        display: "flex", alignItems: "center", justifyContent: "center", animation: "fadein .3s ease" }}>
      <div key={p.id} onClick={(e) => e.stopPropagation()}
        style={{ position: "relative", animation: "fadein .45s ease", lineHeight: 0 }}>
        <picture>
          <source type="image/avif" srcSet={s.avif} sizes="100vw" />
          <source type="image/webp" srcSet={s.webp} sizes="100vw" />
          <img src={s.jpg} alt="" draggable={false} decoding="async"
            style={{ display: "block", maxWidth: "94vw", maxHeight: "90vh", width: "auto", height: "auto",
              aspectRatio: `${p.w} / ${p.h}`, backgroundImage: `url(${p.lqip})`, backgroundSize: "cover" }} />
        </picture>
        <span className="pf-shield" />
      </div>
      <button aria-label="Close" onClick={onClose} style={{ ...ctl, top: 6, right: 8 }}>×</button>
      <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); onStep(-1); }}
        className="pf-arrow" style={{ ...ctl, left: 4, top: "50%", transform: "translateY(-50%)" }}>←</button>
      <button aria-label="Next" onClick={(e) => { e.stopPropagation(); onStep(1); }}
        className="pf-arrow" style={{ ...ctl, right: 4, top: "50%", transform: "translateY(-50%)" }}>→</button>
    </div>
  );
}

function PortfolioView({ theme }) {
  const photos = window.EVRYWHR_PORTFOLIO || [];
  const wrap = React.useRef(null);
  const [width, setWidth] = React.useState(0);
  const [open, setOpen] = React.useState(null);
  React.useEffect(() => {
    const measure = () => wrap.current && setWidth(wrap.current.clientWidth);
    measure();
    const ro = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(wrap.current); else window.addEventListener("resize", measure);
    return () => { if (ro) ro.disconnect(); else window.removeEventListener("resize", measure); };
  }, []);
  const target = width < 560 ? 230 : width < 1000 ? 320 : 430;
  const rows = width ? pfRows(photos, width, target) : [];
  const step = React.useCallback((d) => setOpen((i) => (i + d + photos.length) % photos.length), [photos.length]);
  const close = React.useCallback(() => setOpen(null), []);
  let n = 0;
  return (
    <div className="pf-protect" onContextMenu={pfBlock} onDragStart={pfBlock}>
      <style>{`
        .pf-protect, .pf-protect img { -webkit-user-select: none; user-select: none;
          -webkit-touch-callout: none; -webkit-user-drag: none; }
        .pf-shield { position: absolute; inset: 0; background: transparent; }
        .pf-tile:hover .pf-img { transform: scale(1.025); }
        .pf-tile:focus-visible { outline: 2px solid ${theme.accent}; outline-offset: 3px; }
        .pf-arrow:hover { color: #fff !important; }
        @media (max-width: 640px) { .pf-arrow { display: none; } }
        @media (prefers-reduced-motion: reduce) { .pf-tile, .pf-img { transition: none !important; transform: none !important; } }
      `}</style>
      <div style={{ padding: "clamp(34px,6vw,80px) var(--pad) 0" }}>
        <h1 style={{ fontFamily: theme.fontDisplay, fontWeight: 400, fontSize: "clamp(48px,10vw,140px)",
          lineHeight: 1.02, margin: 0, letterSpacing: "-0.02em", textWrap: "balance" }}>Photography Portfolio</h1>
      </div>
      <div ref={wrap} style={{ padding: 0, margin: "clamp(30px,5vw,64px) var(--pad) clamp(60px,9vw,120px)" }}>
        {rows.map((r, ri) => (
          <div key={ri} style={{ display: "flex", gap: PF_GAP, marginBottom: PF_GAP, overflow: "hidden" }}>
            {r.items.map(({ p, i }) => {
              const w = r.h * (p.w / p.h);
              const eager = n++ < 4;
              return <PfTile key={p.id} p={p} i={i} w={w} h={r.h} eager={eager} onOpen={setOpen} theme={theme} />;
            })}
          </div>
        ))}
      </div>
      {open !== null && <PfViewer photos={photos} index={open} onClose={close} onStep={step} />}
    </div>
  );
}

Object.assign(window, { PortfolioView });
