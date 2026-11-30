// EVRYWHR — content data + theme system. Plain JS (loaded before Babel scripts).
(function () {
  // ---- Lore fragments: the floating, draggable pieces of the world ----------
  const LORE = [
    {
      id: "origin",
      glyph: "☉",
      label: "Origin",
      kicker: "Field Record 001",
      coord: "ELEV. 0 → ∞",
      body: [
        "EVRYWHR didn't start as a studio. It started as a dare whispered over a bad hostel breakfast — go everywhere, do everything, film the gap between the two.",
        "Stas and Nick had been to enough places to know the version of travel sold to us is a postcard with the smell removed. So they kept the smell. The 4am bus, the wrong turn, the conservationist who knows every frog by its call.",
        "What you're standing inside is the archive of that habit, slowly becoming a world."
      ],
      tag: "the why"
    },
    {
      id: "crew",
      glyph: "⚐",
      label: "The Crew",
      kicker: "Field Record 002",
      coord: "2 humans, 1 idea",
      body: [
        "STAS — director, driver, the one who says yes before the plan exists.",
        "NICK — lens, edit, the one who finds the plan inside the chaos afterward.",
        "Plus a rotating cast: local guides, conservationists, fixers, the friend with the boat, the producer who answers at 3am. EVRYWHR is a small core and a big circle."
      ],
      tag: "who"
    },
    {
      id: "frequencies",
      glyph: "♪",
      label: "Frequencies",
      kicker: "Field Record 003",
      coord: "now playing",
      isPlayer: true,
      body: [
        "Every trip has a frequency. The Dagestan tape is all mountain drone and lezginka. French Polynesia is liquid. The desert is SCOBY at 3am.",
        "Tap play — this is the sound of the archive. (Connect a Spotify playlist here.)"
      ],
      tag: "sound"
    },
    {
      id: "manifesto",
      glyph: "✦",
      label: "Manifesto",
      kicker: "Field Record 004",
      coord: "chaos, on purpose",
      body: [
        "We don't shoot destinations. We shoot the gap between the reputation and the reality.",
        "Level 4 advisory? We go and ask the coastal village what it thinks of its reputation. Misunderstood region? We let it speak.",
        "Beauty without context is decoration. We're after the context.",
        "Everything here is a little out of place on purpose. Drag it around. It's a world, not a webpage."
      ],
      tag: "creed"
    },
    {
      id: "fieldnotes",
      glyph: "✎",
      label: "Field Notes",
      kicker: "Field Record 005",
      coord: "scraps & margins",
      body: [
        "“Tapir tracks at the river bend, 06:12. The guide didn't even slow down — he'd been hearing it for an hour.” — Corcovado",
        "“Hospitality in Dagestan is not a gesture. It's a law older than the road.” — day 3",
        "“The reef does the editing for you. You just have to be underneath it.” — Moorea"
      ],
      tag: "journal"
    },
    {
      id: "map",
      glyph: "⊕",
      label: "The Map",
      kicker: "Field Record 006",
      coord: "where we've been",
      isMap: true,
      pins: [
        { place: "Corcovado, CR", x: 30, y: 64 },
        { place: "Dagestan, RU", x: 58, y: 38 },
        { place: "Michoacán, MX", x: 20, y: 52 },
        { place: "Rangiroa, PF", x: 8, y: 78 },
        { place: "Teahupo'o, PF", x: 12, y: 82 },
        { place: "the desert", x: 47, y: 58 }
      ],
      body: ["Six expeditions logged. The map keeps growing. Pins are stories — more coming."],
      tag: "atlas"
    },
    {
      id: "rituals",
      glyph: "❍",
      label: "Rituals",
      kicker: "Field Record 007",
      coord: "superstitions kept",
      body: [
        "First frame of every trip is always the floor — wherever we landed, looking down.",
        "Negroni on arrival. (Yes, there's a book about it. The Atlas Negroni.)",
        "Never skip the long way if a local recommends it."
      ],
      tag: "habits"
    },
    {
      id: "reel",
      glyph: "▷",
      label: "The Reel",
      kicker: "Field Record 008",
      coord: "90 sec",
      isReel: true,
      body: ["The fastest way into the world. Ninety seconds of everywhere."],
      tag: "watch"
    }
  ];

  // ---- Featured projects (homepage teaser) ----------------------------------
  const PROJECTS = [
    { id: "gedo", name: "Go Everywhere Do Everything", kind: "FLAGSHIP · YOUTUBE + SHORTS", coord: "the channel", series: "gede", seriesRole: "channel", blurb: "The home base. Long-form travel film plus shorts across YouTube, Insta & TikTok." },
    { id: "corcovado", name: "Corcovado", kind: "TRAVEL FILM · PHOTOGRAPHY", coord: "8.5°N 83.6°W", series: "gede", blurb: "Three days in Costa Rica's most biodiverse rainforest, tracking endangered tapirs with a local conservationist." },
    { id: "dagestan", name: "Dagestan", kind: "DOCUMENTARY · PHOTOGRAPHY", coord: "43.0°N 47.5°E", series: "gede", blurb: "A six-day road trip through a rugged, misunderstood corner of the Caucasus — culture, hospitality, mountains." },
    { id: "michoacan", name: "Michoacán", kind: "TRAVEL FILM", coord: "18.2°N 103.4°W", series: "gede", blurb: "Driving the coast through a Level-4 advisory to see if the reality matches the reputation." },
    { id: "polynesia", name: "The Life Led by Water", kind: "FILM · PHOTO SERIES", coord: "17.6°S 149.5°W", series: "gede", blurb: "Rangiroa, Moorea sharks & rays, Teahupo'o. French Polynesia, told by the ocean." },
    { id: "scarves", name: "Deserts — Vol. 01", kind: "OBJECT · IN PROGRESS", coord: "wearable archive", blurb: "Travel photography turned watercolor, printed on chiffon. One scarf, tied a hundred ways." },
    { id: "scoby", name: "SCOBY — Desert Set", kind: "FILM · SOUND", coord: "undisclosed location", blurb: "An exclusive 1-hour DJ set in the middle of nowhere, filmed with visuals you can't look away from." }
  ];

  const NAV = ["Lore", "Projects", "Photography", "Dispatches", "Work With Us", "Shop"];

  // ---- Theme system ---------------------------------------------------------
  // Blue + green two-colour systems — a green-leaning blue leads, lime/green is the fill.
  const PALETTES = {
    // Azure→teal + lime moss (default): the greener-blue combo.
    Field:  { accent: "#178FB0", accentDark: "#5FC3DE", accent2: "#A5BE00", accent2Dark: "#C2DB28" },
    // Ocean + fern: a touch softer / bluer.
    Canyon: { accent: "#1E84B8", accentDark: "#5FB6E6", accent2: "#2FA15A", accent2Dark: "#57C58E" },
    // Cobalt + pine: bluest of the three.
    Tide:   { accent: "#2C72CC", accentDark: "#6FA6F0", accent2: "#1F9D6B", accent2Dark: "#4FC596" }
  };

  const FONTS = {
    "Cormorant Garamond": "'Cormorant Garamond', Georgia, serif",
    "Montserrat": "'Montserrat', system-ui, sans-serif",
    "Syne": "'Syne', system-ui, sans-serif",
    "Hanken Grotesk": "'Hanken Grotesk', system-ui, sans-serif"
  };
  const LOGO = "'Cormorant Garamond', Georgia, serif";
  const MONO = "'Montserrat', system-ui, sans-serif";

  function buildTheme(t) {
    const pal = PALETTES[t.palette] || PALETTES.Field;
    const dark = t.direction === "signal";
    const base = dark
      ? { bg: "oklch(0.215 0.022 198)", surface: "oklch(0.262 0.024 198)", surface2: "oklch(0.312 0.026 196)",
          ink: "oklch(0.94 0.012 175)", muted: "oklch(0.72 0.018 180)", line: "oklch(1 0 0 / 0.14)", grain: 0.07 }
      : { bg: "oklch(0.984 0.004 170)", surface: "oklch(1 0 0)", surface2: "oklch(0.952 0.010 168)",
          ink: "oklch(0.26 0.022 165)", muted: "oklch(0.48 0.018 168)", line: "oklch(0.26 0.022 165 / 0.13)", grain: 0.05 };
    return {
      ...base,
      accent: dark ? (pal.accentDark || pal.accent) : pal.accent,
      accent2: dark ? (pal.accent2Dark || pal.accent2) : pal.accent2,
      onAccent2: "#14241a",
      dark,
      fontLogo: LOGO,
      fontDisplay: FONTS[t.displayFont] || FONTS["Cormorant Garamond"],
      fontBody: FONTS[t.bodyFont] || FONTS["Montserrat"],
      fontMono: MONO
    };
  }

  window.EVRYWHR = { LORE, PROJECTS, NAV, PALETTES, FONTS, buildTheme };
})();
