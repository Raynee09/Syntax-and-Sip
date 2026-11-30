import { useState } from 'react'
import { Link } from 'react-router-dom'
import { seats as allSeats } from '../../data/seats.js'
import { useSession } from '../../context/SessionContext.jsx'
import FilterBar from '../../components/FilterBar/FilterBar.jsx'
import SeatMap from '../../components/SeatMap/SeatMap.jsx'
import SeatDetails from '../../components/SeatDetails/SeatDetails.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import Button from '../../components/Button/Button.jsx'
import './Space.css'

// Duration options (hours)
const DURATIONS = [1, 2, 3, 4]

function applyFilters(filters) {
  if (filters.length === 0) return null
  return allSeats
    .filter(seat => {
      if (seat.availability !== 'available') return false
      if (filters.includes('power')       && !seat.hasPower)                return false
      if (filters.includes('quiet')       && seat.noiseLevel !== 'quiet')   return false
      if (filters.includes('fast-wifi')   && seat.wifiSpeed < 100)          return false
      if (filters.includes('window')      && !seat.naturalLighting)         return false
      if (filters.includes('group')       && seat.seatType !== 'group')     return false
      if (filters.includes('low-traffic') && seat.trafficLevel !== 'low')   return false
      return true
    })
    .map(s => s.id)
}

export default function Space() {
  const {
    selectedSeatId, selectSeat, cancelBooking,
    bookingDetails, saveBookingDetails,
    isSeatLocallyBooked, locallyBookedIds,
  } = useSession()

  const [activeFilters, setActiveFilters] = useState([])
  const [focusedSeat,   setFocusedSeat]   = useState(null)
  const [unavailableMsg, setUnavailableMsg] = useState('')

  // Booking form state
  const [showForm, setShowForm] = useState(false)
  const [pendingSeat, setPendingSeat] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', duration: 1 })
  const [formError, setFormError] = useState('')
  const [showSummary, setShowSummary] = useState(false)

  const filteredIds = applyFilters(activeFilters)
  const hasNoMatches = filteredIds !== null && filteredIds.length === 0

  // Merge static + locally-booked availability
  const seatsWithLocalState = allSeats.map(seat => ({
    ...seat,
    availability: locallyBookedIds.includes(seat.id) ? 'occupied' : seat.availability,
  }))

  const bookedSeat = selectedSeatId
    ? allSeats.find(s => s.id === selectedSeatId)
    : null

  function toggleFilter(key) {
    setActiveFilters(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    )
  }

  function handleSeatClick(seat) {
    // If this is the already-selected seat, open details
    if (seat.id === selectedSeatId) {
      setFocusedSeat(seat)
      return
    }
    setFocusedSeat(seat)
  }

  function handleUnavailableClick(seat) {
    setUnavailableMsg(`${seat.label} is unavailable.`)
    setTimeout(() => setUnavailableMsg(''), 2500)
  }

  function handleBook(seat) {
    // Open booking form for this seat
    setPendingSeat(seat)
    setForm({ name: '', phone: '', date: '', time: '', duration: 1 })
    setFormError('')
    setShowSummary(false)
    setShowForm(true)
    setFocusedSeat(null)
  }

  function handleFormChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleFormNext(e) {
    e.preventDefault()
    if (!form.name.trim())  { setFormError('Please enter your name.'); return }
    if (!form.phone.trim()) { setFormError('Please enter your phone number.'); return }
    if (!form.date)         { setFormError('Please select a date.'); return }
    if (!form.time)         { setFormError('Please select an arrival time.'); return }
    setFormError('')
    setShowSummary(true)
  }

  function handleConfirmBooking() {
    selectSeat(pendingSeat.id)
    saveBookingDetails({ ...form, duration: Number(form.duration) })
    setShowForm(false)
    setPendingSeat(null)
    setShowSummary(false)
  }

  function handleCancelForm() {
    setShowForm(false)
    setPendingSeat(null)
    setShowSummary(false)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <main className="space-page">
      <div className="space-page__header">
        <h1 className="space-page__heading">FIND YOUR SPACE</h1>
        <p className="space-page__intro">
          Every seat has live telemetry. Filter by what matters to you, then click to book.
        </p>
      </div>

      <div className="space-page__layout">
        <aside className="space-page__sidebar">
          <p className="space-page__filter-label">FILTER SEATS</p>
          <FilterBar
            activeFilters={activeFilters}
            onToggleFilter={toggleFilter}
            onClearFilters={() => setActiveFilters([])}
          />
          <div className="space-page__legend">
            <div className="legend-item"><span className="legend-dot legend-dot--available" />Available</div>
            <div className="legend-item"><span className="legend-dot legend-dot--selected"  />Your seat</div>
            <div className="legend-item"><span className="legend-dot legend-dot--reserved"  />Reserved</div>
            <div className="legend-item"><span className="legend-dot legend-dot--occupied"  />Occupied</div>
          </div>
        </aside>

        <div className="space-page__map-area">
          {unavailableMsg && (
            <p className="space-page__unavailable-msg" role="alert">{unavailableMsg}</p>
          )}
          <SeatMap
            seats={seatsWithLocalState}
            selectedSeatId={selectedSeatId}
            filteredSeatIds={filteredIds}
            onSeatClick={handleSeatClick}
            onUnavailableClick={handleUnavailableClick}
          />
          {hasNoMatches && (
            <EmptyState
              icon="☕"
              heading="No seats match your filters."
              message="Try removing a filter or exploring the full map."
              action={{ label: 'Clear all filters', onClick: () => setActiveFilters([]) }}
            />
          )}
        </div>

        {focusedSeat && !showForm && (
          <SeatDetails
            seat={focusedSeat}
            isCurrentlySelected={focusedSeat.id === selectedSeatId}
            onBook={handleBook}
            onClose={() => setFocusedSeat(null)}
          />
        )}
      </div>

      {/* ── Booking Form Modal ── */}
      {showForm && pendingSeat && (
        <div className="booking-overlay" role="dialog" aria-modal="true"
          aria-labelledby="booking-form-title">
          <div className="booking-modal">
            {!showSummary ? (
              <>
                <h2 className="booking-modal__title" id="booking-form-title">
                  Book {pendingSeat.label}
                </h2>
                <p className="booking-modal__sub">
                  {pendingSeat.seatType} · ₹{pendingSeat.pricePerHour}/hr
                </p>

                <form onSubmit={handleFormNext} className="booking-form" noValidate>
                  <div className="booking-form__row">
                    <label htmlFor="bf-name">Your Name</label>
                    <input id="bf-name" name="name" type="text"
                      value={form.name} onChange={handleFormChange}
                      placeholder="e.g. Priya Sharma" autoComplete="name" />
                  </div>
                  <div className="booking-form__row">
                    <label htmlFor="bf-phone">Phone Number</label>
                    <input id="bf-phone" name="phone" type="tel"
                      value={form.phone} onChange={handleFormChange}
                      placeholder="e.g. 9876543210" autoComplete="tel" />
                  </div>
                  <div className="booking-form__row">
                    <label htmlFor="bf-date">Date</label>
                    <input id="bf-date" name="date" type="date"
                      value={form.date} onChange={handleFormChange}
                      min={today} />
                  </div>
                  <div className="booking-form__row">
                    <label htmlFor="bf-time">Arrival Time</label>
                    <input id="bf-time" name="time" type="time"
                      value={form.time} onChange={handleFormChange} />
                  </div>
                  <div className="booking-form__row">
                    <label htmlFor="bf-duration">Session Duration</label>
                    <select id="bf-duration" name="duration"
                      value={form.duration} onChange={handleFormChange}>
                      {DURATIONS.map(h => (
                        <option key={h} value={h}>{h} hour{h > 1 ? 's' : ''} — ₹{pendingSeat.pricePerHour * h}</option>
                      ))}
                    </select>
                  </div>

                  {formError && <p className="booking-form__error">{formError}</p>}

                  <div className="booking-form__actions">
                    <Button variant="primary" type="submit">Review Booking →</Button>
                    <Button variant="ghost" onClick={handleCancelForm}>Cancel</Button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <h2 className="booking-modal__title" id="booking-form-title">
                  Confirm Your Booking
                </h2>
                <div className="booking-summary">
                  <div className="booking-summary__row">
                    <span>Name</span>
                    <span>{form.name}</span>
                  </div>
                  <div className="booking-summary__row">
                    <span>Phone</span>
                    <span>{form.phone}</span>
                  </div>
                  <div className="booking-summary__row">
                    <span>Seat</span>
                    <span>{pendingSeat.label}</span>
                  </div>
                  <div className="booking-summary__row">
                    <span>Type</span>
                    <span style={{ textTransform: 'capitalize' }}>{pendingSeat.seatType}</span>
                  </div>
                  <div className="booking-summary__row">
                    <span>Date</span>
                    <span>{form.date}</span>
                  </div>
                  <div className="booking-summary__row">
                    <span>Arrival</span>
                    <span>{form.time}</span>
                  </div>
                  <div className="booking-summary__row">
                    <span>Duration</span>
                    <span>{form.duration} hr{form.duration > 1 ? 's' : ''}</span>
                  </div>
                  <div className="booking-summary__row booking-summary__row--total">
                    <span>Seat Charge</span>
                    <span>₹{pendingSeat.pricePerHour * form.duration}</span>
                  </div>
                </div>
                <div className="booking-form__actions">
                  <Button variant="primary" onClick={handleConfirmBooking}>Confirm Booking</Button>
                  <Button variant="ghost" onClick={() => setShowSummary(false)}>← Edit</Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Booked seat bar ── */}
      {bookedSeat && bookingDetails && (
        <div className="space-page__session-bar" role="status">
          <span>
            <strong>{bookingDetails.name}</strong> · {bookedSeat.label} ·{' '}
            {bookingDetails.date} at {bookingDetails.time} ·{' '}
            {bookingDetails.duration}hr · ₹{bookedSeat.pricePerHour * bookingDetails.duration}
          </span>
          <div className="space-page__session-bar-actions">
            <Link to="/checkout" className="space-page__session-bar-link">Checkout →</Link>
            <button className="space-page__session-bar-cancel" onClick={cancelBooking}>
              Cancel Booking
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
