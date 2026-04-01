import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const CHAINS = [
  { id: "gold-belcher",   name: "Gold Belcher",   sub: "Fine",   price: 0, color: "#C4943A", w: 1.5 },
  { id: "silver-belcher", name: "Silver Belcher", sub: "Fine",   price: 0, color: "#ACACBE", w: 1.5 },
  { id: "gold-curb",      name: "Gold Curb",      sub: "Chunky", price: 8, color: "#C4943A", w: 4.5 },
  { id: "silver-curb",    name: "Silver Curb",    sub: "Chunky", price: 8, color: "#ACACBE", w: 4.5 },
];

const BEAD_METALS = [
  { id: "gold",   name: "Gold Plated",     sub: "Warm tones", color: "#C4943A", spacer: "#E0B86A" },
  { id: "silver", name: "Sterling Silver", sub: "Cool tones", color: "#ACACBE", spacer: "#D0D0DC" },
];

const BEAD_LENGTHS = [
  { id: "16", label: '16"', note: "Choker",  price: 0  },
  { id: "18", label: '18"', note: "Classic", price: 5  },
  { id: "20", label: '20"', note: "Long",    price: 10 },
];

const STONES = [
  { id: "labradorite",  name: "Labradorite",    meaning: "Adventure",   color: "#7A92B0" },
  { id: "amethyst",     name: "Amethyst",        meaning: "Calming",     color: "#8B5DA0" },
  { id: "rose-quartz",  name: "Rose Quartz",     meaning: "Love",        color: "#E8A4B8" },
  { id: "aquamarine",   name: "Aquamarine",      meaning: "Serenity",    color: "#68BDD6" },
  { id: "moonstone",    name: "Moonstone",       meaning: "Intuition",   color: "#CDD0E0" },
  { id: "citrine",      name: "Citrine",          meaning: "Success",     color: "#E8B830" },
  { id: "garnet",       name: "Garnet",           meaning: "Protection",  color: "#8B1A28" },
  { id: "moss-agate",   name: "Moss Agate",      meaning: "New Start",   color: "#5A7848" },
  { id: "lapis",        name: "Lapis Lazuli",    meaning: "Strength",    color: "#1E3874" },
  { id: "tiger-eye",    name: "Tiger Eye",       meaning: "Courage",     color: "#B05820" },
  { id: "malachite",    name: "Malachite",       meaning: "Joy",         color: "#2A6B4A" },
  { id: "tourmaline",   name: "Pink Tourmaline", meaning: "Love & Calm", color: "#D85090" },
];

const BIRTHSTONES = [
  { id: "jan", name: "January",   stone: "Garnet",      color: "#8B1A28" },
  { id: "feb", name: "February",  stone: "Amethyst",    color: "#8B5DA0" },
  { id: "mar", name: "March",     stone: "Aquamarine",  color: "#68BDD6" },
  { id: "apr", name: "April",     stone: "Quartz",      color: "#CDD8EC" },
  { id: "may", name: "May",       stone: "Emerald",     color: "#2A6B4A" },
  { id: "jun", name: "June",      stone: "Moonstone",   color: "#CDD0E0" },
  { id: "jul", name: "July",      stone: "Ruby",        color: "#C41E3A" },
  { id: "aug", name: "August",    stone: "Peridot",     color: "#7EC850" },
  { id: "sep", name: "September", stone: "Sapphire",    color: "#1C3A8A" },
  { id: "oct", name: "October",   stone: "Pink Opal",   color: "#E8C4CC" },
  { id: "nov", name: "November",  stone: "Citrine",     color: "#E8B830" },
  { id: "dec", name: "December",  stone: "Labradorite", color: "#7A92B0" },
];

const EXTRAS = [
  { id: "none",    name: "No extra",     sub: "Just birthstones", price: 0, icon: "○" },
  { id: "initial", name: "Initial Disc", sub: "Add your letter",  price: 8, icon: "A" },
  { id: "zodiac",  name: "Zodiac Disc",  sub: "Your star sign",   price: 8, icon: "♉" },
];

const CHARMS = [
  { id: "star",      name: "Star",      price: 12, path: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" },
  { id: "moon",      name: "Crescent",  price: 12, path: "M20 12a8 8 0 1 1-8-8 6 6 0 0 0 8 8z" },
  { id: "heart",     name: "Heart",     price: 12, path: "M12 21s-8-5.4-8-11a5 5 0 0 1 10 0 5 5 0 0 1 6 0c0 5.6-8 11-8 11z" },
  { id: "infinity",  name: "Infinity",  price: 14, path: "M12 12c-1-2-3-3-5-3a4 4 0 0 0 0 8c2 0 4-1 5-3s3-3 5-3a4 4 0 0 1 0 8c-2 0-4-1-5-3" },
  { id: "feather",   name: "Feather",   price: 14, path: "M12 3s6 4 6 10c0 4-3 6-6 9 0 0-.5-7-4-10 0 0 3-2 4-9z" },
  { id: "leaf",      name: "Leaf",      price: 12, path: "M12 3s8 4 8 12c0 0-5-2-8 7-3-9-8-7-8-7 0-8 8-12 8-12z" },
  { id: "sun",       name: "Sun",       price: 12, path: "M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7zM12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M18.4 4.2l-1.4 1.4M5.6 18.4l-1.4 1.4" },
  { id: "butterfly", name: "Butterfly", price: 16, path: "M12 12c-1-1-5-6-7-4s1 7 7 4zm0 0c1-1 5-6 7-4s-1 7-7 4z" },
];

const PRODUCTS = [
  { id: "gem-slice",  label: "Gem Slice",      sub: "3 gemstones",      base: 58, steps: ["Chain", "Stones"] },
  { id: "birthstone", label: "Birthstone",     sub: "2–4 birthstones",  base: 62, steps: ["Chain", "Months", "Extras"] },
  { id: "charm",      label: "Multi Charm",    sub: "Gems & charms",    base: 65, steps: ["Chain", "Gems",   "Charms"] },
  { id: "beaded",     label: "Beaded",         sub: "Full bead strand", base: 48, steps: ["Metal", "Stone",  "Length"] },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────

const CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--gold:#C4943A;--gold-l:#F7F0E4;--cream:#FAF7F2;--ink:#2C2A28;--mid:#8A7E72;--rule:#E8E3DA;--wh:#fff}

.cfg{font-family:'Jost',sans-serif;background:var(--cream);min-height:100vh;color:var(--ink)}

.cfg-header{text-align:center;padding:32px 20px 0}
.cfg-header h1{font-family:'Cormorant Garamond',serif;font-weight:400;font-size:2.4rem;letter-spacing:.04em;color:var(--ink);line-height:1.1}
.cfg-header p{font-size:.75rem;font-weight:300;letter-spacing:.12em;text-transform:uppercase;color:var(--mid);margin-top:8px}

.cfg-tabs{display:flex;justify-content:center;padding:24px 20px 0;max-width:720px;margin:0 auto}
.cfg-tab{flex:1;padding:10px 5px;background:none;border:1px solid var(--rule);border-right:none;cursor:pointer;transition:all .16s;font-family:'Jost',sans-serif;min-width:0;text-align:center}
.cfg-tab:last-child{border-right:1px solid var(--rule)}
.cfg-tab-label{display:block;font-size:.63rem;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--mid);transition:color .16s}
.cfg-tab-sub{display:block;font-size:.53rem;font-weight:300;letter-spacing:.03em;color:#B0A898;margin-top:2px}
.cfg-tab.active{background:var(--wh);border-color:var(--gold);z-index:1;position:relative}
.cfg-tab.active .cfg-tab-label{color:var(--gold)}
.cfg-tab.active .cfg-tab-sub{color:var(--mid)}
.cfg-tab:hover:not(.active){background:#FFFCF8}

.cfg-body{display:grid;grid-template-columns:1fr 1fr;max-width:900px;margin:20px auto 0;border:1px solid var(--rule);background:var(--wh);min-height:510px}
@media(max-width:660px){.cfg-body{grid-template-columns:1fr}.cfg-preview{display:none!important}}
.cfg-preview{display:flex;align-items:center;justify-content:center;padding:36px;border-right:1px solid var(--rule);background:var(--cream)}
.cfg-panel{padding:26px 30px;display:flex;flex-direction:column}

.steps{display:flex;align-items:center;gap:6px;margin-bottom:22px}
.step-dot{width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.6rem;font-weight:600;border:1.5px solid var(--rule);color:var(--mid);cursor:pointer;transition:all .16s;flex-shrink:0}
.step-dot.active{border-color:var(--gold);background:var(--gold);color:#fff}
.step-dot.done{border-color:var(--rule);background:var(--rule);color:var(--mid)}
.step-line{flex:1;height:1px;background:var(--rule);min-width:5px}
.step-name{font-size:.58rem;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:var(--mid);white-space:nowrap}

.sec-title{font-family:'Cormorant Garamond',serif;font-size:1.35rem;font-weight:400;color:var(--ink);margin-bottom:2px}
.sec-sub{font-size:.66rem;font-weight:300;letter-spacing:.08em;text-transform:uppercase;color:#A09690;margin-bottom:14px}
.tally{font-size:.66rem;font-weight:300;letter-spacing:.06em;text-transform:uppercase;color:#A09690;margin-bottom:11px}
.tally span{color:var(--gold);font-weight:500}

.chain-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:18px}
.chain-card{border:1.5px solid var(--rule);padding:11px 13px;cursor:pointer;transition:all .14s;background:var(--wh)}
.chain-card:hover,.chain-card.sel{border-color:var(--gold);background:#FFFCF8}
.chain-card-row{display:flex;align-items:center;gap:7px;margin-bottom:5px}
.chain-radio{width:11px;height:11px;border-radius:50%;border:1.5px solid var(--rule);margin-left:auto;flex-shrink:0;display:flex;align-items:center;justify-content:center}
.chain-card.sel .chain-radio{border-color:var(--gold);background:var(--gold)}
.chain-card.sel .chain-radio::after{content:'';width:3.5px;height:3.5px;border-radius:50%;background:#fff}
.chain-name{font-family:'Cormorant Garamond',serif;font-size:.92rem;font-weight:500}
.chain-meta{font-size:.6rem;font-weight:300;letter-spacing:.05em;text-transform:uppercase;color:#A09690}
.chain-price{font-size:.64rem;font-weight:400;color:var(--gold);margin-top:3px}

.tile-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:14px;max-height:272px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--rule) transparent}
.tile{display:flex;flex-direction:column;align-items:center;padding:8px 3px 6px;border:1.5px solid var(--rule);cursor:pointer;transition:all .13s;background:var(--wh);position:relative}
.tile:hover:not(.off){border-color:var(--gold);background:#FFFCF8}
.tile.sel{border-color:var(--gold);background:#FFFCF8}
.tile.off{opacity:.33;cursor:default}
.tile-check{position:absolute;top:3px;right:3px;width:12px;height:12px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:6.5px;color:#fff;font-weight:700}
.gem-drop{width:20px;height:27px;border-radius:50% 50% 50% 50% / 40% 40% 60% 60%;margin-bottom:5px;position:relative;flex-shrink:0}
.gem-drop::after{content:'';position:absolute;top:4px;left:3px;width:5px;height:9px;border-radius:50%;background:rgba(255,255,255,.26)}
.tile-name{font-family:'Cormorant Garamond',serif;font-size:.65rem;text-align:center;line-height:1.2;color:var(--ink)}
.tile-sub{font-size:.52rem;font-weight:300;letter-spacing:.04em;text-transform:uppercase;color:#A09690;text-align:center;margin-top:1px}

.bead-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px;max-height:272px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--rule) transparent}
.bead-tile{display:flex;flex-direction:column;align-items:center;padding:10px 5px 8px;border:1.5px solid var(--rule);cursor:pointer;transition:all .13s;background:var(--wh);position:relative}
.bead-tile:hover{border-color:var(--gold);background:#FFFCF8}
.bead-tile.sel{border-color:var(--gold);background:#FFFCF8}
.bead-swatch{width:30px;height:30px;border-radius:50%;margin-bottom:6px;flex-shrink:0;position:relative}
.bead-swatch::after{content:'';position:absolute;top:5px;left:5px;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.3)}
.bead-name{font-family:'Cormorant Garamond',serif;font-size:.7rem;text-align:center;line-height:1.2;color:var(--ink)}
.bead-meaning{font-size:.54rem;font-weight:300;letter-spacing:.04em;text-transform:uppercase;color:#A09690;text-align:center;margin-top:1px}

.length-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:18px}
.length-card{border:1.5px solid var(--rule);padding:14px 8px 12px;cursor:pointer;transition:all .14s;background:var(--wh);text-align:center}
.length-card:hover,.length-card.sel{border-color:var(--gold);background:#FFFCF8}
.length-value{font-family:'Cormorant Garamond',serif;font-size:1.5rem;font-weight:400;color:var(--ink);line-height:1}
.length-note{font-size:.6rem;font-weight:300;letter-spacing:.06em;text-transform:uppercase;color:#A09690;margin-top:4px}
.length-price{font-size:.62rem;color:var(--gold);margin-top:5px}

.month-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:14px;max-height:272px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--rule) transparent}
.month-tile{display:flex;align-items:center;gap:7px;padding:7px 9px;border:1.5px solid var(--rule);cursor:pointer;transition:all .13s;background:var(--wh)}
.month-tile:hover:not(.off){border-color:var(--gold);background:#FFFCF8}
.month-tile.sel{border-color:var(--gold);background:#FFFCF8}
.month-tile.off{opacity:.33;cursor:default}
.month-dot{width:13px;height:13px;border-radius:50%;flex-shrink:0;position:relative}
.month-dot::after{content:'';position:absolute;top:2px;left:2px;width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.35)}
.month-name{font-family:'Cormorant Garamond',serif;font-size:.8rem;font-weight:500;line-height:1}
.month-stone{font-size:.56rem;font-weight:300;letter-spacing:.04em;text-transform:uppercase;color:#A09690;margin-top:1px}
.month-check{width:12px;height:12px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:6.5px;color:#fff;font-weight:700;flex-shrink:0;margin-left:auto}

.extra-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:18px}
.extra-card{border:1.5px solid var(--rule);padding:14px 8px 12px;cursor:pointer;transition:all .14s;background:var(--wh);text-align:center}
.extra-card:hover,.extra-card.sel{border-color:var(--gold);background:#FFFCF8}
.extra-icon{font-size:18px;margin-bottom:7px;color:var(--mid);line-height:1}
.extra-card.sel .extra-icon{color:var(--gold)}
.extra-name{font-family:'Cormorant Garamond',serif;font-size:.9rem;font-weight:500;margin-bottom:2px}
.extra-sub{font-size:.58rem;font-weight:300;letter-spacing:.04em;text-transform:uppercase;color:#A09690}
.extra-price{font-size:.62rem;color:var(--gold);margin-top:4px}

.charm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:14px}
.charm-tile{display:flex;flex-direction:column;align-items:center;padding:8px 4px 7px;border:1.5px solid var(--rule);cursor:pointer;transition:all .13s;background:var(--wh);position:relative}
.charm-tile:hover:not(.off){border-color:var(--gold);background:#FFFCF8}
.charm-tile.sel{border-color:var(--gold);background:#FFFCF8}
.charm-tile.off{opacity:.33;cursor:default}
.charm-svg{width:26px;height:26px;margin-bottom:4px}
.charm-name{font-family:'Cormorant Garamond',serif;font-size:.64rem;text-align:center;line-height:1.2;color:var(--ink)}
.charm-price-tag{font-size:.52rem;color:var(--gold);margin-top:1px}

.price-bar{margin-top:auto;padding-top:14px;border-top:1px solid var(--rule);display:flex;align-items:center;gap:10px}
.price-total{flex:1}
.price-lbl{font-size:.6rem;font-weight:400;letter-spacing:.1em;text-transform:uppercase;color:#A09690}
.price-amt{font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:400;color:var(--ink)}
.btn-group{display:flex;flex-direction:column;gap:5px;align-items:flex-end}
.btn{padding:10px 18px;font-family:'Jost',sans-serif;font-size:.68rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;border:none;cursor:pointer;transition:all .14s}
.btn-gold{background:var(--gold);color:#fff}
.btn-gold:hover:not(:disabled){background:#A97D2E}
.btn-gold:disabled{background:#E8DDD0;color:#B0A898;cursor:default}
.btn-ghost{background:transparent;color:var(--gold);border:1.5px solid var(--gold);padding:5px 12px;font-size:.6rem;font-family:'Jost',sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:all .14s}
.btn-ghost:hover{background:var(--gold);color:#fff}

.success{text-align:center;padding:12px 0;display:flex;flex-direction:column;align-items:center}
.success-tick{width:42px;height:42px;border-radius:50%;border:2px solid var(--gold);display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--gold);margin-bottom:13px}
.success-title{font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:400;margin-bottom:5px}
.success-desc{font-size:.7rem;font-weight:300;letter-spacing:.04em;color:var(--mid);line-height:1.65;margin-bottom:16px}
.pill-row{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-bottom:16px}
.pill{display:inline-flex;align-items:center;gap:5px;background:#F0EBE3;padding:4px 9px 4px 6px;font-size:.65rem;font-weight:400;letter-spacing:.03em;font-family:'Jost',sans-serif}
.pill-drop{width:7px;height:10px;border-radius:50% 50% 50% 50% / 40% 40% 60% 60%;flex-shrink:0}
.pill-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}
.pill-chain{width:16px;height:2px;border-radius:1px;flex-shrink:0}
.pill-charm{width:11px;height:11px;flex-shrink:0}
.pill-bead{width:10px;height:10px;border-radius:50%;flex-shrink:0}

.cfg-foot{text-align:center;font-size:.63rem;font-weight:300;letter-spacing:.06em;text-transform:uppercase;color:#B0A898;padding:18px 16px 26px}
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function bezierPt(t) {
  return {
    x: (1 - t) * (1 - t) * 42 + 2 * (1 - t) * t * 155 + t * t * 268,
    y: (1 - t) * (1 - t) * 24 + 2 * (1 - t) * t * 252 + t * t * 24,
  };
}

// ─── PREVIEWS ────────────────────────────────────────────────────────────────

function GemSlicePreview({ chain, stones }) {
  const cc = chain?.color || "#C4943A";
  const cw = chain?.w || 1.5;
  const slots = [{ x: 112, y: 186 }, { x: 155, y: 202 }, { x: 198, y: 186 }];
  return (
    <svg viewBox="0 0 310 232" width="100%" style={{ maxWidth: 280 }}>
      <ellipse cx="155" cy="213" rx="54" ry="4" fill="rgba(0,0,0,.04)" />
      <path d="M44 27Q44 208 155 208Q266 208 266 27" fill="none" stroke={cc} strokeWidth={cw}
        strokeLinecap="round" opacity={chain ? .8 : .2} strokeDasharray={chain ? undefined : "5 4"} />
      <circle cx="44" cy="27" r="2.5" fill={cc} opacity={chain ? .65 : .15} />
      <circle cx="266" cy="27" r="2.5" fill={cc} opacity={chain ? .65 : .15} />
      {slots.map((p, i) => {
        const s = stones[i];
        return (
          <g key={i}>
            <line x1={p.x} y1={p.y - 14} x2={p.x} y2={p.y - 2} stroke={cc} strokeWidth="1.4" opacity={s ? .52 : .16} />
            {s ? (
              <>
                <ellipse cx={p.x} cy={p.y + 11} rx={9} ry={15} fill={s.color} opacity=".92" />
                <ellipse cx={p.x - 2.5} cy={p.y + 5} rx={3} ry={5} fill="rgba(255,255,255,.26)" />
                <ellipse cx={p.x + 2} cy={p.y + 19} rx={3.5} ry={2} fill="rgba(0,0,0,.09)" />
              </>
            ) : (
              <>
                <ellipse cx={p.x} cy={p.y + 11} rx={9} ry={15} fill="none" stroke={cc} strokeWidth=".9" strokeDasharray="3 3" opacity=".18" />
                <text x={p.x} y={p.y + 15} textAnchor="middle" fontSize="9" fill={cc} opacity=".2" fontFamily="serif">+</text>
              </>
            )}
          </g>
        );
      })}
      {!chain && <text x="155" y="74" textAnchor="middle" fontSize="8" fill="#A09690" fontFamily="'Jost',sans-serif" letterSpacing="1">SELECT A CHAIN TO BEGIN</text>}
    </svg>
  );
}

function BirthstonePreview({ chain, stones, extra }) {
  const cc = chain?.color || "#C4943A";
  const cw = chain?.w || 1.5;
  const n = stones.length || 3;
  const tw = 150, sx = 155 - tw / 2, sp = n > 1 ? tw / (n - 1) : 0;
  const slots = stones.length > 0
    ? stones.map((_, i) => ({ x: n === 1 ? 155 : sx + i * sp }))
    : [{ x: 115 }, { x: 155 }, { x: 195 }];
  const hasExtra = extra && extra.id !== "none" && stones.length > 0;
  const discX = stones.length > 0 ? Math.min(slots[slots.length - 1].x + 34, 252) : 185;
  return (
    <svg viewBox="0 0 310 232" width="100%" style={{ maxWidth: 280 }}>
      <ellipse cx="155" cy="213" rx="56" ry="4" fill="rgba(0,0,0,.04)" />
      <path d="M44 27Q44 210 155 210Q266 210 266 27" fill="none" stroke={cc} strokeWidth={cw}
        strokeLinecap="round" opacity={chain ? .8 : .2} strokeDasharray={chain ? undefined : "5 4"} />
      <circle cx="44" cy="27" r="2.5" fill={cc} opacity={chain ? .65 : .15} />
      <circle cx="266" cy="27" r="2.5" fill={cc} opacity={chain ? .65 : .15} />
      {slots.map((p, i) => {
        const s = stones[i];
        return (
          <g key={i}>
            <line x1={p.x} y1={182} x2={p.x} y2={194} stroke={cc} strokeWidth="1.4" opacity={s ? .52 : .16} />
            {s ? (
              <>
                <ellipse cx={p.x} cy={203} rx={11} ry={9} fill={s.color} opacity=".9" />
                <ellipse cx={p.x - 3} cy={198} rx={4} ry={3} fill="rgba(255,255,255,.3)" />
              </>
            ) : (
              <>
                <ellipse cx={p.x} cy={203} rx={11} ry={9} fill="none" stroke={cc} strokeWidth=".9" strokeDasharray="3 2" opacity=".18" />
                <text x={p.x} y={207} textAnchor="middle" fontSize="8" fill={cc} opacity=".2" fontFamily="serif">+</text>
              </>
            )}
          </g>
        );
      })}
      {hasExtra && (
        <g>
          <line x1={discX} y1={180} x2={discX} y2={193} stroke={cc} strokeWidth="1.4" opacity=".5" />
          <circle cx={discX} cy={204} r={10} fill={extra.id === "zodiac" ? "#F7F0E4" : "none"} stroke={cc} strokeWidth="1.4" opacity=".75" />
          <text x={discX} y={208} textAnchor="middle" fontSize={extra.id === "zodiac" ? "10" : "7"} fill={cc} opacity=".82" fontFamily="serif">
            {extra.id === "zodiac" ? "♉" : "A"}
          </text>
        </g>
      )}
      {!chain && <text x="155" y="74" textAnchor="middle" fontSize="8" fill="#A09690" fontFamily="'Jost',sans-serif" letterSpacing="1">SELECT A CHAIN TO BEGIN</text>}
    </svg>
  );
}

function CharmPreview({ chain, gems, charms }) {
  const cc = chain?.color || "#C4943A";
  const cw = chain?.w || 1.5;
  const maxG = gems.slice(0, 4), maxC = charms.slice(0, 2);
  const all = [];
  let gi = 0, ci = 0;
  while (gi < maxG.length || ci < maxC.length) {
    if (gi < maxG.length) all.push({ type: "gem",   item: maxG[gi++] });
    if (ci < maxC.length) all.push({ type: "charm", item: maxC[ci++] });
  }
  const items = all.length === 0 ? [null, null, null] : all;
  const n = items.length;
  const tw = Math.min(n * 46, 180), sx = 155 - tw / 2, sp = n > 1 ? tw / (n - 1) : 0;
  const pos = items.map((_, i) => n === 1 ? 155 : sx + i * sp);
  return (
    <svg viewBox="0 0 310 240" width="100%" style={{ maxWidth: 280 }}>
      <ellipse cx="155" cy="216" rx="58" ry="4" fill="rgba(0,0,0,.04)" />
      <path d="M38 27Q38 213 155 213Q272 213 272 27" fill="none" stroke={cc} strokeWidth={cw}
        strokeLinecap="round" opacity={chain ? .8 : .2} strokeDasharray={chain ? undefined : "5 4"} />
      <circle cx="38" cy="27" r="2.5" fill={cc} opacity={chain ? .65 : .15} />
      <circle cx="272" cy="27" r="2.5" fill={cc} opacity={chain ? .65 : .15} />
      {items.map((entry, i) => {
        const x = pos[i];
        if (!entry) return (
          <g key={i}>
            <line x1={x} y1={195} x2={x} y2={201} stroke={cc} strokeWidth="1.4" opacity=".16" />
            <ellipse cx={x} cy={213} rx={9} ry={13} fill="none" stroke={cc} strokeWidth=".9" strokeDasharray="3 2" opacity=".16" />
            <text x={x} y={217} textAnchor="middle" fontSize="8" fill={cc} opacity=".18" fontFamily="serif">+</text>
          </g>
        );
        if (entry.type === "gem") {
          const s = entry.item;
          return (
            <g key={i}>
              <line x1={x} y1={195} x2={x} y2={201} stroke={cc} strokeWidth="1.4" opacity=".52" />
              <ellipse cx={x} cy={213} rx={9} ry={13} fill={s.color} opacity=".9" />
              <ellipse cx={x - 2} cy={206} rx={3} ry={4.5} fill="rgba(255,255,255,.25)" />
            </g>
          );
        }
        return (
          <g key={i}>
            <line x1={x} y1={193} x2={x} y2={200} stroke={cc} strokeWidth="1.4" opacity=".52" />
            <g transform={`translate(${x - 9},199) scale(.75)`} fill="none" stroke={cc} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".85">
              <path d={entry.item.path} />
            </g>
          </g>
        );
      })}
      {!chain && <text x="155" y="74" textAnchor="middle" fontSize="8" fill="#A09690" fontFamily="'Jost',sans-serif" letterSpacing="1">SELECT A CHAIN TO BEGIN</text>}
    </svg>
  );
}

function BeadedPreview({ metal, stone, length }) {
  const mc = metal?.color || "#C4943A";
  const sc = metal?.spacer || "#E0B86A";
  const beadColor = stone?.color || null;
  const COUNT = 22;
  const beads = Array.from({ length: COUNT }, (_, i) => {
    const t = 0.04 + (i / (COUNT - 1)) * 0.92;
    const pt = bezierPt(t);
    return { ...pt, isSpacer: i % 5 === 2 };
  });
  const mid = bezierPt(0.5);
  return (
    <svg viewBox="0 0 310 270" width="100%" style={{ maxWidth: 280 }}>
      <ellipse cx="155" cy="256" rx="58" ry="5" fill="rgba(0,0,0,.04)" />
      <path d="M42 24Q42 252 155 252Q268 252 268 24" fill="none" stroke={mc} strokeWidth=".8" opacity=".35" strokeLinecap="round" />
      <circle cx="42" cy="24" r="3.5" fill={mc} opacity=".7" />
      <circle cx="268" cy="24" r="3.5" fill={mc} opacity=".7" />
      <circle cx="42" cy="24" r="1.8" fill="rgba(255,255,255,.5)" />
      <circle cx="268" cy="24" r="1.8" fill="rgba(255,255,255,.5)" />
      {beads.map((b, i) => {
        if (b.isSpacer) return (
          <g key={i}>
            <ellipse cx={b.x} cy={b.y} rx={3.5} ry={3.5} fill={sc} opacity=".9" />
            <ellipse cx={b.x - 1} cy={b.y - 1} rx={1.2} ry={1.2} fill="rgba(255,255,255,.45)" />
          </g>
        );
        return (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={7} fill={beadColor || "#D8D0C8"} opacity={beadColor ? ".9" : ".28"} />
            <ellipse cx={b.x - 2} cy={b.y - 2} rx={2.5} ry={2.5} fill="rgba(255,255,255,.28)" />
            <ellipse cx={b.x + 1.5} cy={b.y + 2} rx={2} ry={2} fill="rgba(0,0,0,.1)" />
          </g>
        );
      })}
      {length && (
        <g>
          <rect x={mid.x - 14} y={mid.y + 10} width={28} height={14} rx="7" fill={mc} opacity=".15" />
          <text x={mid.x} y={mid.y + 21} textAnchor="middle" fontSize="8" fill={mc} opacity=".9" fontFamily="'Jost',sans-serif" fontWeight="500" letterSpacing=".5">
            {length.label}
          </text>
        </g>
      )}
      {!metal && <text x="155" y="82" textAnchor="middle" fontSize="8" fill="#A09690" fontFamily="'Jost',sans-serif" letterSpacing="1">SELECT A METAL TO BEGIN</text>}
    </svg>
  );
}

// ─── STEP BAR ────────────────────────────────────────────────────────────────

function StepBar({ steps, current, onBack }) {
  return (
    <div className="steps">
      {steps.map((label, i) => {
        const n = i + 1;
        const cls = n === current ? "active" : n < current ? "done" : "";
        return (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 6, flex: n < steps.length ? 1 : undefined }}>
            <div className={`step-dot ${cls}`} onClick={() => cls === "done" && onBack(n)}>{n}</div>
            <span className="step-name" style={{ color: n === current ? "#C4943A" : undefined }}>{label}</span>
            {n < steps.length && <div className="step-line" />}
          </div>
        );
      })}
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [product, setProduct] = useState("gem-slice");
  const [step, setStep]       = useState(1);
  const [chain, setChain]     = useState(null);
  const [gems, setGems]       = useState([]);
  const [births, setBirths]   = useState([]);
  const [extra, setExtra]     = useState(null);
  const [charms, setCharms]   = useState([]);
  const [beadMetal, setBeadMetal]   = useState(null);
  const [beadStone, setBeadStone]   = useState(null);
  const [beadLength, setBeadLength] = useState(null);
  const [added, setAdded] = useState(false);

  const prod = PRODUCTS.find(p => p.id === product);

  const reset = (id) => {
    setProduct(id || product);
    setStep(1); setChain(null); setGems([]); setBirths([]);
    setExtra(null); setCharms([]); setBeadMetal(null);
    setBeadStone(null); setBeadLength(null); setAdded(false);
  };

  const toggle = (arr, setArr, item, max) => {
    if (arr.find(x => x.id === item.id)) setArr(arr.filter(x => x.id !== item.id));
    else if (arr.length < max) setArr([...arr, item]);
  };

  let total = prod.base;
  if (product !== "beaded") total += (chain?.price || 0);
  if (product === "beaded") total += (beadLength?.price || 0);
  if (product === "birthstone" && extra && extra.id !== "none") total += extra.price;
  if (product === "charm") total += charms.reduce((s, c) => s + c.price, 0);

  const pills = () => {
    const out = [];
    if (product === "beaded") {
      if (beadMetal) out.push(<span key="metal" className="pill"><span className="pill-bead" style={{ background: beadMetal.color }} />{beadMetal.name}</span>);
      if (beadStone) out.push(<span key="stone" className="pill"><span className="pill-bead" style={{ background: beadStone.color }} />{beadStone.name}</span>);
      if (beadLength) out.push(<span key="len" className="pill">{beadLength.label} — {beadLength.note}</span>);
    } else {
      if (chain) out.push(<span key="ch" className="pill"><span className="pill-chain" style={{ background: chain.color }} />{chain.name}</span>);
      (product === "gem-slice" || product === "charm" ? gems : []).forEach(s =>
        out.push(<span key={s.id} className="pill"><span className="pill-drop" style={{ background: s.color }} />{s.name}</span>)
      );
      births.forEach(b => out.push(<span key={b.id} className="pill"><span className="pill-dot" style={{ background: b.color }} />{b.stone}</span>));
      if (extra && extra.id !== "none") out.push(<span key="ex" className="pill">{extra.name}</span>);
      charms.forEach(c => out.push(
        <span key={c.id} className="pill">
          <svg className="pill-charm" viewBox="0 0 24 24" fill="none" stroke="#C4943A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={c.path} />
          </svg>
          {c.name}
        </span>
      ));
    }
    return out;
  };

  const body = () => {
    if (added) return (
      <div className="success">
        <div className="success-tick">✓</div>
        <div className="success-title">Added to bag</div>
        <div className="success-desc">Your bespoke piece is one of a kind.<br />Handmade in Bath in 3–5 working days.</div>
        <div className="pill-row">{pills()}</div>
        <button className="btn-ghost" style={{ width: "100%" }} onClick={() => reset()}>Create another</button>
      </div>
    );

    if (product !== "beaded" && step === 1) return (
      <>
        <div className="sec-title">Choose your chain</div>
        <div className="sec-sub">Gold plated or sterling silver</div>
        <div className="chain-grid">
          {CHAINS.map(c => (
            <div key={c.id} className={`chain-card${chain?.id === c.id ? " sel" : ""}`} onClick={() => setChain(c)}>
              <div className="chain-card-row">
                <div style={{ width: 22, height: c.w <= 2 ? 2 : 5, background: c.color, borderRadius: 2 }} />
                <div className="chain-radio" />
              </div>
              <div className="chain-name">{c.name}</div>
              <div className="chain-meta">{c.sub}</div>
              <div className="chain-price">{c.price === 0 ? "Included" : `+£${c.price}`}</div>
            </div>
          ))}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Starting from</div><div className="price-amt">£{prod.base}</div></div>
          <button className="btn btn-gold" disabled={!chain} onClick={() => setStep(2)}>Next: {prod.steps[1]} →</button>
        </div>
      </>
    );

    if (product === "beaded" && step === 1) return (
      <>
        <div className="sec-title">Choose your metal</div>
        <div className="sec-sub">Clasp &amp; spacer bead finish</div>
        <div className="chain-grid">
          {BEAD_METALS.map(m => (
            <div key={m.id} className={`chain-card${beadMetal?.id === m.id ? " sel" : ""}`} onClick={() => setBeadMetal(m)}>
              <div className="chain-card-row">
                <div style={{ display: "flex", gap: 3 }}>
                  {[m.color, m.spacer, m.color].map((c, i) => (
                    <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <div className="chain-radio" />
              </div>
              <div className="chain-name">{m.name}</div>
              <div className="chain-meta">{m.sub}</div>
              <div className="chain-price">Included</div>
            </div>
          ))}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Starting from</div><div className="price-amt">£{prod.base}</div></div>
          <button className="btn btn-gold" disabled={!beadMetal} onClick={() => setStep(2)}>Next: Stone →</button>
        </div>
      </>
    );

    if (product === "beaded" && step === 2) return (
      <>
        <div className="sec-title">Choose your stone</div>
        <div className="sec-sub">Your whole strand in one beautiful stone</div>
        <div className="bead-grid">
          {STONES.map(s => (
            <div key={s.id} className={`bead-tile${beadStone?.id === s.id ? " sel" : ""}`} onClick={() => setBeadStone(s)}>
              {beadStone?.id === s.id && <div className="tile-check">✓</div>}
              <div className="bead-swatch" style={{ background: s.color }} />
              <div className="bead-name">{s.name}</div>
              <div className="bead-meaning">{s.meaning}</div>
            </div>
          ))}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total so far</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={!beadStone} onClick={() => setStep(3)}>Next: Length →</button>
            <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
          </div>
        </div>
      </>
    );

    if (product === "beaded" && step === 3) return (
      <>
        <div className="sec-title">Choose your length</div>
        <div className="sec-sub">All lengths adjustable ±1cm on request</div>
        <div className="length-grid">
          {BEAD_LENGTHS.map(l => (
            <div key={l.id} className={`length-card${beadLength?.id === l.id ? " sel" : ""}`} onClick={() => setBeadLength(l)}>
              <div className="length-value">{l.label}</div>
              <div className="length-note">{l.note}</div>
              <div className="length-price">{l.price === 0 ? "Included" : `+£${l.price}`}</div>
            </div>
          ))}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={!beadLength} onClick={() => setAdded(true)}>Add to bag</button>
            <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
          </div>
        </div>
      </>
    );

    if (product === "gem-slice" && step === 2) return (
      <>
        <div className="sec-title">Choose your stones</div>
        <div className="tally">Up to 3 · <span>{gems.length} / 3</span></div>
        <div className="tile-grid">
          {STONES.map(s => {
            const sel = !!gems.find(x => x.id === s.id);
            const off = !sel && gems.length === 3;
            return (
              <div key={s.id} className={`tile${sel ? " sel" : ""}${off ? " off" : ""}`} onClick={() => !off && toggle(gems, setGems, s, 3)}>
                {sel && <div className="tile-check">✓</div>}
                <div className="gem-drop" style={{ background: s.color }} />
                <div className="tile-name">{s.name}</div>
                <div className="tile-sub">{s.meaning}</div>
              </div>
            );
          })}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={gems.length === 0} onClick={() => setAdded(true)}>Add to bag</button>
            <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
          </div>
        </div>
      </>
    );

    if (product === "birthstone" && step === 2) return (
      <>
        <div className="sec-title">Choose birthstones</div>
        <div className="tally">Select 2–4 · <span>{births.length} / 4</span></div>
        <div className="month-grid">
          {BIRTHSTONES.map(b => {
            const sel = !!births.find(x => x.id === b.id);
            const off = !sel && births.length === 4;
            return (
              <div key={b.id} className={`month-tile${sel ? " sel" : ""}${off ? " off" : ""}`} onClick={() => !off && toggle(births, setBirths, b, 4)}>
                <div className="month-dot" style={{ background: b.color }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="month-name">{b.name}</div>
                  <div className="month-stone">{b.stone}</div>
                </div>
                {sel && <div className="month-check">✓</div>}
              </div>
            );
          })}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={births.length < 2} onClick={() => setStep(3)}>Next: Extras →</button>
            <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
          </div>
        </div>
      </>
    );

    if (product === "birthstone" && step === 3) return (
      <>
        <div className="sec-title">Personal touch</div>
        <div className="sec-sub">Optional disc charm</div>
        <div className="extra-grid">
          {EXTRAS.map(e => (
            <div key={e.id} className={`extra-card${extra?.id === e.id ? " sel" : ""}`} onClick={() => setExtra(e)}>
              <div className="extra-icon">
                {e.id === "initial"
                  ? <span style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 20, color: extra?.id === "initial" ? "#C4943A" : "#8A7E72" }}>A</span>
                  : e.icon}
              </div>
              <div className="extra-name">{e.name}</div>
              <div className="extra-sub">{e.sub}</div>
              <div className="extra-price">{e.price === 0 ? "Included" : `+£${e.price}`}</div>
            </div>
          ))}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={!extra} onClick={() => setAdded(true)}>Add to bag</button>
            <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
          </div>
        </div>
      </>
    );

    if (product === "charm" && step === 2) return (
      <>
        <div className="sec-title">Choose your gems</div>
        <div className="tally">Up to 4 · <span>{gems.length} / 4</span></div>
        <div className="tile-grid">
          {STONES.map(s => {
            const sel = !!gems.find(x => x.id === s.id);
            const off = !sel && gems.length === 4;
            return (
              <div key={s.id} className={`tile${sel ? " sel" : ""}${off ? " off" : ""}`} onClick={() => !off && toggle(gems, setGems, s, 4)}>
                {sel && <div className="tile-check">✓</div>}
                <div className="gem-drop" style={{ background: s.color }} />
                <div className="tile-name">{s.name}</div>
                <div className="tile-sub">{s.meaning}</div>
              </div>
            );
          })}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total so far</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={gems.length === 0} onClick={() => setStep(3)}>Next: Charms →</button>
            <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
          </div>
        </div>
      </>
    );

    if (product === "charm" && step === 3) return (
      <>
        <div className="sec-title">Choose your charms</div>
        <div className="tally">Up to 2 · <span>{charms.length} / 2</span></div>
        <div className="charm-grid">
          {CHARMS.map(c => {
            const sel = !!charms.find(x => x.id === c.id);
            const off = !sel && charms.length === 2;
            return (
              <div key={c.id} className={`charm-tile${sel ? " sel" : ""}${off ? " off" : ""}`} onClick={() => !off && toggle(charms, setCharms, c, 2)}>
                {sel && <div className="tile-check">✓</div>}
                <svg className="charm-svg" viewBox="0 0 24 24" fill="none" stroke={sel ? "#C4943A" : "#8A7E72"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={c.path} />
                </svg>
                <div className="charm-name">{c.name}</div>
                <div className="charm-price-tag">+£{c.price}</div>
              </div>
            );
          })}
        </div>
        <div className="price-bar">
          <div className="price-total"><div className="price-lbl">Total</div><div className="price-amt">£{total}</div></div>
          <div className="btn-group">
            <button className="btn btn-gold" disabled={charms.length === 0} onClick={() => setAdded(true)}>Add to bag</button>
            <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
          </div>
        </div>
      </>
    );
  };

  const preview = () => {
    if (product === "gem-slice")  return <GemSlicePreview chain={chain} stones={gems} />;
    if (product === "birthstone") return <BirthstonePreview chain={chain} stones={births} extra={extra} />;
    if (product === "charm")      return <CharmPreview chain={chain} gems={gems} charms={charms} />;
    if (product === "beaded")     return <BeadedPreview metal={beadMetal} stone={beadStone} length={beadLength} />;
  };

  return (
    <div className="cfg">
      <style>{CSS}</style>

      <div className="cfg-header">
        <h1>Create Your Own</h1>
        <p>Handmade to order in Bath · 3–5 working days</p>
      </div>

      <div className="cfg-tabs">
        {PRODUCTS.map(p => (
          <button key={p.id} className={`cfg-tab${product === p.id ? " active" : ""}`} onClick={() => reset(p.id)}>
            <span className="cfg-tab-label">{p.label}</span>
            <span className="cfg-tab-sub">{p.sub}</span>
          </button>
        ))}
      </div>

      <div className="cfg-body">
        <div className="cfg-preview">{preview()}</div>
        <div className="cfg-panel">
          {!added && <StepBar steps={prod.steps} current={step} onBack={n => setStep(n)} />}
          {body()}
        </div>
      </div>

      {!added && (
        <div className="cfg-foot">All bespoke pieces are non-refundable · Free gift wrapping available</div>
      )}
    </div>
  );
}
