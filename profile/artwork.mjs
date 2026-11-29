const C = {
  dark: { bg: "#10120f", paper: "#e5dfcf", ink: "#232820", mute: "#989b8d", moss: "#99a789", layer: "#20221d", edge: "#51554c" },
  light: { bg: "#e2dbc8", paper: "#252921", ink: "#f1ecdd", mute: "#62685d", moss: "#617453", layer: "#cec5b2", edge: "#a6a18e" }
};

const PROJECTS = [
  { name: "RYOKU ON NIXOS", detail: "Making Ryoku feel at home on NixOS.", href: "https://github.com/Ryoku-dev/Ryoku-on-NixOS" },
  { name: "VALEN", detail: "A music player I keep obsessing over.", href: "https://github.com/aethctl/valen" },
  { name: "WHY", detail: "Finding out what's actually happening on Linux.", href: "https://github.com/aethctl/why" }
];

const esc = (text) => String(text ?? "").replace(/[&<>"']/g, (ch) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
})[ch]);

const clip = (s, length) => {
  const chars = Array.from(String(s ?? "").replace(/\s+/g, " ").trim());
  return chars.length > length ? chars.slice(0, length - 1).join("") + "…" : chars.join("");
};

function grain(theme, height, seed = 37, amount = 230) {
  const color = C[theme].mute;
  let result = "";
  let state = seed;
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  for (let i = 0; i < amount; i++) {
    const x = Math.floor(random() * 880);
    const y = Math.floor(random() * height);
    if (random() < .63) {
      result += '<rect x="' + x + '" y="' + y + '" width="' + (random()*2+.4).toFixed(1) + '" height="' + (random()*1.5+.3).toFixed(1) + '" fill="' + color + '" opacity="' + (.1+random()*.12).toFixed(2) + '"/>';
    } else {
      result += '<path d="M' + x + ' ' + y + 'l' + (random()*22+3).toFixed(1) + ' ' + (random()*3-1.5).toFixed(1) + '" stroke="' + color + '" opacity="' + (.08+random()*.13).toFixed(2) + '" stroke-width=".6"/>';
    }
  }
  return '<g pointer-events="none">' + result + '</g>';
}

function svg(theme, height, description, content) {
  const c = C[theme];
  return '<svg xmlns="http://www.w3.org/2000/svg" width="880" height="' + height + '" viewBox="0 0 880 ' + height + '" role="img" aria-label="' + esc(description) + '">\n' +
    '<title>' + esc(description) + '</title><defs>' +
    '<pattern id="fibres" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 6.7H7" stroke="' + c.paper + '" stroke-opacity=".035" stroke-width=".65"/></pattern>' +
    '<clipPath id="frame"><rect width="880" height="' + height + '"/></clipPath></defs><style>' +
    'text{font-family:Arial,Helvetica,sans-serif}.display{font-family:Impact,"Arial Narrow",Arial,sans-serif;font-weight:900}.mono{font-family:ui-monospace,Consolas,monospace}' +
    '.spin{transform-box:fill-box;transform-origin:center;animation:spin 16s linear infinite}.print{animation:print 9s steps(1,end) infinite}.arm{transform-box:fill-box;transform-origin:91% 11%;animation:arm 9s ease-in-out infinite}' +
    '.sweep{animation:sweep 8s ease-in-out infinite}.float{animation:float 12s ease-in-out infinite}' +
    '@keyframes spin{to{transform:rotate(360deg)}}@keyframes print{0%,90%,95%,100%{transform:none}91%{transform:translate(2px,-1px)}93%{transform:translate(-2px,1px)}}' +
    '@keyframes arm{0%,12%,85%,100%{transform:rotate(-7deg)}26%,72%{transform:rotate(2deg)}}' +
    '@keyframes sweep{0%,15%,100%{opacity:0;transform:translateX(-240px)}36%,57%{opacity:.3}72%{opacity:0;transform:translateX(930px)}}' +
    '@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}' +
    '@media(prefers-reduced-motion:reduce){*{animation:none!important}}' +
    '</style><rect width="880" height="' + height + '" fill="' + c.bg + '"/><rect width="880" height="' + height + '" fill="url(#fibres)"/><g clip-path="url(#frame)">' + content + '</g></svg>\n';
}

function vinyl(theme, x, y, radius, spinning = false, label = false) {
  const c = C[theme];
  let grooves = "";
  for (let i = 0; i < 19; i++) {
    const r = radius * (.39 + i*.031);
    grooves += '<circle cx="' + x + '" cy="' + y + '" r="' + r.toFixed(2) + '" fill="none" stroke="' + (i%4 === 0 ? c.moss : "#41443c") + '" stroke-opacity="' + (i%4 === 0 ? ".62" : ".45") + '" stroke-width="' + (i%4 === 0 ? "1.15" : ".65") + '"/>';
  }
  return '<g' + (spinning ? ' class="spin"' : '') + '>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '" fill="#10130f" stroke="#5d6357" stroke-width="2"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + (radius-5) + '" fill="none" stroke="#9c9f8a" stroke-opacity=".28" stroke-width="2"/>' +
    grooves +
    '<circle cx="' + x + '" cy="' + y + '" r="' + (radius*.30).toFixed(2) + '" fill="' + c.moss + '"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + (radius*.26).toFixed(2) + '" fill="none" stroke="#172015" stroke-opacity=".65"/>' +
    (label ? '<text x="' + x + '" y="' + (y-7) + '" text-anchor="middle" class="mono" font-size="10" font-weight="700" fill="#1c2418">AETHCTL</text>' : '<path d="M' + (x-18) + ' ' + y + 'h36" stroke="#1d2b1b" stroke-opacity=".55" stroke-width="2"/>') +
    '<circle cx="' + x + '" cy="' + y + '" r="3.1" fill="#10130f"/>' +
    '</g>';
}

export { PROJECTS };

export function cover(theme) {
  const c=C[theme];
  return svg(theme, 318, "aethctl. I build Linux desktops and music software.",
    '<path d="M0 0H880V222L820 217L755 224L673 218L597 225L507 219L428 225L355 219L271 226L185 217L96 224L0 219Z" fill="' + c.layer + '"/>' +
    '<path d="M0 222L72 226L152 220L238 229L331 221L417 228L494 220L588 229L670 222L753 230L830 223L880 228" stroke="' + c.paper + '" stroke-opacity=".3" fill="none"/>' +
    '<g transform="rotate(-5 148 36)"><path d="M48 23L233 19L234 52L38 58Z" fill="' + c.moss + '" opacity=".67"/><path d="M47 32H219M52 39H213" stroke="' + c.ink + '" stroke-opacity=".22"/></g>' +
    '<text x="35" y="180" class="display print" font-size="117" textLength="675" lengthAdjust="spacingAndGlyphs" fill="' + c.moss + '" opacity=".24">AETHCTL.</text>' +
    '<text x="39" y="174" class="display" font-size="117" textLength="675" lengthAdjust="spacingAndGlyphs" fill="' + c.paper + '">AETHCTL.</text>' +
    '<path d="M43 186L535 181" stroke="' + c.moss + '" stroke-width="2.7"/>' +
    vinyl(theme, 757, 153, 120, true, false) +
    '<g class="arm"><circle cx="841" cy="38" r="9" fill="' + c.paper + '"/><path d="M841 39L826 75L775 139" fill="none" stroke="' + c.paper + '" stroke-width="9"/><path d="M841 39L826 75L775 139" fill="none" stroke="' + c.moss + '" stroke-width="2.2"/><path d="M767 135l15-6 7 15-14 7z" fill="' + c.paper + '"/></g>' +
    '<text x="44" y="276" fill="' + c.paper + '" font-size="22" font-weight="700">Linux desktops, music apps, and things I can&apos;t leave alone.</text>' +
    grain(theme,318,61,185));
}

export function project(theme, index) {
  const c=C[theme], p=PROJECTS[index];
  const sizes=[40,51,51];
  const shapes=[
    '<path d="M42 51L73 27L103 52L73 79Z" fill="none" stroke="#1a2417" stroke-width="4"/><path d="M42 51L73 79L103 52" fill="none" stroke="#1a2417" stroke-width="3"/>',
    '<path d="M73 28v48M50 38v27M96 38v27" stroke="#1a2417" stroke-width="5"/><circle cx="73" cy="51" r="30" fill="none" stroke="#1a2417" stroke-width="2"/>',
    '<path d="M47 70l19-37 12 28 14-22 16 30" fill="none" stroke="#1a2417" stroke-width="5"/><path d="M43 78h67" stroke="#1a2417" stroke-width="3"/>'
  ];
  return svg(theme, 111, p.name + ". " + p.detail,
    '<path d="M0 0H880V111H0Z" fill="' + c.layer + '"/><path d="M0 .8H880M0 110H880" stroke="' + c.paper + '" stroke-opacity=".16"/>' +
    '<g transform="rotate(' + (index%2===0?"-4":"3") + ' 76 54)"><path d="M27 19L127 14L132 91L30 98Z" fill="' + c.moss + '" opacity=".87"/><path d="M29 24L124 20" stroke="' + c.paper + '" stroke-opacity=".25"/>' + shapes[index] + '</g>' +
    '<text x="161" y="61" class="display print" font-size="' + sizes[index] + '" fill="' + c.paper + '">' + esc(p.name) + '</text>' +
    '<text x="162" y="88" font-size="13.5" fill="' + c.mute + '">' + esc(p.detail) + '</text>' +
    vinyl(theme, 808, 53, 43, true, false) +
    grain(theme,111,53+index*97,78));
}

export function listening(theme, data) {
  const c=C[theme];
  const valid = data && (data.status === "playing" || data.status === "paused") && data.title && data.artist;
  const playing = Boolean(valid && data.status === "playing");
  const title = valid ? clip(data.title,29) : "Not playing";
  const artist = valid ? clip(data.artist,43) : "";
  const source = valid ? clip([data.source,data.provider].filter(Boolean).join(" · "),47) : "";
  const titleSize = title.length > 23 ? 32 : title.length > 17 ? 38 : 48;
  const lineY = valid ? 189 : 199;
  const description = valid ? title + " by " + artist : "No music playing";
  return svg(theme, 255, description,
    '<path d="M0 0H880V255H0Z" fill="' + c.layer + '"/><path d="M0 0H880M0 254H880" stroke="' + c.paper + '" stroke-opacity=".19"/>' +
    '<g transform="rotate(-6 154 133)"><rect x="26" y="17" width="240" height="225" fill="' + c.bg + '" stroke="' + c.edge + '" stroke-width="1.3"/>' +
    '<path d="M28 18H263M30 234H261" stroke="' + c.moss + '" stroke-opacity=".4"/><path d="M44 28L244 227" stroke="' + c.paper + '" stroke-opacity=".045" stroke-width="2"/></g>' +
    vinyl(theme, 151, 133, 101, playing, false) +
    '<path d="M290 19V236" stroke="' + c.paper + '" stroke-opacity=".18" stroke-width="1"/>' +
    '<path class="sweep" d="M322 43L525 43" fill="none" stroke="' + c.moss + '" stroke-width="1" stroke-opacity=".5"/>' +
    '<text x="323" y="140" class="display" fill="' + c.paper + '" font-size="' + titleSize + '">' + esc(title) + '</text>' +
    (valid ? '<path d="M324 158H827" stroke="' + c.paper + '" stroke-opacity=".2"/><text x="324" y="' + lineY + '" font-size="23" font-weight="600" fill="' + c.mute + '">' + esc(artist) + '</text>' : '') +
    (source ? '<text x="325" y="227" class="mono" font-size="13" fill="' + c.moss + '">' + esc(source) + '</text>' : '') +
    grain(theme,255,253,142));
}
