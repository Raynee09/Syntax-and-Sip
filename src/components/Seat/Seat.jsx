import './Seat.css'

/*
  Seat visual states — colours chosen to contrast clearly over the
  warm floor/furniture tones while fitting the Syntax & Sip palette.
*/
const STATE_STYLES = {
  available:      { fill: '#D1B39C', inner: '#E8CEAA', stroke: '#5A2E12', opacity: 1,    cursor: 'pointer'     },
  selected:       { fill: '#7A8C4F', inner: '#9AAF5F', stroke: '#1D0804', opacity: 1,    cursor: 'pointer'     },
  reserved:       { fill: '#926347', inner: '#A87A58', stroke: '#6B3A1F', opacity: 0.60, cursor: 'not-allowed' },
  occupied:       { fill: '#2A1208', inner: '#3A1A0A', stroke: '#1D0804', opacity: 0.65, cursor: 'not-allowed' },
  'filtered-out': { fill: '#D4C4A8', inner: '#D4C4A8', stroke: '#C4B090', opacity: 0.20, cursor: 'default'     },
}

export default function Seat({ seat, isSelected, isFilteredOut, onSeatClick, onUnavailableClick }) {
  const { id, label, availability, seatType, mapX, mapY } = seat

  let visualState = availability
  if (isSelected)      visualState = 'selected'
  else if (isFilteredOut) visualState = 'filtered-out'

  const s        = STATE_STYLES[visualState] || STATE_STYLES.available
  const isDisabled = availability === 'reserved' || availability === 'occupied'

  function handleClick() {
    if (isDisabled) {
      onUnavailableClick?.(seat)
    } else if (!isFilteredOut) {
      onSeatClick?.(seat)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  const ariaLabel = `${label} — ${seatType}, ${isSelected ? 'your selection' : availability}`

  // Marker radius — group/booth seats slightly larger
  const isLarge = seatType === 'group' || seatType === 'booth'
  const r = isLarge ? 15 : 12

  return (
    <g
      className={`seat seat--${visualState}`}
      role="button"
      tabIndex={isDisabled || isFilteredOut ? -1 : 0}
      aria-label={ariaLabel}
      aria-disabled={isDisabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{ cursor: s.cursor }}
    >
      <title>{ariaLabel}</title>

      {/* Generous transparent hit-area for easy touch */}
      <circle cx={mapX} cy={mapY} r={r + 7}
        fill="transparent" stroke="none" />

      {/* Soft drop shadow */}
      {visualState !== 'filtered-out' && (
        <circle cx={mapX + 1.5} cy={mapY + 2} r={r}
          fill="rgba(29,8,4,0.22)" />
      )}

      {/* Outer ring */}
      <circle cx={mapX} cy={mapY} r={r}
        fill={s.fill}
        stroke={s.stroke}
        strokeWidth="1.8"
        opacity={s.opacity}
      />

      {/* Inner highlight circle — gives dimensional depth */}
      <circle cx={mapX} cy={mapY} r={r * 0.58}
        fill={s.inner}
        opacity={s.opacity * 0.75}
      />

      {/* Glossy highlight spot (top-left) */}
      {visualState !== 'filtered-out' && visualState !== 'occupied' && (
        <ellipse
          cx={mapX - r * 0.28} cy={mapY - r * 0.28}
          rx={r * 0.26} ry={r * 0.18}
          fill="rgba(255,255,255,0.28)"
          opacity={s.opacity}
          transform={`rotate(-35,${mapX},${mapY})`}
        />
      )}

      {/* Power indicator — small green dot, top-right */}
      {seat.hasPower && visualState !== 'filtered-out' && (
        <circle
          cx={mapX + r * 0.68} cy={mapY - r * 0.68} r="3.5"
          fill="#7A8C4F"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1"
          opacity={s.opacity}
          aria-hidden="true"
        />
      )}

      {/* Short seat ID below marker */}
      {visualState !== 'filtered-out' && (
        <text
          x={mapX} y={mapY + r + 10}
          textAnchor="middle"
          fill={s.stroke}
          fontSize="8"
          fontFamily="sans-serif"
          fontWeight="600"
          letterSpacing="0.5"
          opacity={Math.min(s.opacity, 0.65)}
          aria-hidden="true"
        >
          {id}
        </text>
      )}
    </g>
  )
}
