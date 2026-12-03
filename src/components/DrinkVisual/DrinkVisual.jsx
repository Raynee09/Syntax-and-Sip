import './DrinkVisual.css'

/* ─────────────────────────────────────────────────────────────────────────
   DrinkVisual — Premium watercolour-style editorial glass illustration.

   Modelled on the reference: tall clear glass, visible liquid layers,
   realistic ingredient separation, watercolour ink washes and splatter.

   ViewBox: 0 0 240 340
   Glass occupies x 48–192, y 60–300 (tall tapered glass).
   Toppings stack above y 60.
   ───────────────────────────────────────────────────────────────────────── */

// ── Base drink liquid definitions ──────────────────────────────────────────
const BASE = {
  espresso:   { top: '#2C1208', mid: '#3A1A0A', bot: '#1E0C06', name: 'Espresso',  isIced: false },
  latte:      { top: '#C89060', mid: '#A87040', bot: '#7A4820', name: 'Latte',     isIced: false },
  'cold-brew':{ top: '#3A1E0E', mid: '#2A1408', bot: '#180A04', name: 'Cold Brew', isIced: true  },
  americano:  { top: '#5A3018', mid: '#401A0A', bot: '#2E1006', name: 'Americano', isIced: false },
  matcha:     { top: '#7A9C50', mid: '#5A7C38', bot: '#3A5820', name: 'Matcha',    isIced: false },
}

// ── Milk appearance ────────────────────────────────────────────────────────
const MILK = {
  none:   null,
  whole:  { color: '#EDE8E0', opacity: 0.72, label: 'Whole Milk' },
  oat:    { color: '#DDD0B4', opacity: 0.68, label: 'Oat Milk'   },
  almond: { color: '#E8DCCC', opacity: 0.65, label: 'Almond Milk'},
  soy:    { color: '#EAE2CC', opacity: 0.62, label: 'Soy Milk'   },
}

// ── Helper: watercolour splatter dots ──────────────────────────────────────
function Splatter({ cx, cy, color, count = 8, maxR = 28, seed = 1 }) {
  // Deterministic pseudo-random positions from seed
  const dots = []
  let s = seed
  function rng() { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff }
  for (let i = 0; i < count; i++) {
    const angle = rng() * Math.PI * 2
    const dist  = rng() * maxR + 4
    const r     = rng() * 3.5 + 0.8
    const op    = rng() * 0.35 + 0.12
    dots.push({ x: cx + Math.cos(angle) * dist, y: cy + Math.sin(angle) * dist, r, op })
  }
  return (
    <g aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={color} opacity={d.op} />
      ))}
    </g>
  )
}

// ── Watercolour wash blob ──────────────────────────────────────────────────
function WashBlob({ cx, cy, rx, ry, color, opacity = 0.18 }) {
  return (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry}
      fill={color} opacity={opacity}
      style={{ filter: 'blur(6px)' }} />
  )
}

// ── Realistic whipped cream ────────────────────────────────────────────────
function WhippedCream({ cx = 120, topY = 60 }) {
  return (
    <g aria-hidden="true">
      {/* Base mound */}
      <ellipse cx={cx} cy={topY + 18} rx={54} ry={20}
        fill="#F8F4EC" opacity="0.97" />
      {/* Swirl layers from bottom to top */}
      <path d={`M ${cx-50},${topY+18} Q ${cx-35},${topY+6} ${cx},${topY+10} Q ${cx+35},${topY+6} ${cx+50},${topY+18}`}
        fill="#FFFFFF" opacity="0.60" />
      <path d={`M ${cx-42},${topY+10} Q ${cx-24},${topY-4} ${cx},${topY+2} Q ${cx+24},${topY-4} ${cx+42},${topY+10}`}
        fill="#FAF7F0" opacity="0.75" />
      <path d={`M ${cx-32},${topY+2} Q ${cx-16},${topY-14} ${cx},${topY-8} Q ${cx+16},${topY-14} ${cx+32},${topY+2}`}
        fill="#FFFFFF" opacity="0.80" />
      {/* Peak */}
      <ellipse cx={cx} cy={topY - 10} rx={16} ry={12}
        fill="#FFFFFF" opacity="0.92" />
      <ellipse cx={cx} cy={topY - 18} rx={8} ry={8}
        fill="#FFFFFF" opacity="0.98" />
      <ellipse cx={cx} cy={topY - 24} rx={4} ry={5}
        fill="#FFFFFF" />
      {/* Soft shadow on cream base */}
      <ellipse cx={cx + 8} cy={topY + 22} rx={46} ry={8}
        fill="#C8B090" opacity="0.14" />
    </g>
  )
}

// ── Oat foam ──────────────────────────────────────────────────────────────
function OatFoam({ cx = 120, topY = 60, glassW = 144 }) {
  const r = glassW / 2 - 4
  return (
    <g aria-hidden="true">
      <ellipse cx={cx} cy={topY + 8} rx={r} ry={12}
        fill="#E8D8A8" opacity="0.88" />
      <ellipse cx={cx} cy={topY + 6} rx={r - 4} ry={8}
        fill="#F0E4B8" opacity="0.70" />
      {/* Foam bubbles */}
      {[cx-30, cx-14, cx+2, cx+18, cx+34].map((x, i) => (
        <circle key={i} cx={x} cy={topY + 7} r={5}
          fill="#F8F0D0" opacity="0.55" />
      ))}
      <ellipse cx={cx - 10} cy={topY + 4} rx={16} ry={5}
        fill="#FFFFFF" opacity="0.30" />
    </g>
  )
}

// ── Caramel drizzle ───────────────────────────────────────────────────────
function CaramelDrizzle({ cx = 120, liquidTop }) {
  return (
    <g aria-hidden="true" clipPath="url(#dv-glass-clip)">
      {/* Thick drizzle sweeping down */}
      <path d={`M ${cx - 36},${liquidTop + 4} C ${cx - 20},${liquidTop + 22} ${cx + 10},${liquidTop + 10} ${cx + 38},${liquidTop + 28}`}
        stroke="#C47820" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.90" />
      <path d={`M ${cx - 20},${liquidTop + 2} C ${cx},${liquidTop + 18} ${cx + 20},${liquidTop + 8} ${cx + 36},${liquidTop + 20}`}
        stroke="#D4882A" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.70" />
      {/* Drizzle pool at bottom of glass */}
      <ellipse cx={cx} cy={286} rx={48} ry={6}
        fill="#C47820" opacity="0.28" />
    </g>
  )
}

// ── Main component ─────────────────────────────────────────────────────────
export default function DrinkVisual({ draft }) {
  if (!draft) return null

  const base   = BASE[draft.baseId] || BASE.latte
  const milk   = MILK[draft.milkId] || null
  const isIced = base.isIced

  const hasSyrupVanilla  = draft.syrupIds.includes('vanilla')
  const hasSyrupCaramel  = draft.syrupIds.includes('caramel')
  const hasSyrupHazelnut = draft.syrupIds.includes('hazelnut')
  const hasSyrupCinnamon = draft.syrupIds.includes('cinnamon')

  const hasWhip      = draft.extraIds.includes('whip')
  const hasOatFoam   = draft.extraIds.includes('oat-foam')
  const hasExtraShot = draft.extraIds.includes('extra-shot')
  const hasProtein   = draft.extraIds.includes('protein')

  const sweetnessLevel = { none: 0, light: 1, medium: 2, sweet: 3 }[draft.sweetnessId] || 0

  // Glass geometry
  const glassLeft  = 48
  const glassRight = 192
  const glassTop   = 68   // rim of the glass
  const glassBot   = 300  // bottom of the glass
  const glassCX    = 120
  const glassW     = glassRight - glassLeft  // 144

  // Liquid top (where the top surface sits inside glass)
  const hasToppers  = hasWhip || hasOatFoam
  const liquidTop   = glassTop + 8   // liquid starts just below rim

  // Gradient IDs
  const gradBase    = 'dv-base-grad'
  const gradMilk    = 'dv-milk-grad'
  const gradGlass   = 'dv-glass-grad'
  const gradGlassH  = 'dv-glass-highlight'

  return (
    <div className="drink-visual" aria-label={`${base.name} illustration`}>
      <svg
        viewBox="0 0 240 340"
        className="drink-visual__svg"
        aria-hidden="true"
        role="img"
      >
        {/* ── DEFS ── */}
        <defs>
          {/* Clip everything to the glass interior */}
          <clipPath id="dv-glass-clip">
            {/* Slightly inset from glass walls */}
            <path d={`M ${glassLeft + 4},${glassTop} L ${glassLeft + 2},${glassBot - 10} Q ${glassCX},${glassBot + 4} ${glassRight - 2},${glassBot - 10} L ${glassRight - 4},${glassTop} Z`} />
          </clipPath>

          {/* Base liquid gradient — dark bottom, lighter top */}
          <linearGradient id={gradBase} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={base.top} />
            <stop offset="55%"  stopColor={base.mid} />
            <stop offset="100%" stopColor={base.bot} />
          </linearGradient>

          {/* Milk gradient — slight opacity fade in */}
          <linearGradient id={gradMilk} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={milk?.color || '#FFF'} stopOpacity="0.85" />
            <stop offset="100%" stopColor={milk?.color || '#FFF'} stopOpacity="0.30" />
          </linearGradient>

          {/* Glass body gradient — simulates transparent glass with refraction */}
          <linearGradient id={gradGlass} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="rgba(220,210,195,0.45)" />
            <stop offset="12%"  stopColor="rgba(240,232,220,0.08)" />
            <stop offset="85%"  stopColor="rgba(240,232,220,0.06)" />
            <stop offset="100%" stopColor="rgba(200,185,165,0.40)" />
          </linearGradient>

          {/* Glass internal highlight band */}
          <linearGradient id={gradGlassH} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="rgba(255,252,245,0)" />
            <stop offset="45%"  stopColor="rgba(255,252,245,0.28)" />
            <stop offset="55%"  stopColor="rgba(255,252,245,0.28)" />
            <stop offset="100%" stopColor="rgba(255,252,245,0)" />
          </linearGradient>

          {/* Matcha swirl gradient */}
          <radialGradient id="dv-matcha-swirl" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#8BB860" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#5A7C38" stopOpacity="0.1" />
          </radialGradient>

          {/* Ice cube face */}
          <linearGradient id="dv-ice-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="rgba(220,240,255,0.80)" />
            <stop offset="100%" stopColor="rgba(180,215,240,0.45)" />
          </linearGradient>

          {/* Watercolour wash background */}
          <filter id="dv-blur-soft">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* ════════════════════════════════════════════════════════════
            BACKGROUND — watercolour wash blobs behind the glass
        ════════════════════════════════════════════════════════════ */}
        <WashBlob cx={105} cy={220} rx={72} ry={58} color={base.mid}   opacity={0.12} />
        <WashBlob cx={132} cy={240} rx={48} ry={38} color={base.top}   opacity={0.10} />
        {hasSyrupCaramel && (
          <WashBlob cx={96} cy={250} rx={40} ry={30} color="#C47820" opacity={0.09} />
        )}
        {base.baseId === 'matcha' || draft.baseId === 'matcha' ? (
          <WashBlob cx={118} cy={225} rx={55} ry={42} color="#6A8C48" opacity={0.11} />
        ) : null}

        {/* Splatter marks around the glass — watercolour character */}
        <Splatter cx={80}  cy={280} color={base.mid} count={10} maxR={32} seed={42} />
        <Splatter cx={160} cy={240} color={base.top} count={7}  maxR={24} seed={17} />
        {hasSyrupCaramel && (
          <Splatter cx={72} cy={200} color="#C47820" count={6} maxR={20} seed={91} />
        )}


        {/* ════════════════════════════════════════════════════════════
            GLASS OUTER SHAPE (behind liquid — gives glass base colour)
        ════════════════════════════════════════════════════════════ */}
        <path
          d={`M ${glassLeft},${glassTop} L ${glassLeft - 2},${glassBot - 8} Q ${glassCX},${glassBot + 8} ${glassRight + 2},${glassBot - 8} L ${glassRight},${glassTop} Z`}
          fill="rgba(230,218,200,0.18)"
          stroke="none"
        />


        {/* ════════════════════════════════════════════════════════════
            LIQUID LAYERS — clipped inside the glass
        ════════════════════════════════════════════════════════════ */}
        <g clipPath="url(#dv-glass-clip)">

          {/* ── Base liquid fill ── */}
          <rect
            x={glassLeft} y={liquidTop}
            width={glassW} height={glassBot - liquidTop + 10}
            fill={`url(#${gradBase})`}
            style={{ transition: 'fill 0.4s ease' }}
          />

          {/* ── Matcha swirl pattern ── */}
          {draft.baseId === 'matcha' && (
            <>
              <ellipse cx={glassCX} cy={liquidTop + 22} rx={42} ry={16}
                fill="url(#dv-matcha-swirl)" opacity="0.70" />
              <ellipse cx={glassCX - 10} cy={liquidTop + 40} rx={30} ry={12}
                fill="#8BB860" opacity="0.28" />
              <path d={`M ${glassLeft + 10},${liquidTop + 30} Q ${glassCX},${liquidTop + 15} ${glassRight - 10},${liquidTop + 30} Q ${glassCX + 15},${liquidTop + 50} ${glassLeft + 15},${liquidTop + 48}`}
                fill="rgba(96,138,58,0.22)" />
            </>
          )}

          {/* ── Extra espresso shot — dark bottom layer ── */}
          {hasExtraShot && (
            <rect
              x={glassLeft} y={glassBot - 50}
              width={glassW} height={55}
              fill="rgba(20,6,2,0.55)"
              style={{ transition: 'opacity 0.3s ease' }}
            />
          )}

          {/* ── Milk layer — pours from side, blends into base ── */}
          {milk && (
            <>
              {/* Main milk body — upper portion of glass */}
              <rect
                x={glassLeft} y={liquidTop}
                width={glassW} height={milk.id === 'none' ? 0 : 70}
                fill={milk.color}
                opacity={milk.opacity * 0.65}
                style={{ transition: 'fill 0.35s ease, opacity 0.35s ease' }}
              />
              {/* Milk meeting base liquid — natural blended edge */}
              <ellipse
                cx={glassCX} cy={liquidTop + 70}
                rx={glassW / 2 - 2} ry={14}
                fill={milk.color}
                opacity={milk.opacity * 0.80}
                style={{ transition: 'fill 0.35s ease' }}
              />
              {/* Creamy swirl at milk/coffee interface */}
              <path
                d={`M ${glassLeft + 10},${liquidTop + 60} Q ${glassCX - 20},${liquidTop + 50} ${glassCX},${liquidTop + 56} Q ${glassCX + 20},${liquidTop + 50} ${glassRight - 10},${liquidTop + 60}`}
                fill={milk.color}
                opacity={milk.opacity * 0.55}
              />
            </>
          )}

          {/* ── Latte/americano art swirl ── */}
          {(draft.baseId === 'latte' || draft.baseId === 'americano') && milk && (
            <path
              d={`M ${glassCX - 32},${liquidTop + 20} Q ${glassCX},${liquidTop + 8} ${glassCX + 32},${liquidTop + 20} Q ${glassCX + 15},${liquidTop + 36} ${glassCX - 15},${liquidTop + 34} Q ${glassCX - 28},${liquidTop + 25} ${glassCX - 32},${liquidTop + 20}`}
              fill={milk.color}
              opacity="0.38"
            />
          )}

          {/* ── Vanilla syrup — pale cream swirl ── */}
          {hasSyrupVanilla && (
            <path
              d={`M ${glassLeft + 14},${liquidTop + 50} Q ${glassCX - 10},${liquidTop + 30} ${glassCX + 10},${liquidTop + 44} Q ${glassCX + 30},${liquidTop + 56} ${glassRight - 14},${liquidTop + 44}`}
              fill="rgba(248,238,218,0.55)"
              style={{ transition: 'opacity 0.3s ease' }}
            />
          )}

          {/* ── Hazelnut — warm amber swirl ── */}
          {hasSyrupHazelnut && (
            <path
              d={`M ${glassLeft + 18},${liquidTop + 58} Q ${glassCX - 15},${liquidTop + 40} ${glassCX + 5},${liquidTop + 52} Q ${glassCX + 25},${liquidTop + 62} ${glassRight - 20},${liquidTop + 54}`}
              fill="rgba(148,86,38,0.42)"
              style={{ transition: 'opacity 0.3s ease' }}
            />
          )}

          {/* ── Ice cubes (cold brew + iced drinks) ── */}
          {isIced && (
            <>
              {[
                { x: 60,  y: 185, w: 32, h: 28 },
                { x: 100, y: 198, w: 36, h: 26 },
                { x: 142, y: 180, w: 30, h: 30 },
                { x: 70,  y: 220, w: 28, h: 24 },
                { x: 118, y: 228, w: 34, h: 24 },
                { x: 76,  y: 254, w: 26, h: 22 },
                { x: 134, y: 258, w: 28, h: 20 },
              ].map((ice, i) => (
                <g key={i} style={{ transition: 'opacity 0.3s ease' }}>
                  {/* Ice cube face */}
                  <rect x={ice.x} y={ice.y} width={ice.w} height={ice.h} rx="4"
                    fill="url(#dv-ice-grad)" />
                  {/* Top face highlight */}
                  <line x1={ice.x + 3} y1={ice.y + 3} x2={ice.x + ice.w - 4} y2={ice.y + 3}
                    stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Left edge highlight */}
                  <line x1={ice.x + 3} y1={ice.y + 4} x2={ice.x + 3} y2={ice.y + ice.h - 4}
                    stroke="rgba(255,255,255,0.45)" strokeWidth="1" strokeLinecap="round" />
                  {/* Ice refraction crack */}
                  <path
                    d={`M ${ice.x + ice.w * 0.3},${ice.y + 5} L ${ice.x + ice.w * 0.5},${ice.y + ice.h * 0.5} L ${ice.x + ice.w * 0.7},${ice.y + ice.h - 5}`}
                    stroke="rgba(200,228,248,0.40)" strokeWidth="0.8" fill="none"
                  />
                </g>
              ))}
              {/* Straw */}
              <rect x="148" y="50" width="5" height="200" rx="2.5"
                fill="rgba(140,195,230,0.70)"
                stroke="rgba(100,165,210,0.50)" strokeWidth="0.8" />
              {/* Straw highlight */}
              <rect x="149" y="52" width="1.5" height="195" rx="0.8"
                fill="rgba(255,255,255,0.40)" />
            </>
          )}

          {/* ── Protein powder scatter ── */}
          {hasProtein && (
            <g style={{ transition: 'opacity 0.3s ease' }}>
              {[
                [82,  liquidTop + 10], [100, liquidTop + 7],  [118, liquidTop + 12],
                [92,  liquidTop + 22], [110, liquidTop + 25], [76,  liquidTop + 28],
                [130, liquidTop + 18],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="2.5"
                  fill="rgba(220,195,160,0.60)" />
              ))}
            </g>
          )}

          {/* ── Cinnamon dusting ── */}
          {hasSyrupCinnamon && (
            <g style={{ transition: 'opacity 0.3s ease' }}>
              {[
                [78,  liquidTop + 8],  [92,  liquidTop + 12], [108, liquidTop + 7],
                [124, liquidTop + 11], [84,  liquidTop + 20], [100, liquidTop + 24],
                [116, liquidTop + 19], [70,  liquidTop + 15], [134, liquidTop + 16],
                [88,  liquidTop + 30], [112, liquidTop + 28],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 1.8 : 1.2}
                  fill="#8A3808" opacity="0.60" />
              ))}
            </g>
          )}

          {/* ── Sweetness crystals ── */}
          {sweetnessLevel >= 2 && (
            <g style={{ transition: 'opacity 0.3s ease' }}>
              {(sweetnessLevel === 2
                ? [[88, liquidTop + 9], [103, liquidTop + 6], [118, liquidTop + 11]]
                : [[82, liquidTop + 7], [96, liquidTop + 4], [112, liquidTop + 8],
                   [90, liquidTop + 18], [107, liquidTop + 21], [74, liquidTop + 14], [128, liquidTop + 15]]
              ).map(([cx, cy], i) => (
                <g key={i}>
                  <polygon
                    points={`${cx},${cy - 4} ${cx + 3.5},${cy + 2.5} ${cx - 3.5},${cy + 2.5}`}
                    fill="rgba(255,248,205,0.82)"
                  />
                  <polygon
                    points={`${cx},${cy + 4} ${cx + 3.5},${cy - 2.5} ${cx - 3.5},${cy - 2.5}`}
                    fill="rgba(255,245,185,0.65)"
                  />
                </g>
              ))}
            </g>
          )}

          {/* ── Caramel drizzle inside glass ── */}
          {hasSyrupCaramel && (
            <CaramelDrizzle cx={glassCX} liquidTop={liquidTop} />
          )}

          {/* ── Liquid surface sheen ── */}
          <ellipse cx={glassCX} cy={liquidTop + 4} rx={glassW / 2 - 6} ry={9}
            fill="rgba(255,250,240,0.14)" />

        </g>{/* end glass clip */}


        {/* ════════════════════════════════════════════════════════════
            TOPPINGS — above the glass rim
        ════════════════════════════════════════════════════════════ */}

        {/* Oat foam (only if no whip) */}
        {hasOatFoam && !hasWhip && (
          <OatFoam cx={glassCX} topY={glassTop} glassW={glassW} />
        )}

        {/* Whipped cream */}
        {hasWhip && (
          <WhippedCream cx={glassCX} topY={glassTop - 10} />
        )}

        {/* Caramel drizzle over whipped cream */}
        {hasSyrupCaramel && hasWhip && (
          <g style={{ transition: 'opacity 0.3s ease' }}>
            <path
              d={`M ${glassCX - 28},${glassTop - 20} Q ${glassCX},${glassTop - 8} ${glassCX + 28},${glassTop - 20}`}
              stroke="#C47820" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.88"
            />
            <path
              d={`M ${glassCX - 20},${glassTop - 28} Q ${glassCX + 10},${glassTop - 16} ${glassCX + 30},${glassTop - 10}`}
              stroke="#D4882A" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.70"
            />
          </g>
        )}

        {/* Straw for iced/cold brew only — rendered above clip group */}
        {!isIced && draft.baseId !== 'cold-brew' && (
          /* Cup/glass has no straw for hot drinks — intentional */
          null
        )}


        {/* ════════════════════════════════════════════════════════════
            GLASS OVERLAY — transparent glass walls, rim, base
            Rendered on top of liquid so glass looks real
        ════════════════════════════════════════════════════════════ */}

        {/* Glass outer walls — very subtle fill for glass presence */}
        <path
          d={`M ${glassLeft},${glassTop} L ${glassLeft - 2},${glassBot - 8} Q ${glassCX},${glassBot + 8} ${glassRight + 2},${glassBot - 8} L ${glassRight},${glassTop} Z`}
          fill={`url(#${gradGlass})`}
        />

        {/* Glass body highlight — central light band */}
        <path
          d={`M ${glassLeft},${glassTop} L ${glassLeft - 2},${glassBot - 8} Q ${glassCX},${glassBot + 8} ${glassRight + 2},${glassBot - 8} L ${glassRight},${glassTop} Z`}
          fill={`url(#${gradGlassH})`}
        />

        {/* Left edge highlight strip */}
        <path
          d={`M ${glassLeft + 6},${glassTop + 6} L ${glassLeft + 4},${glassBot - 24}`}
          stroke="rgba(255,252,246,0.55)" strokeWidth="4" strokeLinecap="round"
        />
        {/* Secondary left highlight */}
        <path
          d={`M ${glassLeft + 11},${glassTop + 10} L ${glassLeft + 10},${glassBot - 40}`}
          stroke="rgba(255,252,246,0.25)" strokeWidth="2" strokeLinecap="round"
        />
        {/* Right edge shadow strip */}
        <path
          d={`M ${glassRight - 6},${glassTop + 6} L ${glassRight - 4},${glassBot - 24}`}
          stroke="rgba(190,170,145,0.35)" strokeWidth="3" strokeLinecap="round"
        />

        {/* Glass rim — top ellipse */}
        <ellipse cx={glassCX} cy={glassTop} rx={glassW / 2} ry={9}
          fill="rgba(230,218,200,0.25)"
          stroke="rgba(200,185,165,0.70)" strokeWidth="1.8"
        />
        {/* Rim inner shadow */}
        <ellipse cx={glassCX} cy={glassTop + 1} rx={glassW / 2 - 4} ry={6}
          fill="rgba(190,170,145,0.18)"
        />
        {/* Rim highlight */}
        <path
          d={`M ${glassCX - 32},${glassTop - 4} Q ${glassCX},${glassTop - 8} ${glassCX + 32},${glassTop - 4}`}
          stroke="rgba(255,252,246,0.60)" strokeWidth="1.5" fill="none" strokeLinecap="round"
        />

        {/* Glass bottom ellipse */}
        <ellipse cx={glassCX} cy={glassBot - 2} rx={glassW / 2 - 4} ry={10}
          fill="rgba(200,185,160,0.30)"
          stroke="rgba(190,170,145,0.55)" strokeWidth="1.5"
        />
        {/* Bottom glass thickness */}
        <ellipse cx={glassCX} cy={glassBot + 4} rx={glassW / 2 - 10} ry={6}
          fill="rgba(210,195,175,0.40)"
        />


        {/* ════════════════════════════════════════════════════════════
            DRINK LABEL — small editorial text below glass
        ════════════════════════════════════════════════════════════ */}
        <text
          x={glassCX} y="326"
          textAnchor="middle"
          fill="rgba(90,55,28,0.70)"
          fontSize="12"
          fontFamily="'Fredoka', sans-serif"
          fontWeight="600"
          letterSpacing="2.5"
        >
          {base.name.toUpperCase()}
        </text>

      </svg>
    </div>
  )
}
