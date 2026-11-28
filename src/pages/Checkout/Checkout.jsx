import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSession } from '../../context/SessionContext.jsx'
import { seats } from '../../data/seats.js'
import {
  calculateDrinkMetrics, getDrinkLabel,
  calculateGroupTotal, calculateSplitAmounts,
} from '../../context/calculations.js'
import Button from '../../components/Button/Button.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import './Checkout.css'

const SPLIT_LABELS = { order: 'By Order', equal: 'Equal Split', custom: 'Custom Split' }

export default function Checkout() {
  const {
    selectedSeatId, bookingDetails,
    cart, squad, receipt,
    confirmSession, clearReceipt,
  } = useSession()

  // ── Derive data ────────────────────────────────────────────────────────────
  const seat = selectedSeatId ? seats.find(s => s.id === selectedSeatId) : null
  const hours = bookingDetails?.duration ?? 1
  const seatCharge = seat ? seat.pricePerHour * hours : 0

  const cartTotal = cart.reduce((sum, item) => {
    return sum + calculateDrinkMetrics(item.drinkConfig).price * item.quantity
  }, 0)

  const members = squad?.members || []
  const groupTotal = calculateGroupTotal(members)
  const splitAmounts = squad
    ? calculateSplitAmounts(members, groupTotal, squad.splitMode, squad.customAmounts)
    : {}

  const isSquad = squad && members.length > 0

  let finalTotal = 0
  if (isSquad) {
    finalTotal = groupTotal + seatCharge + cartTotal
  } else {
    finalTotal = seatCharge + cartTotal
  }

  const hasAnything = seat || cart.length > 0 || isSquad

  // ── Success / receipt screen ──────────────────────────────────────────────
  if (receipt) {
    const r = receipt
    const rSeat = r.selectedSeatId ? seats.find(s => s.id === r.selectedSeatId) : null
    const rHours = r.bookingDetails?.duration ?? 1
    const rSeatCharge = rSeat ? rSeat.pricePerHour * rHours : 0
    const rCartTotal = (r.cart || []).reduce((sum, item) => {
      return sum + calculateDrinkMetrics(item.drinkConfig).price * item.quantity
    }, 0)
    const rMembers = r.squad?.members || []
    const rGroupTotal = calculateGroupTotal(rMembers)
    const rSplitAmounts = r.squad
      ? calculateSplitAmounts(rMembers, rGroupTotal, r.squad.splitMode, r.squad.customAmounts || {})
      : {}
    const rIsSquad = r.squad && rMembers.length > 0
    const rTotal = rIsSquad ? rGroupTotal + rSeatCharge + rCartTotal : rSeatCharge + rCartTotal

    return (
      <main className="checkout-page">
        <div className="receipt">
          {/* Header */}
          <div className="receipt__header">
            <p className="receipt__cafe">☕ SYNTAX &amp; SIP</p>
            <h1 className="receipt__confirmed">Booking Confirmed!</h1>
            <p className="receipt__message">
              Your booking is confirmed! Simply visit the café counter to complete your payment.
            </p>
          </div>

          {/* Reference */}
          <div className="receipt__ref-block">
            <span className="receipt__ref-label">Booking Reference</span>
            <span className="receipt__ref-code">{r.ref}</span>
          </div>

          {/* Customer / Group */}
          {r.bookingDetails && (
            <div className="receipt__section">
              <h2 className="receipt__section-title">
                {rIsSquad ? 'Group Details' : 'Customer Details'}
              </h2>
              <div className="receipt__rows">
                <div className="receipt__row">
                  <span>Name</span>
                  <span>{r.bookingDetails.name}</span>
                </div>
                <div className="receipt__row">
                  <span>Phone</span>
                  <span>{r.bookingDetails.phone}</span>
                </div>
                {rIsSquad && (
                  <div className="receipt__row">
                    <span>Group</span>
                    <span>{r.squad.sessionName}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Seat */}
          {rSeat && (
            <div className="receipt__section">
              <h2 className="receipt__section-title">Seat Details</h2>
              <div className="receipt__rows">
                <div className="receipt__row">
                  <span>Seat</span>
                  <span>{rSeat.label}</span>
                </div>
                <div className="receipt__row">
                  <span>Type</span>
                  <span style={{ textTransform: 'capitalize' }}>{rSeat.seatType}</span>
                </div>
                {r.bookingDetails && (
                  <>
                    <div className="receipt__row">
                      <span>Date</span>
                      <span>{r.bookingDetails.date}</span>
                    </div>
                    <div className="receipt__row">
                      <span>Arrival</span>
                      <span>{r.bookingDetails.time}</span>
                    </div>
                    <div className="receipt__row">
                      <span>Duration</span>
                      <span>{rHours} hr{rHours > 1 ? 's' : ''}</span>
                    </div>
                  </>
                )}
                <div className="receipt__row receipt__row--subtotal">
                  <span>Seat Charge</span>
                  <span>₹{rSeatCharge}</span>
                </div>
              </div>
            </div>
          )}

          {/* Drinks */}
          {r.cart && r.cart.length > 0 && (
            <div className="receipt__section">
              <h2 className="receipt__section-title">Drink Orders</h2>
              <div className="receipt__rows">
                {r.cart.map(item => {
                  const m = calculateDrinkMetrics(item.drinkConfig)
                  return (
                    <div key={item.id} className="receipt__row">
                      <span>{getDrinkLabel(item.drinkConfig)} × {item.quantity}</span>
                      <span>₹{m.price * item.quantity}</span>
                    </div>
                  )
                })}
                <div className="receipt__row receipt__row--subtotal">
                  <span>Drinks Subtotal</span>
                  <span>₹{rCartTotal}</span>
                </div>
              </div>
            </div>
          )}

          {/* Squad members */}
          {rIsSquad && (
            <div className="receipt__section">
              <h2 className="receipt__section-title">Squad Bill</h2>
              <p className="receipt__split-mode">Split: {SPLIT_LABELS[r.squad.splitMode]}</p>
              <div className="receipt__rows">
                {rMembers.map(m => (
                  <div key={m.id} className="receipt__row">
                    <span>{m.name} — {getDrinkLabel(m.drinkConfig)}</span>
                    <span>₹{rSplitAmounts[m.id] ?? 0}</span>
                  </div>
                ))}
                <div className="receipt__row receipt__row--subtotal">
                  <span>Group Total</span>
                  <span>₹{rGroupTotal}</span>
                </div>
              </div>
            </div>
          )}

          {/* Final total */}
          <div className="receipt__total-block">
            <div className="receipt__total-row">
              <span>TOTAL PAYABLE</span>
              <span className="receipt__total-amt">₹{rTotal}</span>
            </div>
            <div className="receipt__payment-status">
              <span className="receipt__status-badge">UNPAID</span>
              <span className="receipt__payment-method">Pay at Café Counter</span>
            </div>
          </div>

          {/* Actions */}
          <div className="receipt__actions">
            <Button variant="primary" onClick={clearReceipt}>Start New Booking</Button>
            <Button as="link" to="/" variant="ghost">Back to Home</Button>
          </div>

          <p className="receipt__footer-note">
            Booking ref: <strong>{r.ref}</strong> · {new Date(r.timestamp).toLocaleString()}
          </p>
        </div>
      </main>
    )
  }

  // ── Empty state ────────────────────────────────────────────────────────────
  if (!hasAnything) {
    return (
      <main className="checkout-page">
        <div className="checkout-page__header">
          <h1 className="checkout-page__heading">YOUR SESSION</h1>
        </div>
        <EmptyState
          icon="☕"
          heading="Nothing here yet."
          message="Book a seat, build your sip, or start a squad to begin."
          action={null}
        />
        <div className="checkout-empty-actions">
          <Button as="link" to="/space" variant="secondary">Find a seat →</Button>
          <Button as="link" to="/fuel"  variant="secondary">Build your sip →</Button>
          <Button as="link" to="/squad" variant="secondary">Start a squad →</Button>
        </div>
      </main>
    )
  }

  // ── Summary ────────────────────────────────────────────────────────────────
  return (
    <main className="checkout-page">
      <div className="checkout-page__header">
        <h1 className="checkout-page__heading">YOUR SESSION</h1>
      </div>

      <div className="checkout-page__layout">
        <div className="checkout-page__blocks">

          {/* Seat block */}
          <div className="checkout-block">
            <div className="checkout-block__head">
              <h2 className="checkout-block__title">Seat</h2>
              <Link to="/space" className="checkout-block__edit">Edit →</Link>
            </div>
            {seat && bookingDetails ? (
              <div className="checkout-block__content">
                <p className="checkout-block__main">{seat.label}</p>
                <div className="checkout-block__details">
                  <span>{bookingDetails.name}</span>
                  <span>{bookingDetails.date} at {bookingDetails.time}</span>
                  <span style={{ textTransform: 'capitalize' }}>{seat.seatType} · {hours}hr{hours > 1 ? 's' : ''}</span>
                  <span className="checkout-block__charge">₹{seatCharge}</span>
                </div>
              </div>
            ) : seat ? (
              <div className="checkout-block__content">
                <p className="checkout-block__main">{seat.label}</p>
                <p className="checkout-block__sub">
                  Complete booking form on the{' '}
                  <Link to="/space" className="checkout-block__link">Space page →</Link>
                </p>
              </div>
            ) : (
              <p className="checkout-block__empty">
                No seat selected.{' '}
                <Link to="/space" className="checkout-block__link">Choose one →</Link>
              </p>
            )}
          </div>

          {/* Drinks block */}
          <div className="checkout-block">
            <div className="checkout-block__head">
              <h2 className="checkout-block__title">Drinks</h2>
              <Link to="/fuel" className="checkout-block__edit">Edit →</Link>
            </div>
            {cart.length > 0 ? (
              <div className="checkout-block__content">
                {cart.map(item => {
                  const m = calculateDrinkMetrics(item.drinkConfig)
                  return (
                    <div key={item.id} className="checkout-drink-row">
                      <span>{getDrinkLabel(item.drinkConfig)} × {item.quantity}</span>
                      <span>₹{m.price * item.quantity}</span>
                    </div>
                  )
                })}
                <div className="checkout-drink-row checkout-drink-row--total">
                  <span>Drinks subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
              </div>
            ) : (
              <p className="checkout-block__empty">
                No drinks added.{' '}
                <Link to="/fuel" className="checkout-block__link">Build one →</Link>
              </p>
            )}
          </div>

          {/* Squad block */}
          {isSquad && (
            <div className="checkout-block">
              <div className="checkout-block__head">
                <h2 className="checkout-block__title">Squad — {squad.sessionName}</h2>
                <Link to="/squad" className="checkout-block__edit">Edit →</Link>
              </div>
              <div className="checkout-block__content">
                <p className="checkout-block__sub" style={{ marginBottom: 'var(--space-sm)' }}>
                  Split: <strong>{SPLIT_LABELS[squad.splitMode]}</strong>
                </p>
                {members.map(m => (
                  <div key={m.id} className="checkout-squad-row">
                    <span className="checkout-squad-row__name">{m.name}</span>
                    <span className="checkout-squad-row__drink">{getDrinkLabel(m.drinkConfig)}</span>
                    <span className="checkout-squad-row__amount">₹{splitAmounts[m.id] ?? 0}</span>
                  </div>
                ))}
                <div className="checkout-drink-row checkout-drink-row--total">
                  <span>Group total</span>
                  <span>₹{groupTotal}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar — total + confirm */}
        <div className="checkout-page__sidebar">
          <div className="checkout-total">
            <div className="checkout-total__breakdown">
              {seatCharge > 0 && (
                <div className="checkout-total__line">
                  <span>Seat ({hours}hr)</span>
                  <span>₹{seatCharge}</span>
                </div>
              )}
              {cartTotal > 0 && (
                <div className="checkout-total__line">
                  <span>Drinks</span>
                  <span>₹{cartTotal}</span>
                </div>
              )}
              {isSquad && groupTotal > 0 && (
                <div className="checkout-total__line">
                  <span>Squad drinks</span>
                  <span>₹{groupTotal}</span>
                </div>
              )}
            </div>
            <div className="checkout-total__final">
              <span className="checkout-total__label">TOTAL</span>
              <span className="checkout-total__amount">₹{finalTotal}</span>
            </div>
          </div>

          <div className="checkout-pay-info">
            <span className="checkout-pay-info__badge">PAY AT COUNTER</span>
            <p className="checkout-pay-info__note">
              Visit the café counter after arriving to complete payment.
            </p>
          </div>

          <Button
            variant="primary"
            onClick={confirmSession}
          >
            Confirm Booking
          </Button>
        </div>
      </div>
    </main>
  )
}
