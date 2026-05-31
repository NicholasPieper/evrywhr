// EVRYWHR — extended content for Projects / Shop / Dispatches / Work views.
(function () {
  const E = window.EVRYWHR;

  // ---- Rich project detail, keyed by project id ----------------------------
  E.PROJECT_DETAIL = {
    gedo: {
      tagline: "The home base. Long-form travel film plus shorts across every feed.",
      year: "2023 — now", role: "Creators · Directors · Editors", location: "Everywhere",
      watch: "youtube.com/@go_everywhere_do_everything",
      body: [
        "Go Everywhere Do Everything is the channel the whole studio orbits. Long-form documentary travel on YouTube, fast-cut shorts on Insta, TikTok and YouTube — same eye, two speeds.",
        "It started as a way to keep ourselves honest: go to the places people warn you about, the regions reduced to a single headline, and come back with the version that's actually true."
      ],
      gallery: ["EPISODE STILL", "SHORTS GRID", "BTS · ON THE ROAD"], hasVideo: true
    },
    corcovado: {
      tagline: "Can you experience a rainforest the way the documentaries promise?",
      year: "2024", role: "Travel film · Photography", location: "Corcovado N.P., Costa Rica · 8.5°N 83.6°W",
      watch: "Watch the film",
      body: [
        "Three days inside Costa Rica's most biodiverse rainforest, moving with a local conservationist tracking endangered tapirs and the rare wildlife most visitors never see.",
        "The question we set out to answer: is the rainforest of the nature docs real, or staged for the lens? We followed the sound, the tracks, the 6am light — and let the forest answer."
      ],
      gallery: ["TAPIR · RIVER BEND", "CANOPY · DAWN", "THE CONSERVATIONIST", "MACRO · TREE FROG"], hasVideo: true
    },
    dagestan: {
      tagline: "Six days through a region defined by isolation and deep mountain tradition.",
      year: "2024", role: "Documentary · Photography", location: "Dagestan, Russia · 43.0°N 47.5°E",
      watch: "Watch the documentary", hasPlaylist: true,
      note: "Personal note — Dagestan rearranged something in us. The hospitality isn't performance; it's law. We were strangers for about four minutes, then family for six days. This is the playlist that scored the drive.",
      body: [
        "A six-day road trip through the rugged, historically misunderstood Caucasus. Rich, singular culture; legendary hospitality; mountain landscapes that don't photograph so much as loom.",
        "An intimate look at a place defined by its isolation — and an argument for stepping off the beaten path while the world still has mysteries left."
      ],
      gallery: ["MOUNTAIN VILLAGE", "THE ROAD", "PORTRAIT · ELDER", "GUNIB AT DUSK"], hasVideo: true
    },
    michoacan: {
      tagline: "Driving a Level-4 coast to see if reality matches the reputation.",
      year: "2024", role: "Travel film", location: "Michoacán, Mexico · 18.2°N 103.4°W",
      watch: "Watch the film",
      body: [
        "Despite the state's Level 4 advisory — a history of cartel violence and political instability — we drove the coast to meet the villages behind the warnings.",
        "What we found was the gap we always chase: a place far gentler, stranger and more generous than its single-sentence reputation allows."
      ],
      gallery: ["COASTAL VILLAGE", "THE HIGHWAY", "FISHERMAN · DAWN"], hasVideo: true
    },
    polynesia: {
      tagline: "A life led by water — Rangiroa, Moorea, Teahupo'o.",
      year: "2025", role: "Film · Photo series", location: "French Polynesia · 17.6°S 149.5°W",
      watch: "Watch the Rangiroa doc", hasPlaylist: true,
      body: [
        "A travel doc out of Rangiroa, then a photography series from Moorea swimming with sharks and rays, then the heavy water of Teahupo'o. Three islands, one element.",
        "Everywhere here, the ocean does the editing. You just have to be underneath it when it happens."
      ],
      gallery: ["RANGIROA LAGOON", "MOOREA · RAYS", "SHARK · SHALLOWS", "TEAHUPO'O"], hasVideo: true
    },
    scarves: {
      tagline: "Travel photography, painted in watercolor, printed on chiffon.",
      year: "In progress", role: "Object · Wearable archive", location: "Vol. 01 — Deserts",
      watch: "Join the waitlist", hasShop: true,
      body: [
        "We're turning our travel photography into watercolor and printing it on one-of-a-kind chiffon scarves. Because of the artwork, no two are the same.",
        "Made for travelers: one little piece, tied a hundred ways — a top, a headpiece, a bag, a fanny pack on the move. The first collection, Deserts, is 3–4 pieces, all desert."
      ],
      gallery: ["SCARF 01 · TIED", "WATERCOLOR STUDY", "WORN · HEADPIECE", "WORN · TOP"], hasVideo: false
    },
    scoby: {
      tagline: "An exclusive 1-hour desert DJ set, in an undisclosed location.",
      year: "2025", role: "Film · Sound", location: "The desert · undisclosed",
      watch: "Watch the set", hasPlaylist: true,
      body: [
        "SCOBY — music producer and artist — played an exclusive live set in the middle of nowhere. We filmed it and turned it into a one-hour film full of visuals you can't look away from.",
        "Stream the set, then sink into his album below."
      ],
      gallery: ["SET · WIDE", "VISUALS · CLOSE", "GOLDEN HOUR"], hasVideo: true
    }
  };

  // ---- Work With Us: services ----------------------------------------------
  E.SERVICES = [
    { id: "stays", name: "Stays", tag: "01", blurb: "Films & stills for hotels, lodges and retreats that want the feeling, not the brochure.", eg: "FILM · BOUTIQUE LODGE" },
    { id: "experiences", name: "Experiences", tag: "02", blurb: "Tours, expeditions and activities, captured the way it actually felt to be there.", eg: "FILM · EXPEDITION CO." },
    { id: "products", name: "Products", tag: "03", blurb: "Gear, apparel and objects shot in the wild, in real use, in real light.", eg: "FILM · OUTDOOR BRAND" },
    { id: "sound", name: "Sound & Sets", tag: "04", blurb: "Live sessions and music films like the SCOBY desert set — sound made visual.", eg: "FILM · LIVE SET" }
  ];

  // ---- Shop products --------------------------------------------------------
  E.SHOP = [
    { id: "atlas", name: "The Atlas Negroni", cat: "Book", price: 48, ph: "BOOK · COVER", note: "A travel-by-cocktail book. Every city, a negroni." },
    { id: "scarf1", name: "Deserts Scarf · No.1", cat: "Scarves", price: 120, ph: "CHIFFON · SCARF 01", note: "One of one. Watercolor on chiffon." },
    { id: "scarf2", name: "Deserts Scarf · No.2", cat: "Scarves", price: 120, ph: "CHIFFON · SCARF 02", note: "One of one. Watercolor on chiffon." },
    { id: "print-rangiroa", name: "Rangiroa Lagoon", cat: "Prints", price: 45, ph: "PRINT · RANGIROA", note: "Archival giclée, signed." },
    { id: "print-dagestan", name: "Dagestan Peaks", cat: "Prints", price: 45, ph: "PRINT · DAGESTAN", note: "Archival giclée, signed." },
    { id: "hoodie-gedo", name: "Go Everywhere Do Everything Hoodie", cat: "Merch", price: 68, ph: "HOODIE · GEDO", note: "Heavyweight fleece, embroidered wordmark. The flagship piece." },
    { id: "tee", name: "Field Tee", cat: "Merch", price: 38, ph: "TEE · FRONT", note: "Heavyweight, road-tested." },
    { id: "cap", name: "Everywhere Cap", cat: "Merch", price: 34, ph: "CAP · 6-PANEL", note: "For the 4am bus." },
    { id: "stickers", name: "Sticker Pack", cat: "Stickers", price: 12, ph: "STICKERS · PACK", note: "Six die-cut. Stick everywhere." }
  ];
  E.SHOP_CATS = ["All", "Scarves", "Prints", "Book", "Merch", "Stickers"];

  // ---- Dispatches (blog) ----------------------------------------------------
  E.DISPATCHES = [
    { id: "tapirs", cat: "Field Notes", title: "Three Days Tracking Tapirs", excerpt: "What it actually takes to find the animal the documentaries make look easy.", read: "8 min", coord: "Corcovado", feat: true },
    { id: "dagestan-kit", cat: "Gear", title: "The Dagestan Kit — What We Actually Packed", excerpt: "Cameras, layers, and the one bag that survived the Caucasus. Affiliate links inside.", read: "6 min", coord: "43.0°N" },
    { id: "polynesia-itin", cat: "Itineraries", title: "Seven Days in French Polynesia, by Boat", excerpt: "Rangiroa to Moorea to Teahupo'o — the route, the costs, the timing.", read: "11 min", coord: "17.6°S" },
    { id: "rainforest-cams", cat: "Gear", title: "Cameras for the Rainforest", excerpt: "Humidity, low light, and 90% chance of rain. Here's the kit that didn't die.", read: "7 min", coord: "8.5°N" },
    { id: "negroni-map", cat: "Field Notes", title: "The Negroni Map", excerpt: "An entirely unscientific atlas of the best negroni in every city we've filmed.", read: "5 min", coord: "everywhere" },
    { id: "road-budget", cat: "Itineraries", title: "Budgeting a Six-Day Road Trip", excerpt: "Cards, cash, and the travel rewards math that paid for the fuel.", read: "9 min", coord: "Michoacán" }
  ];
  E.DISPATCH_CATS = ["All", "Field Notes", "Gear", "Itineraries"];
})();
