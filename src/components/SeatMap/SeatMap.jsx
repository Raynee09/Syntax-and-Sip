import Seat from '../Seat/Seat.jsx'
import './SeatMap.css'

/* ─────────────────────────────────────────────────────────────────────────
   SeatMap — semi-realistic architectural top-down café floor plan
   ViewBox: 0 0 800 600

   All decorative SVG elements are aria-hidden / non-interactive.
   <Seat> nodes are rendered last — always topmost, always clickable.
   No changes to Seat.jsx props, state or booking logic.
   ───────────────────────────────────────────────────────────────────────── */

const C = {
  // Floor & surfaces
  floorBase:     '#EEE0C8',
  floorLight:    '#F5EAD6',
  floorShadow:   '#D8C4A4',
  tileGrout:     '#C8B090',
  rugBase:       '#C09070',
  rugBorder:     '#A07050',
  rugPattern:    '#B88060',

  // Walls
  wall:          '#2E1608',
  wallInner:     '#4A2010',
  wallLight:     '#5C2E14',

  // Window
  windowGlass:   '#C8DFF0',
  windowGlassH:  '#E0F0FF',
  windowFrame:   '#2E1608',
  windowLight:   '#FFF8E8',   // warm light spilling in

  // Wood — tables, benches, counter
  woodLight:     '#C09060',
  woodMid:       '#9A6840',
  woodDark:      '#6A3E20',
  woodGrain:     '#7A4A28',
  woodShadow:    '#503010',

  // Chair & upholstery
  chairFrame:    '#5A3018',
  chairSeat:     '#C8A878',
  chairSeatH:    '#DEC090',
  chairBack:     '#4A2810',

  // Booth
  boothBase:     '#B09060',
  boothHighlight:'#CCAA78',
  boothShadow:   '#806040',

  // Counter
  counterTop:    '#7A4828',
  counterFace:   '#3C1C08',
  counterLight:  '#9A6038',
  counterShadow: '#2A1004',

  // Equipment
  machineDark:   '#1E1E1E',
  machineMid:    '#2E2E2E',
  machineLight:  '#484848',
  brass:         '#C8A040',
  brassLight:    '#E0C060',
  brassShad:     '#907020',
  glassCase:     '#D0EAF8',
  glassHighl:    '#EAF8FF',

  // Plants
  leafDark:      '#3A5020',
  leafMid:       '#4E6830',
  leafLight:     '#688040',
  leafHighl:     '#7A9450',
  potBase:       '#8A5030',
  potLight:      '#A86840',
  potShadow:     '#5A2810',
  potRim:        '#B87850',
  soil:          '#3C2010',

  // Shelving & decor
  shelf:         '#7A4828',
  shelfLight:    '#9A6038',
  ceramic1:      '#C89060',
  ceramic2:      '#A87040',
  book1:         '#6A4020',
  book2:         '#8A6030',

  // Door
  doorPanel:     '#B89060',
  doorFrame:     '#2E1608',
  doorGlass:     '#C8D8E8',
  doorHandle:    '#C8A040',

  // Labels
  label:         '#7A5030',
  labelLight:    '#9A7050',
}

// ── SVG filter IDs ────────────────────────────────────────────────────────
const F = {
  furnitureShadow: 'furn-shadow',
  floorTexture:    'floor-tex',
  softGlow:        'soft-glow',
  chairShadow:     'chair-shadow',
}

// ── Micro-components ──────────────────────────────────────────────────────

/** Realistic wooden café chair viewed from directly above */
function Chair({ x, y, rotation = 0, size = 20 }) {
  const s = size
  const pad = s * 0.12   // cushion inset
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation})`} aria-hidden="true">
      {/* Drop shadow */}
      <rect x={-s/2 + 2} y={-s/2 + 2} width={s} height={s + s*0.3}
        rx="3" fill="rgba(40,16,4,0.18)" />
      {/* Chair frame */}
      <rect x={-s/2} y={-s/2} width={s} height={s + s*0.3}
        rx="3" fill={C.chairFrame} stroke={C.woodDark} strokeWidth="0.6" />
      {/* Backrest — top portion, slightly raised look via highlight */}
      <rect x={-s/2} y={-s/2} width={s} height={s*0.32}
        rx="3" fill={C.chairBack} />
      <rect x={-s/2 + 1} y={-s/2 + 1} width={s - 2} height={s*0.28}
        rx="2" fill={C.chairFrame} />
      {/* Backrest highlight bar */}
      <rect x={-s/2 + 2} y={-s/2 + 2} width={s - 4} height={s*0.07}
        rx="1" fill={C.woodMid} opacity="0.5" />
      {/* Seat cushion */}
      <rect x={-s/2 + 1} y={-s/2 + s*0.34} width={s-2} height={s*0.58}
        rx="3" fill={C.chairSeat} stroke={C.chairFrame} strokeWidth="0.5" />
      {/* Cushion highlight */}
      <rect x={-s/2 + pad + 1} y={-s/2 + s*0.36} width={s - pad*2 - 3} height={s*0.18}
        rx="2" fill={C.chairSeatH} opacity="0.6" />
      {/* Leg shadows — four small dots at corners */}
      <circle cx={-s/2 + 3} cy={-s/2 + s*0.37} r="2.5"
        fill={C.chairFrame} opacity="0.7" />
      <circle cx={s/2 - 3}  cy={-s/2 + s*0.37} r="2.5"
        fill={C.chairFrame} opacity="0.7" />
    </g>
  )
}

/** Realistic wooden bar stool seen from above */
function BarStool({ x, y }) {
  return (
    <g aria-hidden="true">
      {/* Shadow */}
      <ellipse cx={x+1.5} cy={y+2} rx="12" ry="10"
        fill="rgba(40,16,4,0.20)" />
      {/* Stool seat — round with wood grain */}
      <circle cx={x} cy={y} r="11"
        fill={C.woodMid} stroke={C.woodDark} strokeWidth="1" />
      {/* Grain rings */}
      <circle cx={x} cy={y} r="8"
        fill="none" stroke={C.woodGrain} strokeWidth="0.6" opacity="0.35" />
      <circle cx={x} cy={y} r="5"
        fill="none" stroke={C.woodGrain} strokeWidth="0.5" opacity="0.25" />
      {/* Highlight */}
      <ellipse cx={x-3} cy={y-3} rx="5" ry="4"
        fill={C.woodLight} opacity="0.35" />
      {/* Centre hub */}
      <circle cx={x} cy={y} r="2.5"
        fill={C.woodDark} />
    </g>
  )
}

/** Realistic round wooden café table from above */
function RoundTable({ x, y, r = 28 }) {
  return (
    <g aria-hidden="true">
      {/* Drop shadow */}
      <ellipse cx={x+3} cy={y+4} rx={r} ry={r*0.85}
        fill="rgba(40,16,4,0.22)" />
      {/* Table top — base colour */}
      <circle cx={x} cy={y} r={r}
        fill={C.woodMid} />
      {/* Wood grain rings */}
      <circle cx={x} cy={y} r={r*0.85}
        fill="none" stroke={C.woodGrain} strokeWidth="0.8" opacity="0.3" />
      <circle cx={x} cy={y} r={r*0.68}
        fill="none" stroke={C.woodGrain} strokeWidth="0.7" opacity="0.25" />
      <circle cx={x} cy={y} r={r*0.48}
        fill="none" stroke={C.woodGrain} strokeWidth="0.6" opacity="0.2" />
      {/* Radial grain lines */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = angle * Math.PI / 180
        return (
          <line key={i}
            x1={x} y1={y}
            x2={x + Math.cos(rad)*r*0.9} y2={y + Math.sin(rad)*r*0.9}
            stroke={C.woodGrain} strokeWidth="0.4" opacity="0.12" />
        )
      })}
      {/* Edge banding */}
      <circle cx={x} cy={y} r={r}
        fill="none" stroke={C.woodDark} strokeWidth="1.5" />
      {/* Highlight — upper-left quadrant */}
      <path d={`M ${x-r*0.4},${y-r*0.6} A ${r*0.65},${r*0.65} 0 0,1 ${x+r*0.4},${y-r*0.6}`}
        fill="none" stroke={C.woodLight} strokeWidth={r*0.08} opacity="0.4"
        strokeLinecap="round" />
      {/* Centre metal foot (top view) */}
      <circle cx={x} cy={y} r={r*0.08}
        fill={C.counterFace} opacity="0.6" />
    </g>
  )
}

/** Realistic rectangular wooden table */
function RectTable({ x, y, w, h, rx = 5 }) {
  return (
    <g aria-hidden="true">
      {/* Drop shadow */}
      <rect x={x - w/2 + 3} y={y - h/2 + 4} width={w} height={h}
        rx={rx} fill="rgba(40,16,4,0.20)" />
      {/* Table top */}
      <rect x={x - w/2} y={y - h/2} width={w} height={h}
        rx={rx} fill={C.woodMid} />
      {/* Grain lines — along long axis */}
      {Array.from({ length: Math.floor(w/14) }, (_, i) => (
        <line key={i}
          x1={x - w/2 + 8 + i*14} y1={y - h/2 + 3}
          x2={x - w/2 + 8 + i*14} y2={y + h/2 - 3}
          stroke={C.woodGrain} strokeWidth="0.5" opacity="0.22" />
      ))}
      {/* Edge banding */}
      <rect x={x - w/2} y={y - h/2} width={w} height={h}
        rx={rx} fill="none" stroke={C.woodDark} strokeWidth="1.5" />
      {/* Top surface highlight */}
      <rect x={x - w/2 + 4} y={y - h/2 + 3} width={w - 8} height={h * 0.22}
        rx={rx - 1} fill={C.woodLight} opacity="0.25" />
    </g>
  )
}

/** Realistic plant with layered leaves and terracotta pot */
function Plant({ x, y, r = 14 }) {
  const pr = r * 0.55   // pot radius
  const py = y + r * 0.5  // pot centre y
  return (
    <g aria-hidden="true">
      {/* Pot shadow */}
      <ellipse cx={x+2} cy={py+pr*0.7+2} rx={pr*1.1} ry={pr*0.5}
        fill="rgba(40,16,4,0.25)" />
      {/* Individual leaves — varied positions and sizes */}
      {/* Back leaves (darker) */}
      <ellipse cx={x - r*0.5} cy={y - r*0.6} rx={r*0.5} ry={r*0.3}
        fill={C.leafDark} transform={`rotate(-40,${x - r*0.5},${y - r*0.6})`} />
      <ellipse cx={x + r*0.6} cy={y - r*0.5} rx={r*0.5} ry={r*0.28}
        fill={C.leafDark} transform={`rotate(50,${x + r*0.6},${y - r*0.5})`} />
      <ellipse cx={x} cy={y - r*0.9} rx={r*0.35} ry={r*0.6}
        fill={C.leafDark} />
      {/* Mid leaves */}
      <ellipse cx={x - r*0.65} cy={y - r*0.2} rx={r*0.55} ry={r*0.3}
        fill={C.leafMid} transform={`rotate(-55,${x - r*0.65},${y - r*0.2})`} />
      <ellipse cx={x + r*0.6}  cy={y - r*0.15} rx={r*0.52} ry={r*0.28}
        fill={C.leafMid} transform={`rotate(60,${x + r*0.6},${y - r*0.15})`} />
      {/* Front leaves (lighter) */}
      <ellipse cx={x - r*0.3} cy={y + r*0.1} rx={r*0.5} ry={r*0.28}
        fill={C.leafLight} transform={`rotate(-30,${x - r*0.3},${y + r*0.1})`} />
      <ellipse cx={x + r*0.35} cy={y + r*0.05} rx={r*0.5} ry={r*0.26}
        fill={C.leafLight} transform={`rotate(35,${x + r*0.35},${y + r*0.05})`} />
      {/* Leaf highlights — central veins */}
      <line x1={x} y1={y - r*0.9} x2={x} y2={y - r*0.2}
        stroke={C.leafHighl} strokeWidth="0.6" opacity="0.5" />
      {/* Pot body */}
      <ellipse cx={x} cy={py} rx={pr} ry={pr*0.72}
        fill={C.potBase} />
      {/* Pot rim */}
      <ellipse cx={x} cy={py - pr*0.55} rx={pr} ry={pr*0.28}
        fill={C.potRim} stroke={C.potBase} strokeWidth="0.6" />
      {/* Pot highlight */}
      <ellipse cx={x - pr*0.3} cy={py - pr*0.1} rx={pr*0.3} ry={pr*0.4}
        fill={C.potLight} opacity="0.35" />
      {/* Soil visible inside rim */}
      <ellipse cx={x} cy={py - pr*0.52} rx={pr*0.8} ry={pr*0.2}
        fill={C.soil} opacity="0.6" />
    </g>
  )
}

/** Realistic wall shelf with items */
function WallShelf({ x, y, w }) {
  return (
    <g aria-hidden="true">
      {/* Shadow beneath shelf */}
      <rect x={x} y={y + 8} width={w} height={5}
        rx="1" fill="rgba(40,16,4,0.3)" opacity="0.5" />
      {/* Shelf board */}
      <rect x={x} y={y} width={w} height={9}
        rx="2" fill={C.shelf} />
      {/* Shelf top highlight */}
      <rect x={x + 1} y={y + 1} width={w - 2} height={3}
        rx="1" fill={C.shelfLight} opacity="0.5" />
      {/* Bracket 1 */}
      <path d={`M ${x+6},${y+9} L ${x+6},${y+20} L ${x+14},${y+9}`}
        fill={C.shelf} stroke={C.woodDark} strokeWidth="0.5" />
      {/* Bracket 2 */}
      <path d={`M ${x+w-6},${y+9} L ${x+w-6},${y+20} L ${x+w-14},${y+9}`}
        fill={C.shelf} stroke={C.woodDark} strokeWidth="0.5" />
      {/* Items: small ceramic mug */}
      <ellipse cx={x+10} cy={y-6} rx={5} ry={4}
        fill={C.ceramic1} stroke={C.ceramic2} strokeWidth="0.8" />
      <ellipse cx={x+10} cy={y-7} rx={4} ry={2}
        fill={C.ceramic2} opacity="0.5" />
      {/* Book 1 */}
      <rect x={x+18} y={y-14} width={7} height={14}
        rx="1" fill={C.book1} />
      <rect x={x+19} y={y-13} width={5} height={12}
        fill={C.book2} opacity="0.5" />
      {/* Book 2 */}
      <rect x={x+26} y={y-11} width={6} height={11}
        rx="1" fill={C.ceramic2} />
      {/* Small jar */}
      {w > 50 && (
        <>
          <rect x={x+w-18} y={y-10} width={8} height={10}
            rx="2" fill={C.ceramic1} stroke={C.ceramic2} strokeWidth="0.6" />
          <rect x={x+w-17} y={y-11} width={6} height={3}
            rx="1" fill={C.potRim} />
        </>
      )}
    </g>
  )
}

/** Realistic pendant lamp (top-down view: circular canopy + cable) */
function Lamp({ x, y, r = 10 }) {
  return (
    <g aria-hidden="true">
      {/* Lamp shade rim */}
      <circle cx={x} cy={y} r={r}
        fill={C.woodMid} stroke={C.woodDark} strokeWidth="0.8" />
      {/* Inner shade */}
      <circle cx={x} cy={y} r={r * 0.6}
        fill="#E8D090" opacity="0.8" />
      {/* Warm light pool on floor */}
      <circle cx={x} cy={y} r={r * 2.4}
        fill="#FFF8D0" opacity="0.07" />
    </g>
  )
}

// ── Main component ────────────────────────────────────────────────────────

export default function SeatMap({ seats, selectedSeatId, filteredSeatIds, onSeatClick, onUnavailableClick }) {
  return (
    <div className="seat-map-container">
      <svg
        className="seat-map"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Syntax and Sip café floor plan"
        role="img"
      >
        {/* ── SVG Defs: filters, gradients ── */}
        <defs>
          {/* Subtle floor texture via turbulence */}
          <filter id={F.floorTexture} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3"
              seed="4" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grey" />
            <feBlend in="SourceGraphic" in2="grey" mode="multiply" result="blend" />
            <feComposite in="blend" in2="SourceGraphic" operator="in" />
          </filter>

          {/* Soft furniture drop shadow */}
          <filter id={F.furnitureShadow} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="3" stdDeviation="3"
              floodColor="rgba(40,16,4,0.30)" />
          </filter>

          {/* Subtle chair shadow */}
          <filter id={F.chairShadow} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="1.5" dy="2" stdDeviation="2"
              floodColor="rgba(40,16,4,0.25)" />
          </filter>

          {/* Window light gradient — warm amber from outside */}
          <linearGradient id="winLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={C.windowLight} stopOpacity="0.18" />
            <stop offset="100%" stopColor={C.windowLight} stopOpacity="0" />
          </linearGradient>

          {/* Floor gradient — slightly brighter near windows */}
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={C.floorLight}  stopOpacity="1" />
            <stop offset="45%"  stopColor={C.floorBase}   stopOpacity="1" />
            <stop offset="100%" stopColor={C.floorShadow} stopOpacity="1" />
          </linearGradient>

          {/* Counter top gradient */}
          <linearGradient id="counterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={C.counterLight}  />
            <stop offset="100%" stopColor={C.counterTop}    />
          </linearGradient>

          {/* Bar counter gradient */}
          <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor={C.counterTop}   />
            <stop offset="100%" stopColor={C.counterLight}  />
          </linearGradient>

          {/* Rug gradient */}
          <radialGradient id="rugGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor={C.rugBase}   stopOpacity="0.28" />
            <stop offset="100%" stopColor={C.rugBorder} stopOpacity="0.14" />
          </radialGradient>

          {/* Wall ambient shadow on floor edges */}
          <linearGradient id="wallShadowL" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="rgba(40,16,4,0.18)" />
            <stop offset="100%" stopColor="rgba(40,16,4,0)" />
          </linearGradient>
          <linearGradient id="wallShadowR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%"   stopColor="rgba(40,16,4,0.14)" />
            <stop offset="100%" stopColor="rgba(40,16,4,0)" />
          </linearGradient>
          <linearGradient id="wallShadowT" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="rgba(40,16,4,0.20)" />
            <stop offset="100%" stopColor="rgba(40,16,4,0)" />
          </linearGradient>
        </defs>

        {/* ════════════════════════════════════════════════════════════════
            LAYER 1 — FLOOR
        ════════════════════════════════════════════════════════════════ */}

        {/* Floor base with gradient */}
        <rect x="58" y="48" width="684" height="504"
          fill="url(#floorGrad)" />

        {/* Warm window light pool on floor near top wall */}
        <rect x="58" y="48" width="684" height="200"
          fill="url(#winLight)" />

        {/* Floor tile grid — stone/tile effect */}
        {/* Vertical grout */}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`vg${i}`}
            x1={62 + i * 56} y1="50" x2={62 + i * 56} y2="550"
            stroke={C.tileGrout} strokeWidth="0.5" opacity="0.4" />
        ))}
        {/* Horizontal grout */}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`hg${i}`}
            x1="60" y1={102 + i * 56} x2="740" y2={102 + i * 56}
            stroke={C.tileGrout} strokeWidth="0.5" opacity="0.4" />
        ))}

        {/* Subtle tile variation — alternating very slightly darker squares */}
        {Array.from({ length: 12 }, (_, col) =>
          Array.from({ length: 9 }, (_, row) => (
            (col + row) % 3 === 0 && (
              <rect key={`tv${col}-${row}`}
                x={62 + col*56 + 1} y={102 + row*56 + 1}
                width="54" height="54"
                fill={C.floorShadow} opacity="0.06" />
            )
          ))
        )}

        {/* Wall ambient shadows on floor edges */}
        <rect x="60" y="50" width="80" height="500"
          fill="url(#wallShadowL)" opacity="0.5" />
        <rect x="662" y="50" width="80" height="500"
          fill="url(#wallShadowR)" opacity="0.4" />
        <rect x="60" y="50" width="680" height="80"
          fill="url(#wallShadowT)" opacity="0.5" />

        {/* Area rug under group tables */}
        <rect x="150" y="218" width="472" height="236" rx="8"
          fill="url(#rugGrad)" />
        {/* Rug border pattern */}
        <rect x="155" y="223" width="462" height="226" rx="6"
          fill="none" stroke={C.rugBorder} strokeWidth="1.8" opacity="0.35" />
        <rect x="162" y="230" width="448" height="212" rx="5"
          fill="none" stroke={C.rugPattern} strokeWidth="0.8" opacity="0.25" />
        {/* Rug corner decorations */}
        {[[158,226],[594,226],[158,434],[594,434]].map(([rx,ry],i) => (
          <rect key={i} x={rx} y={ry} width="12" height="12"
            fill={C.rugBorder} opacity="0.25" rx="1" />
        ))}


        {/* ════════════════════════════════════════════════════════════════
            LAYER 2 — OUTER WALLS
        ════════════════════════════════════════════════════════════════ */}

        {/* Top wall */}
        <rect x="38" y="22" width="724" height="28" fill={C.wall} />
        {/* Bottom wall with entrance gap 318–412 */}
        <rect x="38" y="550" width="282" height="28" fill={C.wall} />
        <rect x="412" y="550" width="350" height="28" fill={C.wall} />
        {/* Left wall */}
        <rect x="38" y="22" width="22" height="556" fill={C.wall} />
        {/* Right wall */}
        <rect x="740" y="22" width="22" height="556" fill={C.wall} />

        {/* Inner wall moulding lines (architectural detail) */}
        <rect x="60" y="48" width="680" height="3" fill={C.wallLight} opacity="0.5" />
        <rect x="60" y="48" width="3"   height="502" fill={C.wallLight} opacity="0.5" />
        <rect x="737" y="48" width="3"  height="502" fill={C.wallLight} opacity="0.5" />
        {/* Baseboard — thin strip at bottom */}
        <rect x="60" y="547" width="260" height="3" fill={C.wallLight} opacity="0.4" />
        <rect x="412" y="547" width="328" height="3" fill={C.wallLight} opacity="0.4" />


        {/* ════════════════════════════════════════════════════════════════
            LAYER 3 — WINDOWS (top wall, above S01-S06)
        ════════════════════════════════════════════════════════════════ */}

        {/* Window ledge / bench — continuous along top wall */}
        <rect x="62" y="50" width="676" height="24"
          fill={C.woodMid} stroke={C.woodDark} strokeWidth="1" opacity="0.65" />
        {/* Ledge wood grain */}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`wg${i}`}
            x1={80 + i*86} y1="52" x2={80 + i*86} y2="72"
            stroke={C.woodGrain} strokeWidth="0.6" opacity="0.2" />
        ))}
        {/* Ledge highlight */}
        <rect x="62" y="50" width="676" height="6"
          fill={C.woodLight} opacity="0.3" />

        {/* Six window panes matching S01-S06 x-positions */}
        {[100, 200, 300, 400, 500, 625].map((wx, i) => (
          <g key={`win${i}`} aria-hidden="true">
            {/* Window frame recess */}
            <rect x={wx - 32} y="22" width="64" height="28"
              fill={C.wallInner} rx="1" />
            {/* Glass pane */}
            <rect x={wx - 28} y="24" width="56" height="24"
              fill={C.windowGlass} rx="1" opacity="0.85" />
            {/* Glass highlight */}
            <rect x={wx - 26} y="25" width="24" height="8"
              fill={C.windowGlassH} opacity="0.5" rx="1" />
            {/* Centre muntin */}
            <line x1={wx} y1="24" x2={wx} y2="48"
              stroke={C.windowFrame} strokeWidth="1.5" opacity="0.5" />
            {/* Horizontal muntin */}
            <line x1={wx-28} y1="36" x2={wx+28} y2="36"
              stroke={C.windowFrame} strokeWidth="1.2" opacity="0.4" />
            {/* Window sill */}
            <rect x={wx - 30} y="47" width="60" height="4"
              fill={C.woodDark} opacity="0.5" rx="1" />
          </g>
        ))}

        {/* Zone label — WINDOW SEATING */}
        <text x="400" y="41" fill={C.labelLight} fontSize="8.5"
          fontFamily="sans-serif" textAnchor="middle"
          letterSpacing="2.5" opacity="0.6">WINDOW SEATING</text>


        {/* ════════════════════════════════════════════════════════════════
            LAYER 4 — ENTRANCE
        ════════════════════════════════════════════════════════════════ */}

        {/* Floor transition strip at entrance */}
        <rect x="318" y="547" width="94" height="6"
          fill={C.woodMid} opacity="0.4" />

        {/* Door frame */}
        <rect x="315" y="540" width="102" height="12"
          fill={C.wallLight} opacity="0.5" />

        {/* Door panel (open inward, shown ajar) */}
        <rect x="318" y="510" width="92" height="38" rx="2"
          fill={C.doorPanel} stroke={C.doorFrame} strokeWidth="1.2" />
        {/* Door panel detail — raised centre panel */}
        <rect x="324" y="516" width="80" height="26" rx="1"
          fill="none" stroke={C.woodDark} strokeWidth="0.8" opacity="0.4" />
        {/* Door glass strip */}
        <rect x="344" y="518" width="40" height="20" rx="1"
          fill={C.doorGlass} opacity="0.5" />
        {/* Door swing arc */}
        <path d="M 318,510 A 90,90 0 0,0 318,544"
          fill="none" stroke={C.tileGrout} strokeWidth="0.8"
          strokeDasharray="4,4" opacity="0.4" />
        {/* Handle */}
        <ellipse cx="406" cy="529" rx="4" ry="6"
          fill={C.brass} stroke={C.brassShad} strokeWidth="0.8" />
        <ellipse cx="406" cy="527" rx="2.5" ry="2"
          fill={C.brassLight} opacity="0.7" />

        {/* Entry mat */}
        <rect x="324" y="514" width="80" height="22" rx="3"
          fill={C.rugBase} opacity="0.3" />
        <rect x="327" y="517" width="74" height="16" rx="2"
          fill="none" stroke={C.rugBorder} strokeWidth="0.8" opacity="0.4" />

        <text x="365" y="590" fill={C.label} fontSize="9"
          fontFamily="sans-serif" textAnchor="middle"
          letterSpacing="2" opacity="0.6">ENTRANCE</text>


        {/* ════════════════════════════════════════════════════════════════
            LAYER 5 — SERVICE COUNTER (top-left)
        ════════════════════════════════════════════════════════════════ */}

        {/* Counter shadow on floor */}
        <rect x="62" y="48" width="145" height="102"
          fill="rgba(40,16,4,0.18)" />

        {/* Main horizontal counter top */}
        <rect x="62" y="48" width="140" height="54" rx="2"
          fill="url(#counterGrad)" stroke={C.counterFace} strokeWidth="1.5" />
        {/* Counter edge highlight */}
        <rect x="63" y="49" width="138" height="6"
          fill={C.counterLight} opacity="0.4" rx="1" />
        {/* Counter front face */}
        <rect x="62" y="98" width="140" height="6"
          fill={C.counterFace} />

        {/* Return side counter */}
        <rect x="62" y="98" width="54" height="88" rx="2"
          fill="url(#counterGrad)" stroke={C.counterFace} strokeWidth="1.2" />
        {/* Front face line */}
        <rect x="112" y="98" width="5" height="88"
          fill={C.counterFace} />

        {/* ── Espresso machine ── */}
        {/* Machine body */}
        <rect x="70" y="54" width="54" height="40" rx="4"
          fill={C.machineDark} />
        {/* Machine top panel */}
        <rect x="72" y="56" width="50" height="16" rx="2"
          fill={C.machineMid} />
        {/* Control panel */}
        <rect x="73" y="57" width="28" height="11" rx="1"
          fill="#101828" />
        {/* Display */}
        <rect x="74" y="58" width="18" height="7" rx="0.5"
          fill="#0A3A2A" />
        <rect x="75" y="59" width="12" height="5"
          fill="#00C88060" opacity="0.6" rx="0.5" />
        {/* Button row */}
        {[104,110,116].map((bx,i) => (
          <circle key={i} cx={bx} cy="63" r="2.5"
            fill={C.machineLight} />
        ))}
        {/* Group heads — brass circles */}
        <ellipse cx="84" cy="78" rx="8" ry="6"
          fill={C.brass} stroke={C.brassShad} strokeWidth="0.8" />
        <ellipse cx="84" cy="77" rx="5" ry="3.5"
          fill={C.brassLight} opacity="0.5" />
        <ellipse cx="104" cy="78" rx="8" ry="6"
          fill={C.brass} stroke={C.brassShad} strokeWidth="0.8" />
        <ellipse cx="104" cy="77" rx="5" ry="3.5"
          fill={C.brassLight} opacity="0.5" />
        {/* Steam wands */}
        <line x1="116" y1="74" x2="120" y2="90"
          stroke={C.machineLight} strokeWidth="2" strokeLinecap="round" />
        <circle cx="120" cy="91" r="2.5" fill={C.machineLight} />
        {/* Machine side detail */}
        <rect x="120" y="62" width="4" height="28" rx="1"
          fill={C.machineLight} opacity="0.4" />

        {/* ── Display case (pastries) ── */}
        <rect x="130" y="52" width="68" height="44" rx="2"
          fill={C.glassCase} opacity="0.55" stroke={C.woodDark} strokeWidth="1" />
        {/* Glass highlight */}
        <rect x="131" y="53" width="66" height="12"
          fill={C.glassHighl} opacity="0.4" rx="1" />
        {/* Case items */}
        <ellipse cx="148" cy="74" rx="11" ry="8"
          fill="#C4855A" opacity="0.7" />
        <ellipse cx="148" cy="72" rx="8" ry="4"
          fill="#D4956A" opacity="0.5" />
        <ellipse cx="168" cy="73" rx="9" ry="7"
          fill="#B87050" opacity="0.65" />
        <ellipse cx="168" cy="71" rx="6" ry="3.5"
          fill="#C88060" opacity="0.4" />
        <ellipse cx="186" cy="74" rx="10" ry="7"
          fill="#C89060" opacity="0.6" />
        {/* Tongs */}
        <line x1="186" y1="58" x2="192" y2="68"
          stroke={C.machineLight} strokeWidth="1" opacity="0.6" />

        {/* Counter shelf behind — wall-mounted */}
        <WallShelf x="62" y="162" w="108" />

        {/* ORDER HERE label */}
        <text x="88" y="143" fill={C.labelLight} fontSize="7.5"
          fontFamily="sans-serif" textAnchor="middle"
          letterSpacing="0.5" opacity="0.65">ORDER HERE</text>


        {/* ════════════════════════════════════════════════════════════════
            LAYER 6 — BAR COUNTER (left wall, R01-R04)
        ════════════════════════════════════════════════════════════════ */}

        {/* Bar counter body shadow */}
        <rect x="62" y="192" width="62" height="318"
          fill="rgba(40,16,4,0.20)" rx="1" />

        {/* Bar counter */}
        <rect x="62" y="190" width="58" height="314" rx="2"
          fill="url(#barGrad)" stroke={C.counterFace} strokeWidth="1.2" />
        {/* Surface texture lines */}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`bl${i}`}
            x1="65" y1={214 + i * 60} x2="118" y2={214 + i * 60}
            stroke={C.woodDark} strokeWidth="0.6" opacity="0.25" />
        ))}
        {/* Front face */}
        <rect x="116" y="190" width="5" height="314"
          fill={C.counterFace} />
        {/* Counter top highlight */}
        <rect x="63" y="191" width="56" height="6"
          fill={C.counterLight} opacity="0.3" rx="1" />

        {/* Power outlets on front face */}
        {[238, 318, 398, 478].map((oy, i) => (
          <g key={`out${i}`} aria-hidden="true">
            <rect x="118" y={oy - 5} width="9" height="10" rx="1"
              fill="#D4C8A8" stroke={C.woodDark} strokeWidth="0.5" opacity="0.8" />
            <line x1="119" y1={oy} x2="126" y2={oy}
              stroke={C.woodDark} strokeWidth="0.5" opacity="0.4" />
          </g>
        ))}

        {/* Decorative bar stools (purely visual — real seat nodes at mapX=110) */}
        <BarStool x={138} y={200} />
        <BarStool x={138} y={300} />
        <BarStool x={138} y={400} />
        <BarStool x={138} y={490} />

        {/* Bar zone label */}
        <text x="88" y="348" fill={C.labelLight} fontSize="8.5"
          fontFamily="sans-serif" textAnchor="middle" letterSpacing="1.5"
          opacity="0.55" transform="rotate(-90,88,348)">BAR SEATING</text>


        {/* ════════════════════════════════════════════════════════════════
            LAYER 7 — WINDOW SEATING furniture (S01-S06, y≈90)
        ════════════════════════════════════════════════════════════════ */}

        {/* Individual chairs below each window seat position */}
        {[130, 230, 330, 430, 530, 660].map((sx, i) => (
          <Chair key={`wc${i}`} x={sx} y={122} rotation={0} size={20} />
        ))}


        {/* ════════════════════════════════════════════════════════════════
            LAYER 8 — GROUP / STUDY TABLES (G01-G04)
        ════════════════════════════════════════════════════════════════ */}

        {/* G01 round table + 4 chairs */}
        <g filter={`url(#${F.furnitureShadow})`}>
          <RoundTable x={200} y={270} r={36} />
        </g>
        <Chair x={200} y={224} rotation={0}   size={20} />
        <Chair x={246} y={270} rotation={90}  size={20} />
        <Chair x={200} y={316} rotation={180} size={20} />
        <Chair x={154} y={270} rotation={270} size={20} />

        {/* G02 round table + 4 chairs */}
        <g filter={`url(#${F.furnitureShadow})`}>
          <RoundTable x={400} y={270} r={36} />
        </g>
        <Chair x={400} y={224} rotation={0}   size={20} />
        <Chair x={446} y={270} rotation={90}  size={20} />
        <Chair x={400} y={316} rotation={180} size={20} />
        <Chair x={354} y={270} rotation={270} size={20} />

        {/* G03 round table + 4 chairs */}
        <g filter={`url(#${F.furnitureShadow})`}>
          <RoundTable x={600} y={270} r={36} />
        </g>
        <Chair x={600} y={224} rotation={0}   size={20} />
        <Chair x={646} y={270} rotation={90}  size={20} />
        <Chair x={600} y={316} rotation={180} size={20} />
        <Chair x={554} y={270} rotation={270} size={20} />

        {/* G04 communal table + 7 chairs */}
        <g filter={`url(#${F.furnitureShadow})`}>
          <RectTable x={400} y={395} w={168} h={62} rx={5} />
        </g>
        <Chair x={327} y={395} rotation={270} size={18} />
        <Chair x={360} y={369} rotation={0}   size={17} />
        <Chair x={398} y={369} rotation={0}   size={17} />
        <Chair x={436} y={369} rotation={0}   size={17} />
        <Chair x={360} y={421} rotation={180} size={17} />
        <Chair x={398} y={421} rotation={180} size={17} />
        <Chair x={436} y={421} rotation={180} size={17} />
        <Chair x={473} y={395} rotation={90}  size={18} />

        {/* Pendant lamps above tables */}
        <Lamp x={200} y={270} r={9} />
        <Lamp x={400} y={270} r={9} />
        <Lamp x={600} y={270} r={9} />
        <Lamp x={400} y={395} r={8} />

        {/* Zone label */}
        <text x="390" y="468" fill={C.labelLight} fontSize="9"
          fontFamily="sans-serif" textAnchor="middle"
          letterSpacing="2.5" opacity="0.55">GROUP TABLES</text>


        {/* ════════════════════════════════════════════════════════════════
            LAYER 9 — BOOTH SEATING (B01-B04, right wall)
        ════════════════════════════════════════════════════════════════ */}

        {/* Right wall panelling strip */}
        <rect x="736" y="50" width="5" height="500"
          fill={C.wallLight} opacity="0.3" />

        {/* B01 — booth at y=180 */}
        {/* Bench seat — against right wall, with upholstery detail */}
        <rect x="697" y="150" width="42" height="60" rx="4"
          fill={C.boothBase} stroke={C.boothShadow} strokeWidth="1" />
        <rect x="699" y="152" width="38" height="10"
          fill={C.boothHighlight} opacity="0.5" rx="2" />
        {/* Back cushion against wall */}
        <rect x="733" y="154" width="8" height="52" rx="3"
          fill={C.boothShadow} opacity="0.5" />
        <g filter={`url(#${F.furnitureShadow})`}>
          <RectTable x={672} y={180} w={30} h={40} rx={4} />
        </g>
        <Chair x={647} y={180} rotation={90} size={18} />

        {/* B02 — booth at y=360 */}
        <rect x="697" y="330" width="42" height="60" rx="4"
          fill={C.boothBase} stroke={C.boothShadow} strokeWidth="1" />
        <rect x="699" y="332" width="38" height="10"
          fill={C.boothHighlight} opacity="0.5" rx="2" />
        <rect x="733" y="334" width="8" height="52" rx="3"
          fill={C.boothShadow} opacity="0.5" />
        <g filter={`url(#${F.furnitureShadow})`}>
          <RectTable x={672} y={360} w={30} h={40} rx={4} />
        </g>
        <Chair x={647} y={360} rotation={90} size={18} />

        {/* B03 — booth at y=480 */}
        <rect x="697" y="450" width="42" height="60" rx="4"
          fill={C.boothBase} stroke={C.boothShadow} strokeWidth="1" />
        <rect x="699" y="452" width="38" height="10"
          fill={C.boothHighlight} opacity="0.5" rx="2" />
        <rect x="733" y="454" width="8" height="52" rx="3"
          fill={C.boothShadow} opacity="0.5" />
        <g filter={`url(#${F.furnitureShadow})`}>
          <RectTable x={672} y={480} w={30} h={40} rx={4} />
        </g>
        <Chair x={647} y={480} rotation={90} size={18} />

        {/* B04 — bench booth at x=570, y=480 (bottom wall area) */}
        <rect x="532" y="450" width="62" height="40" rx="4"
          fill={C.boothBase} stroke={C.boothShadow} strokeWidth="1" />
        <rect x="534" y="452" width="58" height="10"
          fill={C.boothHighlight} opacity="0.5" rx="2" />
        <rect x="536" y="486" width="56" height="7" rx="3"
          fill={C.boothShadow} opacity="0.5" />
        <g filter={`url(#${F.furnitureShadow})`}>
          <RectTable x={570} y={450} w={40} h={26} rx={4} />
        </g>
        <Chair x={570} y={425} rotation={0} size={18} />

        {/* Booth zone label */}
        <text x="705" y="558" fill={C.labelLight} fontSize="8.5"
          fontFamily="sans-serif" textAnchor="middle"
          letterSpacing="1.5" opacity="0.5">BOOTHS</text>


        {/* ════════════════════════════════════════════════════════════════
            LAYER 10 — PLANTS, SHELVING, DECOR
        ════════════════════════════════════════════════════════════════ */}

        {/* Corner plant BL — near entrance */}
        <Plant x={80}  y={514} r={18} />

        {/* Plant divider between bar and centre */}
        <Plant x={152} y={188} r={15} />

        {/* Corner plant TR */}
        <Plant x={718} y={82}  r={16} />

        {/* Small ledge plants between window seats */}
        <Plant x={278} y={66} r={9} />
        <Plant x={478} y={66} r={9} />

        {/* Right wall shelf between booths */}
        <WallShelf x={696} y={262} w={42} />

        {/* Bottom wall shelf — right side */}
        <WallShelf x={496} y={542} w={82} />

        {/* Pendant lamp near entrance area */}
        <Lamp x={365} y={490} r={8} />

        {/* Small items on service counter */}
        <circle cx={152} cy={70} r="4.5"
          fill={C.machineDetail} opacity="0.6" />
        <circle cx={164} cy={68} r="3.5"
          fill={C.potBase} opacity="0.5" />
        {/* Coffee grinder on side counter */}
        <rect x="68" y="106" width="18" height="22" rx="3"
          fill={C.machineDark} />
        <rect x="70" y="108" width="14" height="10" rx="2"
          fill={C.machineLight} opacity="0.4" />
        <circle cx="77" cy="122" r="5"
          fill={C.machineLight} opacity="0.5" />


        {/* ════════════════════════════════════════════════════════════════
            LAYER 11 — WALKWAY LINES (barely visible guides)
        ════════════════════════════════════════════════════════════════ */}

        <line x1="150" y1="192" x2="150" y2="548"
          stroke={C.tileGrout} strokeWidth="0.7"
          strokeDasharray="5,8" opacity="0.25" />
        <line x1="150" y1="148" x2="740" y2="148"
          stroke={C.tileGrout} strokeWidth="0.7"
          strokeDasharray="5,8" opacity="0.25" />


        {/* ════════════════════════════════════════════════════════════════
            LAYER 12 — INTERACTIVE SEAT NODES (always topmost)
        ════════════════════════════════════════════════════════════════ */}
        {seats.map(seat => (
          <Seat
            key={seat.id}
            seat={seat}
            isSelected={seat.id === selectedSeatId}
            isFilteredOut={filteredSeatIds !== null && !filteredSeatIds.includes(seat.id)}
            onSeatClick={onSeatClick}
            onUnavailableClick={onUnavailableClick}
          />
        ))}

      </svg>
    </div>
  )
}
