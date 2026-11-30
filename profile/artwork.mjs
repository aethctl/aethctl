
const THEMES = {
  dark: {
    edge: "#0d1117", base: "#15110f", deep: "#211712", brown: "#503325",
    walnut: "#34271e", parchment: "#d7bfa0", ivory: "#f0dcc0",
    ink: "#28201c", faded: "#b79b7d", copper: "#ae7044", tape: "#a89978"
  },
  light: {
    edge: "#ffffff", base: "#201915", deep: "#2d1f17", brown: "#624332",
    walnut: "#433126", parchment: "#e3cba9", ivory: "#f3e1c6",
    ink: "#28201c", faded: "#c7a888", copper: "#b47c53", tape: "#b5a585"
  }
};

export const PROJECTS = [
  { name: "Ryoku on NixOS", url: "https://github.com/Ryoku-dev/Ryoku-on-NixOS" },
  { name: "Ryoku", url: "https://github.com/Ryoku-dev/ryoku" },
  { name: "Ryomanager", url: "https://github.com/Ryoku-dev/ryomanager" },
  { name: "Ryomarket", url: "https://github.com/Ryoku-dev/ryomarket" },
  { name: "why", url: "https://github.com/aethctl/why" }
];

function escape(s) {
  return String(s ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  })[ch]);
}

function cut(s, n) {
  const t = [...String(s ?? "").trim().replace(/\s+/g, " ")];
  return t.length > n ? t.slice(0, n - 1).join("") + "…" : t.join("");
}

function random(seed) {
  let n = seed >>> 0;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}

function scratches(theme, seed, count, height) {
  const rng = random(seed);
  const c = THEMES[theme];
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = 22 + Math.floor(rng() * 837);
    const y = 9 + Math.floor(rng() * (height - 17));
    if (rng() < .61) {
      out += '<path d="M' + x + ' ' + y + 'l' +
        (rng()*19+2).toFixed(1) + ' ' + (rng()*3-1.5).toFixed(1) +
        '" stroke="' + (rng() < .5 ? c.faded : c.ink) +
        '" stroke-width="' + (.4+rng()*.7).toFixed(1) +
        '" opacity="' + (.055+rng()*.1).toFixed(2) + '"/>';
    } else {
      out += '<circle cx="' + x + '" cy="' + y + '" r="' +
        (.3+rng()*1.3).toFixed(1) + '" fill="' + c.ivory +
        '" opacity="' + (.025+rng()*.10).toFixed(2) + '"/>';
    }
  }
  return '<g pointer-events="none">' + out + '</g>';
}

function svg(theme, height, title, body) {
  const c = THEMES[theme];
  return '<svg xmlns="http://www.w3.org/2000/svg" width="880" height="' + height +
    '" viewBox="0 0 880 ' + height + '" role="img" aria-label="' + escape(title) + '">\n' +
    '<title>' + escape(title) + '</title><defs>' +
    '<linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#513522"/><stop offset=".48" stop-color="#251914"/><stop offset="1" stop-color="#805034"/></linearGradient>' +
    '<linearGradient id="inkfall" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#17110e"/><stop offset=".5" stop-color="#3b281f"/><stop offset="1" stop-color="#160f0d"/></linearGradient>' +
    '<linearGradient id="paper" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#eddbbf"/><stop offset=".55" stop-color="#ceb491"/><stop offset="1" stop-color="#b99b7e"/></linearGradient>' +
    '<radialGradient id="lamplight"><stop stop-color="#efa65d" stop-opacity=".66"/><stop offset=".25" stop-color="#aa5d2a" stop-opacity=".32"/><stop offset="1" stop-color="#b6612a" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="stain"><stop offset=".63" stop-color="#5b3c2b" stop-opacity="0"/><stop offset=".75" stop-color="#865738" stop-opacity=".32"/><stop offset=".84" stop-color="#8e5e37" stop-opacity=".14"/><stop offset="1" stop-color="#4c3224" stop-opacity="0"/></radialGradient>' +
    '<pattern id="paperfibres" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 6.7H7" stroke="#f4dfb9" stroke-opacity=".044"/><path d="M3 0V3" stroke="#49392a" stroke-opacity=".035"/></pattern>' +
    '<filter id="shadow" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="6"/></filter>' +
    '<filter id="soft" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="14"/></filter>' +
    '<clipPath id="canvas"><rect x="0" y="0" width="880" height="' + height + '"/></clipPath>' +
    '</defs><style>' +
    'text{font-family:Georgia,"Times New Roman",serif}.headline{font-family:Impact,"Arial Narrow",Arial,sans-serif;font-weight:900}.serif{font-family:Georgia,"Times New Roman",serif}.type{font-family:"Courier New",monospace}' +
    '.spindle{transform-box:fill-box;transform-origin:center;animation:spindle 4.6s linear infinite}' +
    '.needle{transform-box:fill-box;transform-origin:87% 15%;animation:needle 5.2s cubic-bezier(.45,.03,.4,.98) infinite}' +
    '.pulse{animation:pulse 2.5s ease-in-out infinite}.fly{animation:fly 4.3s ease-in-out infinite}' +
    '.inkshift{animation:inkshift 4.1s steps(1,end) infinite}' +
    '.reveal{animation:reveal 5.5s cubic-bezier(.23,.84,.22,1) infinite}' +
    '.leaf{transform-box:fill-box;transform-origin:50% 10%;animation:sway 2.7s ease-in-out infinite}' +
    '.photo{animation:photo 6.3s ease-in-out infinite}' +
    '.shine{animation:shine 4.5s cubic-bezier(.22,.8,.2,1) infinite}' +
    '.twinkle{transform-box:fill-box;transform-origin:center;animation:twinkle 2.4s ease-in-out infinite}' +
    '.bookDrift{animation:bookDrift 5.8s ease-in-out infinite}' +
    '.pageDrift{animation:pageDrift 6.5s ease-in-out infinite}' +
    '.lampFlicker{animation:lampFlicker 2.7s ease-in-out infinite}' +
    '@keyframes spindle{to{transform:rotate(360deg)}}' +
    '@keyframes needle{0%,14%,81%,100%{transform:rotate(-12deg)}25%,72%{transform:rotate(3deg)}}' +
    '@keyframes pulse{0%,100%{opacity:.62}50%{opacity:1}}' +
    '@keyframes fly{0%,100%{transform:translateY(0)}50%{transform:translateY(-13px)}}' +
    '@keyframes inkshift{0%,82%,92%,100%{transform:none}84%{transform:translate(4px,-2px)}86%{transform:translate(-3px,1px)}89%{transform:translate(2px,0)}}' +
    '@keyframes reveal{0%,6%,100%{opacity:.35;transform:translateY(8px)}18%,90%{opacity:1;transform:translateY(0)}}' +
    '@keyframes sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(13deg)}}' +
    '@keyframes photo{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(3px) rotate(1deg)}}' +
    '@keyframes shine{0%,15%,100%{opacity:0;transform:translateX(-250px)}34%,48%{opacity:.35}80%{opacity:0;transform:translateX(850px)}}' +
    '@keyframes twinkle{0%,100%{opacity:.38;transform:scale(.82)}47%{opacity:1;transform:scale(1.22)}}' +
    '@keyframes bookDrift{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(.8deg)}}' +
    '@keyframes pageDrift{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-5px) rotate(2deg)}}' +
    '@keyframes lampFlicker{0%,100%{opacity:.56}12%{opacity:.94}16%{opacity:.64}52%{opacity:.95}69%{opacity:.72}}' +
    '@media(prefers-reduced-motion:reduce){*{animation:none!important}}' +
    '</style><rect width="880" height="' + height + '" fill="' + c.edge + '"/><g clip-path="url(#canvas)">' +
    body + '</g></svg>\n';
}

function tape(x, y, width=88, height=24, angle=-7) {
  return '<g transform="rotate(' + angle + ' ' + (x+width/2) + ' ' + (y+height/2) + ')">' +
    '<path d="M' + x + ' ' + y + 'l10 2 10-3 9 2 12-2 12 3 10-2 ' + (width-73) +
    ' 2v' + height + 'l-10-1-8 2-11-1-13 1-11-2-9 2-9-1-10 1Z" fill="#b9a584" opacity=".82"/>' +
    '<path d="M' + (x+6) + ' ' + (y+4) + 'h' + (width-15) + 'M' + (x+4) + ' ' + (y+height-6) +
    'h' + (width-12) + '" stroke="#63503c" stroke-opacity=".14"/></g>';
}

function paper(x, y, width, height, fill='url(#paper)') {
  return '<path d="M' + x + ' ' + (y+5) +
    'l15-4 23 2 21-4 20 3 22-3 30 4 33-4 25 3 27-3 31 3 25-4 ' +
    (width-299) + ' 2 7 5 0 ' + (height-15) +
    ' -23 4 -24-3 -26 4 -31-2 -25 5 -32-3 -28 4 -25-4 -26 4 -25-3 -27 4 -28-3 -17 3Z" fill="' + fill + '"/>';
}

function record(cx, cy, radius, spinning) {
  let lines = '';
  for(let i=0;i<18;i++)lines += '<circle cx="' + cx + '" cy="' + cy +
    '" r="' + (radius*(.43+i*.030)).toFixed(2) + '" fill="none" stroke="' +
    (i%5===0 ? "#7d7565" : "#3b3a36") + '" stroke-opacity="' + (i%5===0 ? ".66" : ".52") +
    '" stroke-width="' + (i%5===0 ? "1.05" : ".65") + '"/>';
  return '<g' + (spinning ? ' class="spindle"' : '') + '>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + radius + '" fill="#0c0b0b" stroke="#817867" stroke-width="2"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (radius-5) + '" fill="none" stroke="#c4b5a0" stroke-opacity=".2" stroke-width="1.7"/>' +
    lines + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (radius*.29) +
    '" fill="#c2a07e" stroke="#d8c1a1" stroke-width="1.2"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (radius*.25) + '" fill="none" stroke="#50372b" opacity=".7"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#0d0c0b"/></g>';
}

function silhouetteLandscape(x,y,w,h,kind='pine') {
  if(kind==='mountain'){
    return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#6c5a4c"/>' +
      '<path d="M'+x+' '+(y+h)+'l'+(w*.17)+' -'+(h*.8)+' '+(w*.19)+' '+(h*.47)+' '+(w*.13)+' -'+(h*.56)+' '+(w*.25)+' '+(h*.7)+' '+(w*.26)+' -'+(h*.38)+'V'+(y+h)+'Z" fill="#2f2a27"/>'+
      '<path d="M'+(x+w*.17)+' '+(y+h*.2)+'l'+(w*.09)+' '+(h*.27)+' '+(w*.04)+' -'+(h*.04)+' '+(w*.06)+' '+(h*.04)+'M'+(x+w*.49)+' '+(y+h*.1)+'l'+(w*.08)+' '+(h*.25)+' '+(w*.05)+' -'+(h*.04)+' '+(w*.09)+' '+(h*.06)+'" stroke="#d7c6b1" stroke-width="6" fill="none"/>';
  }
  let trees='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#5f5042"/>';
  for(let i=0;i<11;i++){
    const px=x+8+i*w/10, top=y+(i%3)*7+8;
    trees+='<path d="M'+px+' '+top+'l-11 21h5l-8 14h8l-5 14h21l-6-14h9l-8-14h5Z" fill="'+(i%2===0?'#1f211e':'#30302a')+'" opacity=".83"/>';
  }
  return trees;
}

function hangingVines(x, y, scale, angle, variant = 0) {
  const leafColors = ["#343e2d", "#52633f", "#6f7849", "#283222", "#8b8555"];
  let leaves = '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ') rotate(' + angle + ')"><g class="leaf">' +
    '<path d="M2 -12C-14 39 30 64 13 102S-7 146 24 188S13 242 33 286" fill="none" stroke="#666a43" stroke-width="3.5"/>';
  for (let i = 0; i < 22; i++) {
    const ly = 13 + i * 12.5;
    const lx = 10 + Math.sin(i * 1.65 + variant) * 15;
    const size = 10 + (i % 4) * 1.9;
    leaves += '<path d="M' + lx + ' ' + ly +
      'q' + (i % 2 ? 18 : -20) + ' -' + size + ' ' + (i % 2 ? 22 : -25) + ' ' + (size * .2) +
      'q' + (i % 2 ? -17 : 17) + ' ' + size + ' ' + (i % 2 ? -22 : 25) + ' ' + (-size * .2) +
      '" fill="' + leafColors[(i + variant) % leafColors.length] + '" opacity=".92"/>';
  }
  return leaves + '</g></g>';
}


function fairyLights(x, y, span, count = 15, dip = 20, shift = 0) {
  let wire = '<g><path d="M' + x + ' ' + y;
  for (let i = 1; i <= count; i++) {
    const px = x + span*i/count;
    const py = y + Math.sin(i*Math.PI/count)*dip + Math.sin(i*.8+shift)*3;
    const mid = x + span*(i-.5)/count;
    wire += 'Q' + mid.toFixed(1) + ' ' + (py+5).toFixed(1) + ' ' + px.toFixed(1) + ' ' + py.toFixed(1);
  }
  wire += '" fill="none" stroke="#44372b" stroke-width="2.3" opacity=".9"/>';
  for(let i=1;i<count;i++){
    const px=x+span*i/count;
    const py=y+Math.sin(i*Math.PI/count)*dip+Math.sin(i*.8+shift)*3;
    const delay=((i*7)%13)*.24;
    wire+='<g style="animation-delay:-'+delay.toFixed(2)+'s" class="twinkle">' +
      '<path d="M'+px.toFixed(1)+' '+py.toFixed(1)+'v9" stroke="#45352a" stroke-width="1.6"/>'+
      '<circle cx="'+px.toFixed(1)+'" cy="'+(py+13).toFixed(1)+'" r="16" fill="url(#lamplight)" opacity=".68"/>'+
      '<ellipse cx="'+px.toFixed(1)+'" cy="'+(py+12).toFixed(1)+'" rx="4.8" ry="6" fill="#f5b76d"/>'+
      '<ellipse cx="'+px.toFixed(1)+'" cy="'+(py+11).toFixed(1)+'" rx="2.1" ry="3.2" fill="#fff3d6" opacity=".96"/>'+
      '</g>';
  }
  return wire+'</g>';
}

function bookStack(x, y, scale = 1, rotation = -5, seed = 4) {
  const colors=["#4a382f","#917058","#3b3330","#826044","#d2b899","#554439","#a37a58"];
  let out='<g transform="translate('+x+' '+y+') rotate('+rotation+') scale('+scale+')"><g class="bookDrift">' +
    '<ellipse cx="112" cy="91" rx="132" ry="13" fill="#090807" opacity=".62" filter="url(#shadow)"/>';
  for(let i=0;i<5;i++){
    const width=168+(i*19+seed*7)%81;
    const offset=(5-i)*7+(i%2)*9;
    const y0=69-i*17;
    const color=colors[(i+seed)%colors.length];
    out+='<g transform="rotate('+(-2+i*1.3)+' '+(offset+width/2)+' '+(y0+9)+')">' +
      '<rect x="'+offset+'" y="'+(y0+4)+'" width="'+width+'" height="20" rx="2" fill="#090807" opacity=".52"/>' +
      '<rect x="'+offset+'" y="'+y0+'" width="'+width+'" height="17" fill="'+color+'" stroke="#c4a27d" stroke-opacity=".38"/>' +
      '<path d="M'+(offset+7)+' '+(y0+4)+'h'+(width-14)+'M'+(offset+8)+' '+(y0+13)+'h'+(width-16)+'" stroke="#e6d1ad" stroke-opacity=".44" stroke-width=".8"/>' +
      '<path d="M'+(offset+7)+' '+y0+'v17M'+(offset+width-7)+' '+y0+'v17" stroke="#1e1917" stroke-opacity=".7" stroke-width="1.4"/>' +
      '<path d="M'+(offset+width)+' '+y0+'l10 5v17l-10-5Z" fill="#cbb18d" stroke="#4c3c2f" stroke-width=".7"/>' +
      '<path d="M'+(offset+width+3)+' '+(y0+7)+'v11M'+(offset+width+5)+' '+(y0+8)+'v10M'+(offset+width+7)+' '+(y0+8)+'v10" stroke="#6f5946" stroke-width=".6" opacity=".65"/>' +
      '</g>';
  }
  out+='<path d="M183 2l9 51" stroke="#8c322a" stroke-width="4" opacity=".85"/>' +
    '<path d="M188 51l9 16-7-5-8 7 3-18" fill="#8c322a"/></g></g>';
  return out;
}

function floatingPage(x,y,w,h,rotation=-8){
  return '<g transform="rotate('+rotation+' '+(x+w/2)+' '+(y+h/2)+')"><g class="pageDrift">' +
    '<path d="M'+x+' '+(y+3)+'L'+(x+w)+' '+y+'L'+(x+w+5)+' '+(y+h-8)+'L'+(x+w-9)+' '+(y+h)+'L'+(x+6)+' '+(y+h-3)+'Z" fill="#0f0b09" opacity=".5" filter="url(#shadow)"/>' +
    '<path d="M'+x+' '+(y+3)+'L'+(x+w)+' '+y+'L'+(x+w+5)+' '+(y+h-8)+'L'+(x+w-9)+' '+(y+h)+'L'+(x+6)+' '+(y+h-3)+'Z" fill="#dfc5a2"/>' +
    Array.from({length:5},(_,i)=>'<path d="M'+(x+12)+' '+(y+15+i*9)+'h'+(w-29-i%2*16)+'" stroke="#694b33" stroke-width="1" opacity=".34"/>').join('')+
    '</g></g>';
}


function ivoryFloral(x,y){
  let result='<g transform="translate('+x+' '+y+') rotate(-17)"><path d="M0 30Q58 -8 131 7" stroke="#79623f" stroke-width="3" opacity=".76" fill="none"/>';
  for(let i=0;i<12;i++){
    const cx=i*11,cy=30-Math.sin(i/12*Math.PI)*22;
    result+='<ellipse cx="'+cx+'" cy="'+(cy+(i%2?8:-8))+'" rx="14" ry="4.6" transform="rotate('+(i*8-34)+' '+cx+' '+cy+')" fill="'+(i%3?"#4c5237":"#867c51")+'" opacity=".75"/>';
  }
  return result+'</g>';
}

function ivyCluster(x,y,scale=1,rotation=0,variant=1){
  return hangingVines(x,y,scale,rotation,variant) +
    hangingVines(x+21*scale,y-5*scale,scale*.77,rotation+12,variant+2) +
    hangingVines(x-11*scale,y+9*scale,scale*.58,rotation-17,variant+4);
}

function lampBloom(x,y,r=75,delay=0) {
  return '<g class="lampFlicker" style="animation-delay:-'+delay+'s">'+
    '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(r*1.45)+'" ry="'+r+'" fill="url(#lamplight)" opacity=".85"/>' +
    '<circle cx="'+x+'" cy="'+y+'" r="'+(r*.15)+'" fill="#fff0ca" opacity=".24" filter="url(#soft)"/>' +
    '</g>';
}

function vines() {
  let result='<g class="leaf"><path d="M20 0C-3 69 85 119 37 192S82 257 48 313" stroke="#62613b" stroke-width="3" fill="none"/>';
  for(let i=0;i<16;i++){
    const y=18+i*19, x=23+(i%3)*13;
    result+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(i%4===0?13:9)+'" ry="5.2" fill="'+(i%3===0?'#667247':'#343d2c')+'" opacity=".9" transform="rotate('+(i%2?'-39':'27')+' '+x+' '+y+')"/>';
  }
  return result+'</g>';
}

export function hero(theme) {
 const c=THEMES[theme];
 const body=
  '<path d="M27 21L856 14L865 354L839 361L37 357L21 337Z" fill="#090909" opacity=".75" filter="url(#shadow)"/>' +
  '<path d="M27 11L850 18L854 336L817 344L755 337L706 345L620 337L548 346L471 339L398 345L322 338L245 345L173 339L99 344L26 339Z" fill="url(#inkfall)"/>' +
  '<rect x="36" y="22" width="803" height="310" fill="url(#paperfibres)" opacity=".9"/>' +
  silhouetteLandscape(207,23,260,130,'pine') +
  '<path d="M203 21l263-7-2 133-262-2Z" fill="none" stroke="#221a16" stroke-width="10"/>' +
  tape(250,8,92,20,-7) +
  '<g transform="rotate(-7 596 85)"><g class="photo"><rect x="568" y="14" width="148" height="150" fill="#d6c0a1"/>' +
  silhouetteLandscape(579,25,125,113,'mountain') +
  '<rect x="576" y="20" width="131" height="125" fill="none" stroke="#f2dfc3" stroke-width="7" opacity=".5"/></g></g>' +
  tape(623,8,67,23,5) +
  '<circle cx="116" cy="39" r="64" fill="#cbad86" opacity=".21"/><circle class="fly" cx="110" cy="41" r="50" fill="#d4b897" opacity=".2"/>' +
  '<path d="M51 50C71 29 94 20 115 26S166 64 176 84" fill="none" stroke="#f0d6a9" opacity=".14" stroke-width="2"/>' +
  '<rect x="698" y="149" width="144" height="163" fill="url(#wood)"/>' +
  '<g opacity=".62"><path d="M713 151V318M725 151V312M740 151V310M760 151V315M772 151V313M796 151V314" stroke="#a9784b" stroke-width="3"/>' +
  '<path d="M704 308H845M704 289H845" stroke="#a47750" stroke-opacity=".55" stroke-width="4"/></g>' +
  '<ellipse cx="741" cy="271" rx="130" ry="49" fill="#090908" opacity=".76"/>' +
  '<g transform="translate(23 70) scale(.92 .58)">' + record(774,315,124,true) + '</g>' +
  '<path class="needle" d="M837 198L811 228L773 263" stroke="#a88b67" stroke-width="7" fill="none"/>' +
  lampBloom(804,142,107,1.1) +
  bookStack(560,223,.72,-8,3) +
  floatingPage(474,41,71,89,-13) +
  '<ellipse cx="800" cy="155" rx="91" ry="94" fill="url(#lamplight)" class="pulse"/>' +
  '<rect x="789" y="92" width="28" height="46" rx="8" fill="#a65b32" opacity=".85"/>' +
  '<path d="M788 96l8-12h14l8 12v41h-30Z" fill="#bd7539"/>' +
  '<path d="M791 97l9-7 10 2 6 8-5 25-15-2Z" fill="#f6bc72" class="pulse"/>' +
  fairyLights(51, 28, 756, 20, 33, 1) +
  fairyLights(384, 9, 440, 12, 24, 2.5) +
  vines() +
  ivyCluster(44, -14, .74, -9, 1) +
  ivyCluster(638, -18, .89, 9, 2) +
  ivyCluster(862, 14, .82, 179, 3) +
  hangingVines(478,-32,.77,-12,6) +
  '<g transform="rotate(-3 316 189)">' +
  '<text class="headline inkshift" x="70" y="218" font-size="106" textLength="562" lengthAdjust="spacingAndGlyphs" fill="#9c5c34" opacity=".5">AETHCTL</text>' +
  '<text class="headline" x="64" y="210" font-size="106" textLength="562" lengthAdjust="spacingAndGlyphs" fill="#f4dfc3">AETHCTL</text>' +
  '<path d="M66 221l460-23M101 228l414-17" stroke="#c7a783" stroke-width="1.3" opacity=".65"/></g>' +
  '<path d="M55 251L612 246L626 296L597 319L560 311L523 315L467 312L404 318L328 311L249 318L165 313L77 319L56 293Z" fill="#070604" opacity=".82" filter="url(#shadow)"/>' +
  '<path d="M57 248L615 248L612 307L589 315L545 311L508 315L440 311L376 318L306 313L230 315L154 310L82 316L58 295Z" fill="#e4cfac"/>' +
  '<path d="M61 256L609 255L609 303L586 311L540 307L506 311L443 309L376 314L302 309L226 310L154 306L83 312L62 293Z" fill="url(#paperfibres)" opacity=".75"/>' +
  '<path d="M71 255L600 254M77 304L579 307" stroke="#674731" opacity=".21" stroke-width="1.2"/>' +
  tape(43,252,59,20,-13) +
  '<text class="type" x="87" y="288" font-size="23" fill="#1c140e" font-weight="bold" textLength="498" lengthAdjust="spacingAndGlyphs">Ryoku core maintainer and serial ricer</text>' +
  '<path class="shine" d="M15 51L278 51" stroke="#e7b783" stroke-width="2"/>' +
  scratches(theme,17,220,365);
 return svg(theme,344,"AETHCTL. Ryoku core maintainer and serial ricer.",body);
}

let coverImageData = '';

export function setCoverImageData(base64) {
  coverImageData = base64;
}

function albumArt() {
 if (coverImageData) {
   return '<image x="72" y="41" width="226" height="220" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,' + coverImageData + '"/>';
 }

 let sea='';
 for(let i=0;i<6;i++)sea+='<path d="M95 '+(140+i*12)+'q20-8 40 0t40 0t40 0t40 0" fill="none" stroke="#e8d8bd" stroke-width="'+(i===0?3:2)+'"/>';
 return '<rect x="67" y="48" width="229" height="204" fill="#171412"/>' +
   '<rect x="75" y="57" width="211" height="185" fill="#1b1915"/>' +
   '<circle cx="179" cy="135" r="82" fill="#e1d0ac"/>' +
   '<path d="M97 151Q172 130 257 153v56H97Z" fill="#1d1b18"/>' +
   sea +
   '<path d="M130 198v-74" stroke="#1b1917" stroke-width="5"/>' +
   '<path d="M131 129q-35-30-49-11M131 127q-23-54-46-40M132 125q12-49 41-53M132 124q39-16 51 1M131 130q-14-17-41-9" stroke="#1b1917" stroke-width="8" fill="none" stroke-linecap="round"/>' +
   '<path d="M224 79l7-4m-3 2 4 5" stroke="#272420" stroke-width="1.8" fill="none"/>' +
   '<rect x="75" y="57" width="211" height="185" fill="none" stroke="#c5b398" stroke-opacity=".16" stroke-width="2"/>';
}

export function listening(theme, data) {
 const c = THEMES[theme];
 const current = data && ["playing","paused"].includes(data.status) && data.title && data.artist;
 const title = cut(current ? data.title : "The Beach", 29);
 const artist = cut(current ? data.artist : "The Neighbourhood", 37);
 const album = cut(current ? data.album : "Wiped Out!", 43);
 const titleSize = title.length > 21 ? 40 : title.length > 15 ? 49 : 59;
 const body =
  '<path d="M25 12L859 17L858 276L813 282L741 276L661 285L574 278L498 283L409 279L321 286L232 279L154 284L32 278Z" fill="#100c0a"/>' +
  '<path d="M33 17L849 19L849 267L27 268Z" fill="url(#wood)"/>' +
  bookStack(579,270,.76,5,2) +
  floatingPage(17,164,87,129,-11) +
  '<path d="M309 20L801 28L824 61L811 241L786 274L363 272L343 242L338 83Z" fill="#120d0a" opacity=".65" filter="url(#shadow)"/>' +
  paper(340,22,490,249,'url(#paper)') +
  '<path d="M352 34L825 36" stroke="#f8e9cc" stroke-opacity=".4"/>' +
  '<rect x="351" y="34" width="456" height="220" fill="url(#paperfibres)" opacity=".7"/>' +
  '<circle cx="747" cy="210" r="73" fill="url(#stain)" opacity=".9"/>' +
  '<path d="M837 63v170M833 64v170" stroke="#3f3026" stroke-opacity=".4"/>' +
  '<g transform="rotate(5 667 66)"><g class="photo"><rect x="662" y="24" width="121" height="118" fill="#ede0c9"/>' +
  '<rect x="674" y="34" width="98" height="82" fill="#a18b73"/>' +
  '<path d="M675 108L703 68L726 87L745 55L773 106Z" fill="#403c34" opacity=".84"/></g></g>' +
  tape(706,15,72,20,13) +
  fairyLights(335, 11, 497, 12, 16, 1.4) +
  ivyCluster(38,-20,.53,-13,1) +
  ivyCluster(858,-6,.56,169,3) +
  lampBloom(793,85,65,1.8) +
  '<path d="M54 37L298 27L309 254L64 267L50 243Z" fill="#080707" opacity=".6" filter="url(#shadow)"/>' +
  '<g transform="rotate(-5 180 145)">' +
  '<rect x="65" y="38" width="236" height="226" fill="#27201b" stroke="#b29a7e" stroke-width="2"/>' +
  albumArt() +
  '<path d="M76 245L287 238" stroke="#d7c5ab" stroke-opacity=".32"/></g>' +
  '<rect x="263" y="18" width="35" height="17" rx="3" fill="#b8a38c" stroke="#332e2a" stroke-width="2"/>' +
  '<path d="M269 18V10q0-11 8-11h9q9 0 9 12v9" stroke="#a49b90" fill="none" stroke-width="3"/>' +
  '<path d="M378 83l11-5M404 71l14-4" stroke="#5c422d" stroke-opacity=".35"/>' +
  '<text x="389" y="87" class="serif" font-size="20" font-style="italic" fill="#5d3c29">listening to</text>' +
  '<text x="389" y="144" class="headline reveal" font-size="' + titleSize + '" fill="#271b16">' + escape(title) + '</text>' +
  '<path d="M390 158H760" stroke="#5e4532" stroke-width="1.5" stroke-opacity=".64"/>' +
  '<text x="391" y="196" class="serif" font-size="25" fill="#392b20">' + escape(artist) + '</text>' +
  (album ? '<text x="392" y="234" class="serif" font-size="20" font-style="italic" fill="#674830">' + escape(album) + '</text>' : '') +
  '<path d="M375 252L782 248" stroke="#775f49" stroke-opacity=".25"/>' +
  ivoryFloral(694,264) +
  scratches(theme,83,205,336);
 return svg(theme,294, 'listening to '+title+" by "+artist+(album?" ("+album+")":""),body);
}

function projectScene(theme,index) {
 const c = THEMES[theme];
 if(index===0) {
  return '<path d="M615 73L691 15L737 48L771 9L852 67V89H608Z" fill="#594f49"/>' +
    '<path d="M615 75L692 26L732 51L774 17L850 69" fill="none" stroke="#d2ba9e" stroke-width="8" opacity=".85"/>' +
    '<path d="M609 89L690 36L730 68L765 28L854 87" fill="#2d2b2a" opacity=".83"/>' +
    '<path d="M619 61L679 26L712 49" stroke="#a79380" stroke-width="2" fill="none"/>';
 }
 if(index===1) {
  return '<path d="M585 73C676 13 732 16 853 56M588 83C693 35 777 21 858 49" stroke="#b98e65" stroke-width="13" opacity=".27" fill="none"/>' +
   '<path d="M678 20L715 81 743 12 782 84 819 7" stroke="#d9b690" stroke-opacity=".29" stroke-width="3" fill="none"/>' +
   '<g opacity=".38"><rect x="726" y="9" width="107" height="79" fill="#241a17" stroke="#e1c2a5"/>' +
   '<path d="M729 27H829M734 42H822M740 57H826M734 71H826" stroke="#d4b190" stroke-width="2"/></g>';
 }
 if(index===2) {
  let out='<path d="M661 100V15L716 3V101M731 102V20L837 6V100" fill="#645248" stroke="#d9c9b0" stroke-opacity=".7" stroke-width="2"/>';
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)out+='<rect x="'+(673+j*11)+'" y="'+(24+i*17)+'" width="7" height="10" fill="#292828" opacity=".6"/>';
  for(let i=0;i<5;i++)for(let j=0;j<7;j++)out+='<rect x="'+(740+j*13)+'" y="'+(26+i*13)+'" width="7" height="7" fill="#201c1b" opacity=".56"/>';
  return out;
 }
 if(index===3) {
  let out='<path d="M752 104Q722 66 802 10" stroke="#1f251d" opacity=".77" stroke-width="4" fill="none"/>';
  for(let i=0;i<10;i++){const x=716+i*11,y=84-i*6;out+='<ellipse cx="'+x+'" cy="'+y+'" rx="20" ry="7" transform="rotate('+(-35+i*9)+' '+x+' '+y+')" fill="'+(i%2===0?"#27291e":"#4c4836")+'" opacity=".7"/>';}
  return out;
 }
 return '<g opacity=".52"><path d="M639 64Q654 22 704 49Q721 4 766 31Q818 7 842 65Z" fill="#dbc3a5"/>' +
  '<path d="M645 73Q688 43 716 68T791 54T852 72" stroke="#e5d0b4" stroke-width="11" opacity=".7" fill="none"/></g>' +
  '<path d="M811 0v104M822 0v104" stroke="#352721" stroke-width="5" opacity=".7"/>' +
  Array.from({length:6},(_,i)=>'<rect x="814" y="'+(6+i*16)+'" width="5" height="8" fill="#d8bc9b" opacity=".85"/>').join('');
}


let ryokuLogoData = "";

export function setRyokuLogoData(base64) {
  ryokuLogoData = String(base64 || "");
}

function projectMark(index) {
  if (index < 4 && !ryokuLogoData) {
    throw new Error("Ryoku logo must be loaded before rendering project artwork");
  }
  const back = '<g transform="rotate(' + [-5,3,-3,5,-4][index] + ' 102 86)">' +
    '<path d="M25 24L170 20L180 143L35 151L27 132Z" fill="#090706" opacity=".66" filter="url(#shadow)"/>' +
    '<path d="M24 20L164 24L171 143L34 146L25 124Z" fill="#aa8668"/>' +
    '<path d="M35 28L160 31L161 133L43 137Z" fill="#211d1c" stroke="#e1c5a6" stroke-opacity=".48" stroke-width="2"/>';
  const icon = index < 4
    ? '<image x="48" y="42" width="106" height="91" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,' + ryokuLogoData + '"/>'
    : '<path d="M65 57q10-27 38-23 35 4 23 32-5 11-22 21l-2 13" fill="none" stroke="#eee0c6" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="101" cy="115" r="5.5" fill="#d0aa88"/>';
  return back + icon + '</g>' + tape(38,14,77,22,-10);
}

function projectAtmosphere(theme, index) {
  const c = THEMES[theme];
  const book = (x,y,size,rot,seed) => bookStack(x,y,size,rot,seed);
  const plant = (x,y,size,rot,seed) => ivyCluster(x,y,size,rot,seed);
  const lantern = (x,y,r,delay) => lampBloom(x,y,r,delay);
  const scraps =
    '<path d="M545 11L828 8L842 142L805 148L767 141L730 148L681 143L640 150L589 144L561 149Z" fill="#160f0d" opacity=".47" filter="url(#shadow)"/>' +
    '<path d="M569 10L839 15L834 146L808 150L776 144L738 152L694 145L658 151L618 144L568 148Z" fill="#ceb38e" opacity=".28"/>' +
    '<path d="M569 10L839 15L834 146L808 150L776 144L738 152L694 145L658 151L618 144L568 148Z" fill="url(#paperfibres)" opacity=".72"/>';
  const scenes = [
    () => silhouetteLandscape(600,29,245,121,"mountain") +
      '<path d="M591 22L851 27L847 147L602 145Z" stroke="#ead8be" stroke-opacity=".57" stroke-width="7" fill="none"/>' +
      floatingPage(564,14,92,95,-11) +
      book(655,85,.53,-7,2) +
      plant(860,-28,.54,176,2) +
      fairyLights(554,4,305,10,17,2) +
      lantern(785,84,76,1),
    () => floatingPage(579,14,109,125,-8) +
      floatingPage(692,11,93,103,7) +
      book(614,86,.65,-7,4) +
      plant(856,-27,.56,173,6) +
      fairyLights(549,4,306,11,19,4) +
      lantern(759,87,88,3),
    () => floatingPage(571,15,94,131,-9) +
      floatingPage(665,21,92,98,5) +
      book(647,83,.57,-12,5) +
      plant(850,-30,.47,178,2) +
      fairyLights(588,4,264,8,14,1) +
      lantern(774,82,61,2),
    () => floatingPage(572,17,119,114,7) +
      '<path d="M677 65L847 23L860 137L705 146Z" fill="#a78866" opacity=".34"/>' +
      book(632,89,.60,-5,6) +
      plant(858,-31,.65,171,4) +
      fairyLights(549,6,301,10,14,6) +
      lantern(774,83,82,1),
    () => floatingPage(581,17,106,119,-12) +
      '<path d="M695 28L836 17L833 149L705 150Z" fill="#47382e" opacity=".68"/>' +
      '<circle cx="784" cy="74" r="38" fill="#ddc9ab" opacity=".20"/>' +
      book(645,91,.56,-10,7) +
      plant(863,-26,.47,175,6) +
      fairyLights(568,3,279,9,15,3) +
      lantern(779,81,72,4)
  ];
  const textures =
    '<path d="M544 13L848 9L853 47L827 52L810 46L766 57L712 48L654 58L583 46L547 51Z" fill="#130d0a" opacity=".42" filter="url(#shadow)"/>' +
    '<path d="M566 10L845 12L845 50L810 51L767 58L713 50L655 60L590 49L565 54Z" fill="#ead0a7" opacity=".10"/>' +
    floatingPage(711 + (index % 3)*17,14 + (index % 2)*5,76 + (index % 2)*12,87 + (index % 3)*7,[-9,8,-5,10,-7][index]) +
    bookStack(583 + (index%3)*18,103 + (index%2)*7,.32 + (index%2)*.03,[-7,-4,6,-8,4][index],index+2) +
    ivyCluster(568 + index*5,-28,.29 + (index%2)*.04,-10,index+5) +
    ivyCluster(839,-26,.30 + (index%3)*.035,175,index+6) +
    fairyLights(488,3,335,10,16,index*1.4) +
    lampBloom(712,83,52,index+.3) +
    '<path d="M578 156L627 151L669 158L732 154L791 162L842 155" stroke="#b58f6d" stroke-width="2.5" stroke-opacity=".19" fill="none"/>';

  return scraps + scenes[index]() + textures +
    '<path d="M572 14L823 11" stroke="#f7ddaf" stroke-opacity=".17" stroke-width="1"/>' +
    '<path d="M625 145L843 149" stroke="#1b1210" stroke-opacity=".35" stroke-width="2"/>';
}


export function project(theme, index) {
  const c = THEMES[theme];
  const p = PROJECTS[index];
  if (!p) throw new Error("Unknown project index " + index);

  const tones = ["#31241e", "#281e1b", "#302826", "#3b281f", "#241e1c"];
  const themeBack = tones[index];

  const body =
    '<path d="M7 2L872 0L874 169L812 173L727 168L635 174L555 169L465 173L385 168L299 174L197 169L101 174L8 169Z" fill="#090706" opacity=".7" filter="url(#shadow)"/>' +
    '<path d="M4 0L876 1L875 167L828 171L747 168L661 173L574 168L493 173L413 168L322 172L239 167L145 173L58 169L5 172Z" fill="' + themeBack + '"/>' +
    '<path d="M4 0L876 1L875 167L828 171L747 168L661 173L574 168L493 173L413 168L322 172L239 167L145 173L58 169L5 172Z" fill="url(#paperfibres)" opacity=".7"/>' +
    '<path d="M6 2H872" stroke="#c8ac8d" stroke-opacity=".21" stroke-width="1"/>' +
    '<path d="M178 40L624 30L643 136L603 143L519 137L442 142L370 137L292 145L195 140L175 126Z" fill="#120b09" opacity=".83" filter="url(#shadow)"/>' +
    '<path d="M177 39L625 30L635 132L593 138L511 132L434 138L360 133L280 141L192 136L180 126Z" fill="#281b16" opacity=".90"/>' +
    '<path d="M188 51L606 46" stroke="#d9af82" stroke-opacity=".24" stroke-width="1.2"/>' +
    '<path d="M191 129L596 129" stroke="#ae8060" stroke-opacity=".2" stroke-width="1.2"/>' +
    projectAtmosphere(theme, index) +
    projectMark(index) +
    '<g class="reveal"><text x="199" y="108" class="serif" font-weight="700" font-size="43" fill="#f0dcc0">' + escape(p.name) + '</text></g>' +
    '<path d="M200 120L' + (index === 0 ? 534 : 477) + ' 119" stroke="#d6b78f" opacity=".43" stroke-width="1.5"/>' +
    scratches(theme, 130 + index*49, 185, 174);

  return svg(theme, 174, p.name + " GitHub repository", body);
}


export function starsAndForks(theme, data) {
  const c = THEMES[theme];
  const number = (value) => Number.isSafeInteger(value) && value >= 0
    ? value.toLocaleString("en-GB")
    : "···";
  const starTotal = number(data?.stars);
  const forkTotal = number(data?.forks);

  const body =
    '<path d="M7 4L875 4L876 250L831 255L744 250L656 255L558 249L469 255L374 250L285 256L195 250L104 255L7 249Z" fill="#100c0a"/>' +
    '<path d="M20 10L866 9L860 239L818 246L728 241L643 247L550 242L470 247L389 242L297 248L205 243L112 248L21 243Z" fill="url(#inkfall)"/>' +
    '<path d="M20 10L866 9L860 239L818 246L728 241L643 247L550 242L470 247L389 242L297 248L205 243L112 248L21 243Z" fill="url(#paperfibres)" opacity=".85"/>' +
    lampBloom(757,78,126,1.8) +
    lampBloom(142,89,76,.8) +
    floatingPage(723,15,104,131,9) +
    floatingPage(601,17,79,93,-8) +
    bookStack(621,191,.43,-8,5) +
    bookStack(82,185,.29,8,3) +
    ivyCluster(851,-33,.62,174,3) +
    ivyCluster(31,-29,.55,-17,2) +
    hangingVines(399,-23,.40,-8,7) +
    fairyLights(34,9,784,19,19,2.6) +
    fairyLights(120,-3,621,12,14,1.4) +
    '<path d="M48 15L825 14L839 42L827 104L791 112L716 102L643 111L555 104L457 111L355 105L252 109L151 103L70 111L52 93Z" fill="#140e0c" opacity=".36"/>' +
    '<path d="M54 12L810 15L824 36L815 94L789 103L725 98L641 107L549 100L464 106L362 101L264 103L168 99L62 105L48 87Z" fill="#080605" opacity=".75" filter="url(#shadow)"/>' +
    '<path d="M54 12L810 14L821 35L815 91L789 99L727 95L641 103L550 97L464 101L363 97L265 100L169 96L62 102L50 86Z" fill="url(#paper)"/>' +
    '<path d="M65 19L791 17M68 94L740 95" stroke="#73553d" stroke-opacity=".22" stroke-width="1.1"/>' +
    '<text x="76" y="58" class="serif" font-size="25" font-weight="700" fill="#281b15">Total stars and forks from projects</text>' +
    '<text x="77" y="85" class="serif" font-size="25" font-weight="700" fill="#281b15">I have made and maintain</text>' +
    tape(47,10,73,22,-8) +
    tape(763,12,56,16,11) +
    '<path d="M49 118L421 119L428 226L405 234L354 228L287 234L217 228L146 235L54 229Z" fill="#b9906d" opacity=".17"/>' +
    '<path d="M436 119L802 114L817 227L790 235L728 228L668 235L588 229L525 235L441 229Z" fill="#d3b28b" opacity=".13"/>' +
    '<g transform="rotate(-2 254 182)">' +
    '<rect x="62" y="120" width="340" height="115" fill="#e2c5a1" opacity=".19" filter="url(#shadow)"/>' +
    '<path d="M54 113L405 116L402 226L58 228L55 211Z" fill="#241916" stroke="#bd9d7e" stroke-width="1.2"/>' +
    '<path d="M66 123L388 125M67 214L391 215" stroke="#a87d5c" stroke-opacity=".4"/>' +
    '<path class="pulse" d="M112 141l10 27 28 1-22 18 8 27-24-16-24 16 8-27-22-18 28-1Z" fill="#deb887" stroke="#f9e2bb" stroke-width="2"/>' +
    '<text x="168" y="188" class="headline reveal" font-size="59" fill="#f3ddc0">' + escape(starTotal) + '</text>' +
    '<text x="170" y="213" class="type" font-size="16" fill="#c4a17d">stars</text>' +
    '</g>' +
    tape(373,105,66,15,7) +
    '<g transform="rotate(2 638 178)">' +
    '<rect x="444" y="120" width="342" height="115" fill="#e2c5a1" opacity=".19" filter="url(#shadow)"/>' +
    '<path d="M444 113L788 115L783 227L445 227L441 208Z" fill="#2e211a" stroke="#bd9d7e" stroke-width="1.2"/>' +
    '<path d="M455 124L773 125M455 214L776 216" stroke="#a87d5c" stroke-opacity=".4"/>' +
    '<path d="M493 157v39m0-39q0-12 15-12h18m-33 51q0 13 19 13h15" stroke="#e7c39a" stroke-width="5.2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="493" cy="152" r="6" fill="#e7c39a"/><circle cx="527" cy="145" r="6" fill="#e7c39a"/><circle cx="527" cy="209" r="6" fill="#e7c39a"/>' +
    '<text x="556" y="189" class="headline reveal" font-size="59" fill="#f3ddc0">' + escape(forkTotal) + '</text>' +
    '<text x="559" y="213" class="type" font-size="16" fill="#c4a17d">forks</text>' +
    '</g>' +
    scratches(theme,296,295,244);
  return svg(theme,244,
    "Total stars and forks from projects I have made and maintain. " +
    starTotal + " stars, " + forkTotal + " forks.",
    body);
}


export function footerBanner(theme, kind) {
  if (kind !== "ryoku" && kind !== "discord") {
    throw new Error("Unknown footer banner: " + kind);
  }

  const c = THEMES[theme];
  const isDiscord = kind === "discord";
  const heading = isDiscord ? "DISCORD" : "RYOKU";
  const label = isDiscord ? "Ryoku on NixOS server" : "The Ryoku project";
  const leftMark = isDiscord
    ? '<g transform="rotate(-6 107 113)">' +
        '<path d="M24 30L190 22L193 184L34 189L19 164Z" fill="#dcc4a1" stroke="#b29578" stroke-width="2"/>' +
        '<path d="M47 76Q107 54 164 77L177 145Q150 170 110 164Q67 174 44 146Z" fill="#29201b"/>' +
        '<path d="M59 76L45 59M146 74L159 58" stroke="#29201b" stroke-width="9"/>' +
        '<ellipse cx="84" cy="115" rx="9" ry="13" fill="#e9d2ac"/>' +
        '<ellipse cx="128" cy="115" rx="9" ry="13" fill="#e9d2ac"/>' +
        '<path d="M76 143Q108 158 139 141" fill="none" stroke="#e9d2ac" stroke-width="5"/>' +
      '</g>' + tape(75,16,88,21,7)
    : projectMark(1);

  const backdrop =
    '<path d="M10 10L861 5L875 209L824 218L737 214L651 222L562 214L474 223L386 213L299 222L198 212L115 222L8 215Z" fill="#080706" opacity=".84" filter="url(#shadow)"/>' +
    '<path d="M7 5L867 4L872 199L844 215L774 208L707 217L610 210L518 216L420 207L322 215L225 209L139 215L10 210Z" fill="url(#inkfall)"/>' +
    '<path d="M7 5L867 4L872 199L844 215L774 208L707 217L610 210L518 216L420 207L322 215L225 209L139 215L10 210Z" fill="url(#paperfibres)" opacity=".9"/>' +
    '<path d="M193 17L852 16L856 190L787 201L719 194L646 201L573 195L497 200L419 195L344 201L267 194L199 198Z" fill="#17100e" opacity=".6"/>' +
    '<path d="M222 22L838 20L831 182L797 189L727 184L646 191L578 183L505 188L430 181L352 188L271 179L220 188Z" fill="#281c16"/>' +
    '<path d="M231 29L812 27" fill="none" stroke="#c19b77" stroke-opacity=".22" stroke-width="2"/>' +
    '<path d="M320 15L440 4L495 37L402 43Z" fill="#8f5132" opacity=".33"/>' +
    '<path d="M616 170L846 155L864 214L652 220Z" fill="#aa7950" opacity=".25"/>' +
    '<circle cx="802" cy="79" r="80" fill="url(#stain)" opacity=".6"/>';

  const atmosphere =
    lampBloom(58,75,80,2.1) +
    lampBloom(801,81,64,.8) +
    bookStack(697,157,.42,-6,3) +
    floatingPage(687,25,74,116,9) +
    ivyCluster(37,-30,.56,-12,1) +
    ivyCluster(854,-19,.49,172,3) +
    hangingVines(552,-37,.42,-9,6) +
    fairyLights(25,11,826,15,18,1.9) +
    tape(390,6,118,18,7) +
    tape(752,172,76,21,-8);

  const titleText =
    '<g class="reveal">' +
      '<text x="236" y="139" class="' + (isDiscord ? 'serif' : 'headline') +
      '" font-weight="700" font-size="' + (isDiscord ? '107' : '120') +
      '" fill="#dfc3a0" textLength="546" lengthAdjust="spacingAndGlyphs">' +
      heading + '</text>' +
    '</g>' +
    (isDiscord
      ? '<path d="M235 151L792 148" stroke="#ba8157" stroke-width="2.7" opacity=".84"/>' +
        '<path d="M250 165L754 164L773 200L728 204L657 198L578 204L501 201L413 204L313 200L252 202Z" fill="#d8b58e" stroke="#815f47" stroke-width="1.2"/>' +
        '<text x="272" y="191" class="serif" font-size="30" font-style="italic" fill="#241912" textLength="460" lengthAdjust="spacingAndGlyphs">Ryoku on NixOS server</text>'
      : '<path d="M239 157L773 153" stroke="#c28859" opacity=".7" stroke-width="3"/>');

  return svg(theme,230,isDiscord ? "Join the Ryoku on NixOS Discord server" : "Visit Ryoku", 
    backdrop + atmosphere + leftMark + titleText +
    scratches(theme,kind === "ryoku" ? 391 : 721,180,230));
}
