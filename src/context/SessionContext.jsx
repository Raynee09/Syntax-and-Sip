import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { exampleSessions } from '../data/squad.js'

const SessionContext = createContext(null)

// Generate a short booking reference
function generateRef() {
  return 'SS-' + Math.random().toString(36).toUpperCase().slice(2, 7)
}

export function SessionProvider({ children }) {
  // Core session state — all persisted in localStorage
  const [selectedSeatId,  setSelectedSeatId]  = useLocalStorage('syntaxsip_seat',    null)
  const [bookingDetails,  setBookingDetails]   = useLocalStorage('syntaxsip_booking', null)
  const [cart,            setCart]             = useLocalStorage('syntaxsip_cart',    [])
  const [squad,           setSquad]            = useLocalStorage('syntaxsip_squad',   null)
  // Locally booked seat IDs — seats booked in this session (not from static data)
  const [locallyBookedIds, setLocallyBookedIds] = useLocalStorage('syntaxsip_booked_ids', [])
  // Confirmed booking receipt
  const [receipt,         setReceipt]          = useLocalStorage('syntaxsip_receipt', null)

  // ── Seat ──────────────────────────────────────────────────────────────────
  function selectSeat(seatId) {
    setSelectedSeatId(seatId)
  }

  function clearSeat() {
    setSelectedSeatId(null)
    setBookingDetails(null)
  }

  function isSeatLocallyBooked(seatId) {
    return locallyBookedIds.includes(seatId)
  }

  // ── Booking details (attached to the selected seat) ───────────────────────
  // details = { name, phone, date, time, duration }   duration in hours (number)
  function saveBookingDetails(details) {
    setBookingDetails(details)
    // Mark seat as locally booked so the map shows it as unavailable
    if (selectedSeatId && !locallyBookedIds.includes(selectedSeatId)) {
      setLocallyBookedIds([...locallyBookedIds, selectedSeatId])
    }
  }

  function cancelBooking() {
    // Release the seat from locally booked list
    if (selectedSeatId) {
      setLocallyBookedIds(locallyBookedIds.filter(id => id !== selectedSeatId))
    }
    setSelectedSeatId(null)
    setBookingDetails(null)
  }

  // ── Drink cart ────────────────────────────────────────────────────────────
  // Each cart item: { id, drinkConfig, quantity }
  // id is a unique string per item (baseId + timestamp)

  function addToCart(drinkConfig) {
    const item = {
      id: drinkConfig.baseId + '_' + Date.now(),
      drinkConfig,
      quantity: 1,
    }
    setCart([...cart, item])
  }

  function removeFromCart(itemId) {
    setCart(cart.filter(item => item.id !== itemId))
  }

  function updateCartQty(itemId, qty) {
    if (qty <= 0) {
      removeFromCart(itemId)
      return
    }
    setCart(cart.map(item => item.id === itemId ? { ...item, quantity: qty } : item))
  }

  function clearCart() {
    setCart([])
  }

  // Legacy compat — keep single confirmedDrink for FuelBuilder component
  // We read the first cart item as "confirmedDrink" for the existing builder
  const confirmedDrink = cart.length > 0 ? cart[0].drinkConfig : null

  function confirmDrink(drinkConfig) {
    // Add to cart if cart is empty, otherwise replace first item
    if (cart.length === 0) {
      addToCart(drinkConfig)
    } else {
      const updated = [...cart]
      updated[0] = { ...updated[0], drinkConfig }
      setCart(updated)
    }
  }

  function clearDrink() {
    clearCart()
  }

  // ── Squad ─────────────────────────────────────────────────────────────────
  function createSession(name) {
    setSquad({
      sessionName: name || 'My Squad',
      members: [],
      splitMode: 'order',
      customAmounts: {},
    })
  }

  function joinSession(name) {
    const match = exampleSessions.find(
      s => s.sessionName.toLowerCase() === (name || '').toLowerCase()
    )
    if (match) {
      setSquad({ ...match })
    } else {
      createSession(name)
    }
  }

  function addMember(memberName) {
    if (!squad) return
    const newMember = {
      id: Date.now().toString(),
      name: memberName || 'New Member',
      drinkConfig: null,
      seatId: null,
    }
    setSquad({ ...squad, members: [...squad.members, newMember] })
  }

  function removeMember(memberId) {
    if (!squad) return
    const updated = squad.members.filter(m => m.id !== memberId)
    const newCustomAmounts = { ...squad.customAmounts }
    delete newCustomAmounts[memberId]
    setSquad({ ...squad, members: updated, customAmounts: newCustomAmounts })
  }

  function updateMemberName(memberId, name) {
    if (!squad) return
    setSquad({
      ...squad,
      members: squad.members.map(m => m.id === memberId ? { ...m, name } : m),
    })
  }

  function updateMemberDrink(memberId, drinkConfig) {
    if (!squad) return
    setSquad({
      ...squad,
      members: squad.members.map(m => m.id === memberId ? { ...m, drinkConfig } : m),
    })
  }

  function updateMemberSeat(memberId, seatId) {
    if (!squad) return
    setSquad({
      ...squad,
      members: squad.members.map(m => m.id === memberId ? { ...m, seatId } : m),
    })
  }

  function setSplitMode(mode) {
    if (!squad) return
    setSquad({ ...squad, splitMode: mode })
  }

  function setCustomAmount(memberId, amount) {
    if (!squad) return
    setSquad({
      ...squad,
      customAmounts: { ...squad.customAmounts, [memberId]: Number(amount) || 0 },
    })
  }

  function clearSquad() {
    setSquad(null)
  }

  // ── Confirm session → produce receipt, clear session data ─────────────────
  function confirmSession() {
    const ref = generateRef()
    const newReceipt = {
      ref,
      bookingDetails,
      selectedSeatId,
      cart: [...cart],
      squad: squad ? { ...squad } : null,
      timestamp: new Date().toISOString(),
    }
    setReceipt(newReceipt)
    // Clear session (keep receipt)
    setSelectedSeatId(null)
    setBookingDetails(null)
    setCart([])
    setSquad(null)
    // Keep locallyBookedIds so the seat shows booked on the map
    return ref
  }

  function clearReceipt() {
    setReceipt(null)
    setLocallyBookedIds([])
  }

  const value = {
    // Seat
    selectedSeatId, selectSeat, clearSeat, cancelBooking,
    isSeatLocallyBooked, locallyBookedIds,
    // Booking form
    bookingDetails, saveBookingDetails,
    // Cart
    cart, addToCart, removeFromCart, updateCartQty, clearCart,
    // Legacy compat for FuelBuilder
    confirmedDrink, confirmDrink, clearDrink,
    // Squad
    squad, createSession, joinSession,
    addMember, removeMember, updateMemberName,
    updateMemberDrink, updateMemberSeat,
    setSplitMode, setCustomAmount, clearSquad,
    // Confirm
    confirmSession,
    // Receipt
    receipt, clearReceipt,
  }

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside SessionProvider')
  return ctx
}
