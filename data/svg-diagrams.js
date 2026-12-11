/* ==========================================================================
   AI SMART LEARN - EDUCATIONAL COLOUR SVG DIAGRAM RENDERER (CLASSES 1 TO 10)
   Generates crisp, labelled, colour-coded educational vector diagrams for
   Science (Organs, Cells, Plants, Solar System, Circuits, Optics, Water Cycle,
   Food Chains, Chemistry pH/Atoms, Force & Motion), Mathematics (Place Value,
   Number Line, Geometry), Social Studies (Maps & Timelines), and Languages.
   ========================================================================== */
(function (global) {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function svgScene(spec, lang) {
    const isTe = lang === "te";
    const isHi = lang === "hi";
    const tpl = spec.tpl || "concept-map";

    if (tpl === "place-value" && Array.isArray(spec.indian) && Array.isArray(spec.intl)) {
      const indBoxes = spec.indian.map((lbl, idx) => `
        <g transform="translate(${22 + idx * 146}, 42)">
          <rect width="134" height="44" rx="10" fill="#10265B" stroke="#00DFFF" stroke-width="1.8"/>
          <text x="67" y="27" text-anchor="middle" fill="#FFE44D" font-size="12.5" font-weight="700">${esc(lbl)}</text>
        </g>`).join("");
      const intlBoxes = spec.intl.map((lbl, idx) => `
        <g transform="translate(${22 + idx * 195}, 126)">
          <rect width="180" height="44" rx="10" fill="#1E1459" stroke="#873BFF" stroke-width="1.8"/>
          <text x="90" y="27" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="700">${esc(lbl)}</text>
        </g>`).join("");
      return `
        <svg viewBox="0 0 620 190" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <text x="22" y="27" fill="#00DFFF" font-size="12" font-weight="800">${isTe ? "భారతీయ పద్ధతి (3-2-2):" : "INDIAN SYSTEM (3-2-2 COMMAS):"}</text>
          ${indBoxes}
          <text x="22" y="113" fill="#B88CFF" font-size="12" font-weight="800">${isTe ? "అంతర్జాతీయ పద్ధతి (3-3-3):" : "INTERNATIONAL SYSTEM (3-3-3 COMMAS):"}</text>
          ${intlBoxes}
        </svg>`;
    }

    if (tpl === "organ-system") {
      return `
        <svg viewBox="0 0 620 220" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="192" rx="18" fill="#071747" stroke="rgba(0,223,255,0.35)" stroke-width="1.5"/>
          <g transform="translate(88, 36)">
            <ellipse cx="44" cy="30" rx="34" ry="22" fill="#FFE44D" fill-opacity="0.22" stroke="#FFE44D" stroke-width="2"/>
            <text x="44" y="34" text-anchor="middle" fill="#FFE44D" font-size="12" font-weight="800">Brain</text>
            <line x1="44" y1="52" x2="44" y2="76" stroke="#C9D8FF" stroke-width="3" stroke-dasharray="4 3"/>
            <ellipse cx="22" cy="96" rx="22" ry="28" fill="#00DFFF" fill-opacity="0.22" stroke="#00DFFF" stroke-width="2"/>
            <ellipse cx="66" cy="96" rx="22" ry="28" fill="#00DFFF" fill-opacity="0.22" stroke="#00DFFF" stroke-width="2"/>
            <text x="44" y="100" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800">Lungs</text>
            <circle cx="44" cy="100" r="14" fill="#FF5E7E" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="1.5"/>
            <text x="44" y="104" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">Heart</text>
            <rect x="20" y="132" width="48" height="28" rx="12" fill="#22E5A8" fill-opacity="0.25" stroke="#22E5A8" stroke-width="2"/>
            <text x="44" y="150" text-anchor="middle" fill="#6EE7B7" font-size="11" font-weight="800">Stomach</text>
          </g>
          <g fill="#C9D8FF" font-size="12" font-weight="600">
            <text x="220" y="54" fill="#FFE44D" font-weight="800">1. Brain & Nerves → Control & Reflexes</text>
            <text x="220" y="90" fill="#00DFFF" font-weight="800">2. Lungs (Alveoli) → O₂ In, CO₂ Out</text>
            <text x="220" y="126" fill="#FF8AA2" font-weight="800">3. Heart & Vessels → Double Blood Circulation</text>
            <text x="220" y="162" fill="#22E5A8" font-weight="800">4. Stomach & Kidneys → Digestion & Excretion</text>
          </g>
        </svg>`;
    }

    if (tpl === "cell-diagram") {
      return `
        <svg viewBox="0 0 620 220" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="192" rx="18" fill="#071747" stroke="rgba(34,229,168,0.4)" stroke-width="1.5"/>
          <rect x="44" y="34" width="220" height="152" rx="28" fill="#10265B" stroke="#22E5A8" stroke-width="3.5"/>
          <rect x="54" y="44" width="200" height="132" rx="22" fill="#0B1F4F" stroke="#00DFFF" stroke-width="1.8" stroke-dasharray="5 3"/>
          <circle cx="114" cy="108" r="28" fill="#873BFF" fill-opacity="0.5" stroke="#FFE44D" stroke-width="2.2"/>
          <text x="114" y="112" text-anchor="middle" fill="#FFE44D" font-size="11.5" font-weight="800">Nucleus</text>
          <ellipse cx="195" cy="82" rx="28" ry="14" fill="#FF5E7E" fill-opacity="0.45" stroke="#FF8AA2" stroke-width="1.8"/>
          <text x="195" y="86" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">Mitochondria</text>
          <ellipse cx="195" cy="134" rx="30" ry="15" fill="#22E5A8" fill-opacity="0.4" stroke="#22E5A8" stroke-width="1.8"/>
          <text x="195" y="138" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">Chloroplast</text>
          <g font-size="12" font-weight="700">
            <text x="290" y="58" fill="#22E5A8">• Cell Wall / Membrane → Selective Barrier</text>
            <text x="290" y="92" fill="#FFE44D">• Nucleus (DNA) → Control Centre</text>
            <text x="290" y="126" fill="#FF8AA2">• Mitochondria → Cellular ATP Energy</text>
            <text x="290" y="160" fill="#00DFFF">• Chloroplast & Vacuole → Plant Food & Water</text>
          </g>
        </svg>`;
    }

    if (tpl === "plant-parts") {
      return `
        <svg viewBox="0 0 620 220" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="192" rx="18" fill="#071747" stroke="rgba(34,229,168,0.4)" stroke-width="1.5"/>
          <circle cx="72" cy="48" r="20" fill="#FFE44D"/>
          <text x="72" y="52" text-anchor="middle" fill="#020B35" font-size="11" font-weight="800">SUN</text>
          <line x1="160" y1="54" x2="160" y2="162" stroke="#22E5A8" stroke-width="6" stroke-linecap="round"/>
          <circle cx="160" cy="46" r="14" fill="#FF5E7E" stroke="#FFE44D" stroke-width="2.5"/>
          <ellipse cx="124" cy="98" rx="32" ry="13" transform="rotate(-18 124 98)" fill="#22E5A8"/>
          <ellipse cx="196" cy="92" rx="32" ry="13" transform="rotate(18 196 92)" fill="#22E5A8"/>
          <path d="M160 162 L134 190 M160 162 L160 194 M160 162 L186 190" stroke="#B88CFF" stroke-width="3" stroke-linecap="round"/>
          <g font-size="12" font-weight="700">
            <text x="260" y="54" fill="#FF8AA2">• Flower → Reproduction & Seed Formation</text>
            <text x="260" y="92" fill="#22E5A8">• Leaf (Chlorophyll + Stomata) → Photosynthesis</text>
            <text x="260" y="130" fill="#00DFFF">• Stem (Xylem & Phloem) → Water & Food Transport</text>
            <text x="260" y="168" fill="#B88CFF">• Roots → Anchor Plant & Absorb Soil Water</text>
          </g>
        </svg>`;
    }

    if (tpl === "solar-system") {
      return `
        <svg viewBox="0 0 620 210" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="12" width="580" height="186" rx="18" fill="#020B35" stroke="rgba(0,223,255,0.42)" stroke-width="1.5"/>
          <ellipse cx="110" cy="105" rx="95" ry="52" fill="none" stroke="rgba(255,255,255,0.22)" stroke-dasharray="4 3"/>
          <ellipse cx="110" cy="105" rx="185" ry="70" fill="none" stroke="rgba(0,223,255,0.28)" stroke-dasharray="4 3"/>
          <ellipse cx="110" cy="105" rx="320" ry="84" fill="none" stroke="rgba(135,59,255,0.34)" stroke-dasharray="4 3"/>
          <circle cx="88" cy="105" r="28" fill="#FFE44D"/>
          <text x="88" y="109" text-anchor="middle" fill="#020B35" font-size="12" font-weight="800">SUN</text>
          <circle cx="152" cy="84" r="6" fill="#C9D8FF"/><circle cx="204" cy="112" r="10" fill="#00DFFF"/>
          <text x="204" y="136" text-anchor="middle" fill="#00DFFF" font-size="10.5" font-weight="700">Earth</text>
          <circle cx="272" cy="82" r="8" fill="#FF5E7E"/>
          <text x="272" y="104" text-anchor="middle" fill="#FF8AA2" font-size="10" font-weight="700">Mars</text>
          <circle cx="348" cy="108" r="18" fill="#F59E0B"/>
          <text x="348" y="140" text-anchor="middle" fill="#FFE44D" font-size="10.5" font-weight="700">Jupiter</text>
          <g transform="translate(425, 102)"><ellipse rx="24" ry="7" fill="none" stroke="#FFE44D" stroke-width="2"/><circle r="13" fill="#B88CFF"/></g>
          <text x="425" y="134" text-anchor="middle" fill="#B88CFF" font-size="10.5" font-weight="700">Saturn</text>
          <circle cx="515" cy="96" r="11" fill="#008CFF"/>
          <text x="515" y="122" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="700">Neptune</text>
        </svg>`;
    }

    if (tpl === "electric-circuit") {
      return `
        <svg viewBox="0 0 620 200" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="172" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
          <rect x="90" y="42" width="440" height="116" rx="14" fill="none" stroke="#00DFFF" stroke-width="3"/>
          <rect x="275" y="24" width="70" height="34" rx="8" fill="#10265B" stroke="#FFE44D" stroke-width="2"/>
          <text x="310" y="46" text-anchor="middle" fill="#FFE44D" font-size="11.5" font-weight="800">+ Battery −</text>
          <circle cx="310" cy="158" r="20" fill="#FFE44D" fill-opacity="0.28" stroke="#FFE44D" stroke-width="2.5"/>
          <text x="310" y="162" text-anchor="middle" fill="#FFE44D" font-size="11.5" font-weight="800">💡 Bulb</text>
          <rect x="64" y="84" width="56" height="30" rx="8" fill="#10265B" stroke="#22E5A8" stroke-width="2"/>
          <text x="92" y="103" text-anchor="middle" fill="#22E5A8" font-size="10.5" font-weight="800">Switch</text>
          <rect x="500" y="84" width="60" height="30" rx="8" fill="#10265B" stroke="#FF5E7E" stroke-width="2"/>
          <text x="530" y="103" text-anchor="middle" fill="#FF8AA2" font-size="10.5" font-weight="800">Fuse (Ω)</text>
          <text x="195" y="95" text-anchor="middle" fill="#C9D8FF" font-size="12" font-weight="700">I = V / R  →  P = V × I</text>
        </svg>`;
    }

    if (tpl === "light-optics") {
      return `
        <svg viewBox="0 0 620 200" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="172" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
          <line x1="120" y1="154" x2="500" y2="154" stroke="#B88CFF" stroke-width="4"/>
          <line x1="310" y1="36" x2="310" y2="154" stroke="#C9D8FF" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="150" y1="48" x2="310" y2="154" stroke="#FFE44D" stroke-width="3.2"/>
          <line x1="310" y1="154" x2="470" y2="48" stroke="#00DFFF" stroke-width="3.2"/>
          <text x="190" y="72" fill="#FFE44D" font-size="12" font-weight="800">Incident Ray (∠i)</text>
          <text x="320" y="54" fill="#C9D8FF" font-size="11.5" font-weight="700">Normal (90°)</text>
          <text x="382" y="72" fill="#00DFFF" font-size="12" font-weight="800">Reflected Ray (∠r)</text>
          <text x="310" y="176" text-anchor="middle" fill="#22E5A8" font-size="12" font-weight="800">Mirror Surface (∠i = ∠r  •  1/f = 1/v + 1/u)</text>
        </svg>`;
    }

    if (tpl === "water-cycle") {
      return `
        <svg viewBox="0 0 620 210" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="182" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
          <circle cx="88" cy="54" r="24" fill="#FFE44D"/>
          <ellipse cx="420" cy="56" rx="76" ry="24" fill="#1E3A8A" stroke="#00DFFF" stroke-width="2"/>
          <text x="420" y="60" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">Condensation (Clouds)</text>
          <path d="M160 144 Q160 94 260 66" fill="none" stroke="#FFE44D" stroke-width="2.5" stroke-dasharray="5 3"/>
          <text x="200" y="114" fill="#FFE44D" font-size="11.5" font-weight="800">1. Evaporation ↑</text>
          <path d="M400 84 L388 134 M425 84 L413 134 M450 84 L438 134" stroke="#00DFFF" stroke-width="2.6" stroke-linecap="round"/>
          <text x="478" y="116" fill="#00DFFF" font-size="11.5" font-weight="800">3. Rain ↓</text>
          <rect x="60" y="146" width="500" height="32" rx="10" fill="#008CFF" fill-opacity="0.32" stroke="#22E5A8" stroke-width="1.8"/>
          <text x="310" y="167" text-anchor="middle" fill="#6EE7B7" font-size="12" font-weight="800">Rivers, Lakes & Groundwater Storage (AP Watershed)</text>
        </svg>`;
    }

    if (tpl === "food-chain") {
      return `
        <svg viewBox="0 0 620 205" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="12" width="580" height="180" rx="18" fill="#071747" stroke="rgba(34,229,168,0.4)" stroke-width="1.5"/>
          <polygon points="310,28 485,172 135,172" fill="#10265B" stroke="#00DFFF" stroke-width="2"/>
          <line x1="195" y1="124" x2="425" y2="124" stroke="#00DFFF" stroke-width="1.6"/>
          <line x1="252" y1="78" x2="368" y2="78" stroke="#FFE44D" stroke-width="1.6"/>
          <text x="310" y="64" text-anchor="middle" fill="#FF8AA2" font-size="11" font-weight="800">Carnivore (10 J)</text>
          <text x="310" y="108" text-anchor="middle" fill="#FFE44D" font-size="12" font-weight="800">Herbivores (100 J)</text>
          <text x="310" y="154" text-anchor="middle" fill="#22E5A8" font-size="12.5" font-weight="800">Green Producers • Plants (1000 J)</text>
        </svg>`;
    }

    if (tpl === "chemistry-process") {
      return `
        <svg viewBox="0 0 620 200" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="172" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
          <rect x="52" y="42" width="150" height="44" rx="12" fill="#FF5E7E" fill-opacity="0.22" stroke="#FF5E7E" stroke-width="2"/>
          <text x="127" y="68" text-anchor="middle" fill="#FF8AA2" font-size="12" font-weight="800">Reactants / Acid (pH&lt;7)</text>
          <rect x="235" y="42" width="150" height="44" rx="12" fill="#22E5A8" fill-opacity="0.22" stroke="#22E5A8" stroke-width="2"/>
          <text x="310" y="68" text-anchor="middle" fill="#6EE7B7" font-size="12" font-weight="800">Neutral • pH = 7 (Water)</text>
          <rect x="418" y="42" width="150" height="44" rx="12" fill="#008CFF" fill-opacity="0.24" stroke="#00DFFF" stroke-width="2"/>
          <text x="493" y="68" text-anchor="middle" fill="#00DFFF" font-size="12" font-weight="800">Products / Base (pH&gt;7)</text>
          <rect x="52" y="114" width="516" height="22" rx="11" fill="url(#phGrad)" stroke="#FFFFFF" stroke-width="1"/>
          <defs><linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FF5E7E"/><stop offset="50%" stop-color="#22E5A8"/><stop offset="100%" stop-color="#873BFF"/></linearGradient></defs>
          <text x="310" y="158" text-anchor="middle" fill="#FFE44D" font-size="12" font-weight="800">Conservation of Mass • Balanced Atoms • Neutralisation (Salt + Water)</text>
        </svg>`;
    }

    if (tpl === "force-motion") {
      return `
        <svg viewBox="0 0 620 200" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="172" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
          <line x1="60" y1="146" x2="560" y2="146" stroke="#C9D8FF" stroke-width="3"/>
          <rect x="245" y="78" width="130" height="68" rx="14" fill="#10265B" stroke="#FFE44D" stroke-width="2.5"/>
          <text x="310" y="116" text-anchor="middle" fill="#FFE44D" font-size="13" font-weight="800">Mass (m)</text>
          <line x1="378" y1="112" x2="500" y2="112" stroke="#00DFFF" stroke-width="4"/>
          <polygon points="508,112 492,104 492,120" fill="#00DFFF"/>
          <text x="442" y="98" text-anchor="middle" fill="#00DFFF" font-size="12" font-weight="800">Force (F = ma) →</text>
          <line x1="242" y1="130" x2="132" y2="130" stroke="#FF5E7E" stroke-width="3.5"/>
          <polygon points="124,130 140,123 140,137" fill="#FF5E7E"/>
          <text x="184" y="118" text-anchor="middle" fill="#FF8AA2" font-size="11.5" font-weight="800">← Friction</text>
        </svg>`;
    }

    if (tpl === "math-geometry" || tpl === "math-numberline") {
      if (tpl === "math-numberline") {
        const ticks = [-2, -1, 0, 1, 2, 3, 4].map((v, i) => {
          const x = 90 + i * 74;
          return `<line x1="${x}" y1="90" x2="${x}" y2="110" stroke="#00DFFF" stroke-width="2.2"/><circle cx="${x}" cy="100" r="${v === 0 ? 7 : 4.5}" fill="${v === 0 ? '#FFE44D' : '#00DFFF'}"/><text x="${x}" y="132" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">${v}</text>`;
        }).join("");
        return `
          <svg viewBox="0 0 620 185" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
            <rect x="20" y="14" width="580" height="156" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
            <line x1="56" y1="100" x2="564" y2="100" stroke="#00DFFF" stroke-width="3"/>
            ${ticks}
            <text x="310" y="54" text-anchor="middle" fill="#FFE44D" font-size="13" font-weight="800">← Smaller (Negative)   |   Origin 0   |   Greater (Positive) →</text>
          </svg>`;
      }
      return `
        <svg viewBox="0 0 620 205" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="176" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
          <polygon points="105,158 310,158 105,48" fill="#008CFF" fill-opacity="0.22" stroke="#00DFFF" stroke-width="3"/>
          <rect x="105" y="138" width="20" height="20" fill="none" stroke="#FFE44D" stroke-width="2"/>
          <text x="90" y="105" text-anchor="end" fill="#22E5A8" font-size="12" font-weight="800">Height (h)</text>
          <text x="208" y="176" text-anchor="middle" fill="#00DFFF" font-size="12" font-weight="800">Base (b)</text>
          <text x="232" y="96" fill="#FFE44D" font-size="12" font-weight="800">Hypotenuse / Side</text>
          <circle cx="468" cy="105" r="54" fill="#873BFF" fill-opacity="0.18" stroke="#B88CFF" stroke-width="2.5"/>
          <line x1="468" y1="105" x2="522" y2="105" stroke="#FFE44D" stroke-width="2.5"/>
          <text x="492" y="98" fill="#FFE44D" font-size="11.5" font-weight="800">r</text>
          <text x="468" y="176" text-anchor="middle" fill="#C9D8FF" font-size="11.5" font-weight="700">90° Right Angle • Radius (r) • Area & Perimeter</text>
        </svg>`;
    }

    if (tpl === "social-map" || tpl === "social-timeline") {
      if (tpl === "social-map") {
        return `
          <svg viewBox="0 0 620 200" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
            <rect x="20" y="14" width="580" height="172" rx="18" fill="#071747" stroke="rgba(0,223,255,0.4)" stroke-width="1.5"/>
            <g transform="translate(115, 100)">
              <circle r="52" fill="#10265B" stroke="#00DFFF" stroke-width="2"/>
              <line x1="0" y1="-44" x2="0" y2="44" stroke="#FFE44D" stroke-width="2.2"/>
              <line x1="-44" y1="0" x2="44" y2="0" stroke="#00DFFF" stroke-width="2.2"/>
              <text x="0" y="-48" text-anchor="middle" fill="#FFE44D" font-size="12" font-weight="800">N</text>
              <text x="0" y="59" text-anchor="middle" fill="#C9D8FF" font-size="12" font-weight="800">S</text>
              <text x="53" y="4" text-anchor="middle" fill="#00DFFF" font-size="12" font-weight="800">E</text>
              <text x="-53" y="4" text-anchor="middle" fill="#00DFFF" font-size="12" font-weight="800">W</text>
            </g>
            <g font-size="12" font-weight="700">
              <text x="225" y="64" fill="#FFE44D">• Tropic of Cancer (23°30'N) & Latitude Belts</text>
              <text x="225" y="102" fill="#00DFFF">• Standard Meridian (82°30'E) — IST (+5:30 GMT)</text>
              <text x="225" y="140" fill="#22E5A8">• Godavari, Krishna & Bay of Bengal Coastal Plains (AP)</text>
            </g>
          </svg>`;
      }
      return `
        <svg viewBox="0 0 620 190" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
          <rect x="20" y="14" width="580" height="162" rx="18" fill="#071747" stroke="rgba(135,59,255,0.45)" stroke-width="1.5"/>
          <line x1="70" y1="96" x2="550" y2="96" stroke="#00DFFF" stroke-width="3.5"/>
          <circle cx="130" cy="96" r="14" fill="#008CFF"/><text x="130" y="100" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">1</text>
          <text x="130" y="66" text-anchor="middle" fill="#FFE44D" font-size="12" font-weight="800">Causes</text>
          <circle cx="310" cy="96" r="14" fill="#873BFF"/><text x="310" y="100" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">2</text>
          <text x="310" y="66" text-anchor="middle" fill="#00DFFF" font-size="12" font-weight="800">Key Event / Charter</text>
          <circle cx="490" cy="96" r="14" fill="#22E5A8"/><text x="490" y="100" text-anchor="middle" fill="#020B35" font-size="11" font-weight="800">3</text>
          <text x="490" y="66" text-anchor="middle" fill="#6EE7B7" font-size="12" font-weight="800">Modern Rights & Society</text>
        </svg>`;
    }

    const parts = Array.isArray(spec.parts) && spec.parts.length
      ? spec.parts.slice(0, 3)
      : [
          { label: (spec.nodes && spec.nodes[0]) || "Concept", labelTe: (spec.nodes && spec.nodes[0]) || "భావన", color: "#00DFFF" },
          { label: (spec.nodes && spec.nodes[1]) || "Meaning", labelTe: (spec.nodes && spec.nodes[1]) || "అర్థం", color: "#FFE44D" },
          { label: (spec.nodes && spec.nodes[2]) || "Practice", labelTe: (spec.nodes && spec.nodes[2]) || "అభ్యాసం", color: "#22E5A8" }
        ];
    const cardsSvg = parts.map((pt, idx) => {
      const x = 24 + idx * 196;
      const lbl = isHi || !isTe ? pt.label : (pt.labelTe || pt.label);
      const shortTxt = String(lbl || "").length > 26 ? String(lbl).slice(0, 24) + "…" : lbl;
      const arrow = idx < parts.length - 1
        ? `<path d="M ${x + 174} 78 L ${x + 194} 78" stroke="#00DFFF" stroke-width="2.8" stroke-linecap="round"/><polygon points="${x + 194},78 ${x + 186},73 ${x + 186},83" fill="#00DFFF"/>`
        : "";
      return `
        <g>
          <rect x="${x}" y="30" width="174" height="96" rx="16" fill="#10265B" stroke="${pt.color || '#00DFFF'}" stroke-width="2"/>
          <circle cx="${x + 24}" cy="54" r="11" fill="${pt.color || '#00DFFF'}"/>
          <text x="${x + 24}" y="58" text-anchor="middle" fill="#020B35" font-size="11.5" font-weight="800">${idx + 1}</text>
          <text x="${x + 87}" y="94" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">${esc(shortTxt)}</text>
          ${arrow}
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 620 154" class="syl-concept-svg" role="img" aria-label="${esc(spec.title)}">
        ${cardsSvg}
      </svg>`;
  }

  function renderDiagramHTML(ch, sub, lang, cleanFn) {
    const spec = ch && ch.diagramSpec;
    if (!spec) return "";
    const isTe = lang === "te";
    const isHi = lang === "hi";
    const clean = typeof cleanFn === "function" ? cleanFn : (s) => String(s || "");
    const title = esc(isTe ? clean(spec.titleTe || spec.title, "te") : clean(spec.title, lang));
    const desc = spec.summary
      ? `<p class="syl-diagram-desc">${esc(isTe ? clean(spec.summaryTe || spec.summary, "te") : clean(spec.summary, lang))}</p>`
      : "";
    const svg = svgScene(spec, lang);
    const parts = Array.isArray(spec.parts) ? spec.parts : [];
    const partsHTML = parts.length
      ? `<div class="syl-diagram-parts-grid">${parts.map((pt, idx) => `
          <div class="syl-diagram-part-item">
            <span class="syl-dp-badge" style="border-color:${pt.color || '#00DFFF'}; color:${pt.color || '#00DFFF'};">${idx + 1}</span>
            <div>
              <strong>${esc(isHi || !isTe ? pt.label : (pt.labelTe || pt.label))}</strong>
              <div>${esc(isHi || !isTe ? pt.role : (pt.roleTe || pt.role))}</div>
            </div>
          </div>`).join("")}</div>`
      : "";

    const fsLabel = isHi ? "⛶ पूर्ण स्क्रीन" : isTe ? "⛶ పూర్తి స్క్రీన్" : "⛶ Full Screen";
    return `
      <div class="syl-diagram-frame">
        <div class="syl-diagram-head-row">
          <div class="syl-diagram-caption">${title}</div>
          <button type="button" class="media-fs-btn media-fs-btn-inline" onclick="if(window.App&&App.toggleMediaFullscreen)App.toggleMediaFullscreen(this)">${fsLabel}</button>
        </div>
        ${desc}
        ${svg}
        ${partsHTML}
      </div>`;
  }

  global._AP_SCERT_DIAGRAMS = {
    renderDiagramHTML
  };
})(window);
