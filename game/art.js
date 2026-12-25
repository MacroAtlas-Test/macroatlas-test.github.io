/* LE POULS DES NATIONS · portraits dessinés (SVG), utilisés quand la 3D n’est pas disponible. */
(() => {
  'use strict';
  const SKIN = ['#f6d5bf', '#eac4a5', '#d6a27e', '#b47d57', '#8d5a3b', '#5e3b26'];
  const N = l => (window.MVAvatar ? window.MVAvatar.normalize(l) : l);
  const sh = (h, k) => (window.MVAvatar ? window.MVAvatar.shade(h, k) : h);
  function hairBack(style, c, L) {
    switch (style) {
      case 'long': return `<path d="M52 170 Q40 60 100 40 Q160 60 148 170 L132 172 Q138 86 100 70 Q62 86 68 172Z" fill="${c}"/>`;
      case 'wavy': return `<path d="M54 150 Q44 60 100 40 Q156 60 146 150 Q140 160 132 150 Q138 86 100 70 Q62 86 68 150 Q60 160 54 150Z" fill="${c}"/>`;
      case 'bob': return `<path d="M54 134 Q46 54 100 40 Q154 54 146 134 L132 134 Q136 80 100 70 Q64 80 68 134Z" fill="${c}"/>`;
      case 'afro': return `<circle cx="100" cy="82" r="66" fill="${c}"/>`;
      case 'dreads': return Array.from({ length: 12 }, (_, i) => `<rect x="${52 + i * 8.3}" y="${70 + Math.abs(5.5 - i) * 3}" width="7" height="${88 - Math.abs(5.5 - i) * 5}" rx="3.5" fill="${c}"/>`).join('');
      case 'hood': return `<path d="M42 196 Q34 38 100 28 Q166 38 158 196Z" fill="${L.outfit}"/>`;
      case 'hijab': return `<path d="M40 200 Q30 34 100 26 Q170 34 160 200Z" fill="${L.accent}"/>`;
      default: return '';
    }
  }
  function hairFront(style, c, L) {
    switch (style) {
      case 'bald': return '';
      case 'buzz': return `<path d="M62 86 Q60 50 100 46 Q140 50 138 86 Q128 64 100 63 Q72 64 62 86Z" fill="${c}" opacity=".75"/>`;
      case 'side': return `<path d="M60 96 Q58 44 104 40 Q146 44 142 84 Q120 58 74 70 Q66 80 60 96Z" fill="${c}"/>`;
      case 'spiky': return `<path d="M60 88 L56 50 L74 60 L78 30 L92 52 L102 24 L110 52 L126 30 L128 58 L146 48 L140 88 Q128 64 100 62 Q72 64 60 88Z" fill="${c}"/>`;
      case 'curly': return Array.from({ length: 11 }, (_, i) => `<circle cx="${62 + i * 7.6}" cy="${58 + Math.sin(i) * 6}" r="16" fill="${c}"/>`).join('') + `<circle cx="58" cy="84" r="13" fill="${c}"/><circle cx="142" cy="84" r="13" fill="${c}"/>`;
      case 'afro': return '';
      case 'mohawk': return `<path d="M88 70 L94 22 L100 60 L106 20 L112 70Z" fill="${c}"/>`;
      case 'bun': return `<circle cx="100" cy="30" r="20" fill="${c}"/><path d="M58 92 Q60 40 100 38 Q140 40 142 92 Q132 64 100 62 Q70 62 58 92Z" fill="${c}"/>`;
      case 'ponytail': return `<path d="M58 92 Q60 40 100 38 Q140 40 142 92 Q132 64 100 62 Q70 62 58 92Z" fill="${c}"/><path d="M138 70 Q168 96 152 150 Q146 112 132 92Z" fill="${c}"/><circle cx="140" cy="74" r="6" fill="#ff6b9a"/>`;
      case 'pigtails': return `<path d="M58 92 Q60 40 100 38 Q140 40 142 92 Q132 64 100 62 Q70 62 58 92Z" fill="${c}"/><ellipse cx="44" cy="100" rx="14" ry="26" fill="${c}"/><ellipse cx="156" cy="100" rx="14" ry="26" fill="${c}"/>`;
      case 'braids': return `<path d="M58 92 Q60 42 100 40 Q140 42 142 92 Q130 66 100 64 Q70 66 58 92Z" fill="${c}"/><rect x="50" y="88" width="12" height="80" rx="6" fill="${c}"/><rect x="138" y="88" width="12" height="80" rx="6" fill="${c}"/>`;
      case 'hood': return `<path d="M54 120 Q52 52 100 46 Q148 52 146 120 Q140 70 100 64 Q60 70 54 120Z" fill="${sh(L.outfit, -0.25)}"/>`;
      case 'hijab': return `<path d="M56 130 Q54 52 100 46 Q146 52 144 130 Q138 70 100 62 Q62 70 56 130Z" fill="${sh(L.accent, -0.12)}"/><path d="M60 150 Q100 182 140 150 L150 196 Q100 214 50 196Z" fill="${L.accent}"/>`;
      case 'wavy': case 'long': case 'bob': case 'dreads': return `<path d="M60 92 Q58 44 100 40 Q142 44 140 92 Q130 62 100 60 Q70 62 60 92Z" fill="${c}"/>`;
      default: return `<path d="M60 90 Q58 44 100 40 Q142 44 140 90 Q130 62 100 60 Q70 62 60 90Z" fill="${c}"/>`;
    }
  }
  const MOUTH = { neutral: 'M88 132 Q100 136 112 132', happy: 'M84 128 Q100 146 116 128', worried: 'M88 136 Q100 128 112 136', angry: 'M86 136 Q100 128 114 136', smirk: 'M88 134 Q104 138 116 126' };
  const BROW = { neutral: [0, 0], happy: [-2, -2], worried: [6, -6], angry: [-8, 8], smirk: [0, -6] };
  function beard2D(kind, c) {
    switch (kind) {
      case 'stubble': return `<path d="M64 114 Q68 156 100 158 Q132 156 136 114 Q132 140 100 142 Q68 140 64 114Z" fill="${c}" opacity=".35"/>`;
      case 'short': return `<path d="M62 112 Q66 158 100 160 Q134 158 138 112 Q134 140 100 142 Q66 140 62 112Z" fill="${c}" opacity=".95"/>`;
      case 'full': return `<path d="M58 106 Q60 176 100 180 Q140 176 142 106 Q136 140 100 142 Q64 140 58 106Z" fill="${c}"/>`;
      case 'mustache': return `<path d="M84 124 Q100 116 116 124 Q100 130 84 124Z" fill="${c}"/>`;
      case 'goatee': return `<ellipse cx="100" cy="148" rx="12" ry="9" fill="${c}"/>`;
      default: return '';
    }
  }
  function portrait(lookIn = {}, mood = 'neutral', opts = {}) {
    if (!opts.flat && window.MVAvatar && window.MVAvatar.portraitURL) { // rendu 3D du vrai personnage (même modèle que dans la ville)
      try { const url = window.MVAvatar.portraitURL(lookIn, mood); if (typeof url === 'string') return `<img class="mv-portrait mv-face3d" src="${url}" alt="" draggable="false" style="${lookIn.bg ? `background:${lookIn.bg}` : ''}">`; } catch (e) { }
    }
    const L = N(lookIn);
    const skin = typeof L.skin === 'number' ? SKIN[L.skin] : L.skin, hc = L.hairColor || '#2b1d14', out = L.top === 'labcoat' ? '#f4f6fb' : L.top === 'overalls' ? L.pants : (L.outfit || '#4cc9ff'), acc = L.acc || 'none';
    const b = BROW[mood] || BROW.neutral;
    const masked = acc === 'mask';
    const face = masked
      ? `<ellipse cx="100" cy="104" rx="40" ry="48" fill="#11121a"/><path d="M68 92 Q100 80 132 92 L128 112 Q100 104 72 112Z" fill="#ff3d6e" opacity=".9" class="visor"/><text x="100" y="146" text-anchor="middle" font-size="18" font-weight="900" fill="#ff3d6e" font-family="monospace">0</text>`
      : `<ellipse cx="60" cy="108" rx="8" ry="12" fill="${skin}"/><ellipse cx="140" cy="108" rx="8" ry="12" fill="${skin}"/><ellipse cx="100" cy="104" rx="40" ry="48" fill="${skin}"/>
        <g class="brows"><path d="M76 ${86 + b[0] / 2} L94 ${86 + b[1] / 2}" stroke="${hc === '#e8e0d0' ? '#9b9ba6' : hc}" stroke-width="4" stroke-linecap="round"/><path d="M106 ${86 + b[1] / 2} L124 ${86 + b[0] / 2}" stroke="${hc === '#e8e0d0' ? '#9b9ba6' : hc}" stroke-width="4" stroke-linecap="round"/></g>
        <g class="eyes"><ellipse cx="85" cy="100" rx="6" ry="${mood === 'happy' ? 4 : 6.5}" fill="#fff"/><ellipse cx="115" cy="100" rx="6" ry="${mood === 'happy' ? 4 : 6.5}" fill="#fff"/><ellipse cx="85" cy="100.5" rx="4" ry="${mood === 'happy' ? 3 : 4.6}" fill="${L.eyes || '#1a1a22'}"/><ellipse cx="115" cy="100.5" rx="4" ry="${mood === 'happy' ? 3 : 4.6}" fill="${L.eyes || '#1a1a22'}"/><circle cx="86.5" cy="98.5" r="1.4" fill="#fff"/><circle cx="116.5" cy="98.5" r="1.4" fill="#fff"/></g>
        <path d="M100 104 Q96 116 100 118" stroke="#000" stroke-opacity=".25" stroke-width="2.4" fill="none"/>
        ${L.freckles ? '<g fill="#8a5a3b" opacity=".45"><circle cx="78" cy="114" r="1.6"/><circle cx="84" cy="118" r="1.6"/><circle cx="73" cy="118" r="1.4"/><circle cx="122" cy="114" r="1.6"/><circle cx="116" cy="118" r="1.6"/><circle cx="127" cy="118" r="1.4"/></g>' : ''}
        <path d="${MOUTH[mood] || MOUTH.neutral}" stroke="${L.lips || '#7a2e2e'}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        ${beard2D(L.beard, hc)}`;
    const accs = {
      glasses: `<g fill="none" stroke="#1c2233" stroke-width="3.2"><circle cx="85" cy="100" r="11"/><circle cx="115" cy="100" r="11"/><path d="M96 100 H104"/></g>`,
      sunglasses: `<g fill="#111318"><rect x="72" y="92" width="26" height="16" rx="6"/><rect x="102" y="92" width="26" height="16" rx="6"/></g><path d="M98 98 H102" stroke="#111318" stroke-width="3"/>`,
      headset: `<path d="M56 106 Q56 46 100 44 Q144 46 144 106" fill="none" stroke="#1c2233" stroke-width="6"/><rect x="48" y="96" width="14" height="26" rx="5" fill="${out}"/><path d="M58 120 Q66 140 86 138" stroke="#1c2233" stroke-width="3" fill="none"/>`,
      hat: `<path d="M58 70 Q100 20 142 70Z" fill="#3b2a1a"/><rect x="44" y="66" width="112" height="10" rx="5" fill="#3b2a1a"/>`,
      cap: `<path d="M58 80 Q60 36 100 34 Q140 36 142 80Z" fill="${L.accent}"/><path d="M96 76 Q140 70 162 84 Q130 86 96 82Z" fill="${sh(L.accent, -0.2)}"/>`,
      beanie: `<path d="M56 84 Q58 30 100 28 Q142 30 144 84Z" fill="${L.accent}"/><rect x="54" y="74" width="92" height="14" rx="7" fill="${sh(L.accent, -0.2)}"/><circle cx="100" cy="26" r="9" fill="#f4f6fb"/>`,
      helmet: `<path d="M56 86 Q58 36 100 34 Q142 36 144 86Z" fill="#ffd166"/><rect x="52" y="80" width="96" height="10" rx="5" fill="#e0a800"/>`,
      monocle: `<circle cx="115" cy="100" r="12" fill="none" stroke="#c9a227" stroke-width="3.4"/><path d="M127 104 Q134 130 130 150" stroke="#c9a227" stroke-width="1.6" fill="none"/>`,
      visor: `<rect x="66" y="90" width="68" height="20" rx="10" fill="#7df9ff" opacity=".55"/>`,
      headband: `<path d="M60 78 Q100 62 140 78" stroke="${L.accent}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
      crown: `<path d="M70 56 L70 36 L82 48 L92 30 L100 46 L108 30 L118 48 L130 36 L130 56Z" fill="#ffd166" stroke="#c9a227" stroke-width="2"/>`,
      earrings: `<circle cx="58" cy="124" r="4" fill="#ffd166"/><circle cx="142" cy="124" r="4" fill="#ffd166"/>`,
      flower: `<g transform="translate(134 62)">${[0, 72, 144, 216, 288].map(a => `<circle cx="${Math.cos(a * Math.PI / 180) * 7}" cy="${Math.sin(a * Math.PI / 180) * 7}" r="6" fill="#ff6b9a"/>`).join('')}<circle r="4.5" fill="#ffd166"/></g>`
    };
    const T = L.top;
    const collar = T === 'suit' || T === 'jacket' ? `<path d="M84 160 L100 196 L116 160Z" fill="${L.accent}"/><path d="M74 168 L96 214 L84 214 L66 176Z M126 168 L104 214 L116 214 L134 176Z" fill="${sh(out, -0.18)}"/>`
      : T === 'labcoat' ? `<path d="M84 160 L100 200 L116 160Z" fill="${L.outfit}"/><path d="M76 166 L98 222 L90 222 L70 172Z M124 166 L102 222 L110 222 L130 172Z" fill="#d9dde8"/>`
      : T === 'hoodie' ? `<path d="M70 166 Q100 186 130 166 Q124 180 100 184 Q76 180 70 166Z" fill="${sh(out, -0.2)}"/><path d="M94 180 L92 206 M106 180 L108 206" stroke="#f4f6fb" stroke-width="2.4"/>`
      : T === 'sweater' ? `<path d="M76 164 Q100 180 124 164" stroke="${sh(out, -0.2)}" stroke-width="8" fill="none"/>`
      : T === 'overalls' ? `<path d="M76 176 L124 176 L126 240 L74 240Z" fill="${L.pants}"/><path d="M80 176 L72 164 M120 176 L128 164" stroke="${L.accent}" stroke-width="6"/><rect x="90" y="186" width="20" height="14" rx="3" fill="${sh(L.pants, -0.15)}"/>`
      : T === 'armor' ? `<circle cx="56" cy="190" r="16" fill="${L.accent}"/><circle cx="144" cy="190" r="16" fill="${L.accent}"/><path d="M80 206 H120" stroke="#7df9ff" stroke-width="5" stroke-linecap="round"/>`
      : T === 'dress' || T === 'tunic' ? `<path d="M80 164 Q100 178 120 164" stroke="${L.accent}" stroke-width="4" fill="none"/>`
      : `<path d="M84 162 Q100 174 116 162" stroke="${sh(out, -0.2)}" stroke-width="4" fill="none"/>`;
    const neck = L.neck === 'scarf' ? `<path d="M70 168 Q100 188 130 168 L126 182 Q100 198 74 182Z" fill="${L.accent}"/><rect x="104" y="182" width="12" height="34" rx="4" fill="${L.accent}"/>`
      : L.neck === 'tie' ? `<path d="M96 172 L104 172 L108 214 L100 224 L92 214Z" fill="${L.accent === out ? '#c0392b' : L.accent}"/>`
      : L.neck === 'bowtie' ? `<path d="M86 166 L100 174 L114 166 L114 184 L100 176 L86 184Z" fill="${L.accent === out ? '#c0392b' : L.accent}"/>`
      : L.neck === 'necklace' ? `<path d="M80 166 Q100 194 120 166" stroke="#ffd166" stroke-width="3" fill="none"/><circle cx="100" cy="186" r="4.5" fill="#ffd166"/>` : '';
    const body = `<path d="M30 240 Q34 174 100 168 Q166 174 170 240Z" fill="${out}"/>${collar}${neck}` + (L.badge ? `<circle cx="140" cy="204" r="9" fill="${L.badge}"/>` : '');
    const bg = opts.bare ? '' : `<circle cx="100" cy="120" r="98" fill="${lookIn.bg || 'rgba(255,255,255,.06)'}"/>`;
    const hairStyle = masked ? 'none' : L.hair;
    return `<svg class="mv-portrait mood-${mood}" viewBox="0 0 200 240" aria-hidden="true">${bg}${masked ? '' : hairBack(hairStyle, hc, L)}<rect x="88" y="140" width="24" height="34" fill="${masked ? '#11121a' : skin}"/>${body}${face}${masked ? '' : hairFront(hairStyle, hc, L)}${masked ? `<path d="M48 190 Q38 36 100 26 Q162 36 152 190 L138 190 Q144 70 100 58 Q56 70 62 190Z" fill="#1d1e2a"/>` : ''}${accs[acc] || ''}</svg>`;
  }

  /* icône de la GEA et logo */
  window.MVArt = { portrait, SKIN };
})();
