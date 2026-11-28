import { useSession } from '../../context/SessionContext.jsx'
import { calculateDrinkMetrics, getDrinkLabel } from '../../context/calculations.js'
import FuelBuilder from '../../components/FuelBuilder/FuelBuilder.jsx'
import Button from '../../components/Button/Button.jsx'
import './Fuel.css'

export default function Fuel() {
  const {
    cart, confirmedDrink, confirmDrink,
    removeFromCart, updateCartQty, clearCart,
  } = useSession()

  // Cart total
  const cartTotal = cart.reduce((sum, item) => {
    const m = calculateDrinkMetrics(item.drinkConfig)
    return sum + m.price * item.quantity
  }, 0)

  return (
    <main className="fuel-page">
      <div className="fuel-page__header">
        <h1 className="fuel-page__heading">BUILD YOUR SIP</h1>
        <p className="fuel-page__intro">
          Customise your drink, then add it to your order. Add multiple items for the whole session.
        </p>
      </div>

      {/* ── Builder ── */}
      <div className="fuel-page__builder">
        <FuelBuilder
          confirmedDrink={confirmedDrink}
          onConfirm={confirmDrink}
        />
      </div>

      {/* ── Cart ── */}
      {cart.length > 0 && (
        <div className="fuel-cart">
          <div className="fuel-cart__header">
            <h2 className="fuel-cart__title">Your Order</h2>
            <button className="fuel-cart__clear" onClick={clearCart}>Clear all</button>
          </div>

          <div className="fuel-cart__list">
            {cart.map((item, idx) => {
              const m = calculateDrinkMetrics(item.drinkConfig)
              return (
                <div key={item.id} className="fuel-cart__item">
                  <div className="fuel-cart__item-name">
                    {getDrinkLabel(item.drinkConfig)}
                  </div>
                  <div className="fuel-cart__item-price">
                    ₹{m.price} each
                  </div>
                  <div className="fuel-cart__item-qty">
                    <button
                      className="fuel-cart__qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => updateCartQty(item.id, item.quantity - 1)}
                    >−</button>
                    <span>{item.quantity}</span>
                    <button
                      className="fuel-cart__qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => updateCartQty(item.id, item.quantity + 1)}
                    >+</button>
                  </div>
                  <div className="fuel-cart__item-subtotal">
                    ₹{m.price * item.quantity}
                  </div>
                  <button
                    className="fuel-cart__remove"
                    aria-label={`Remove ${getDrinkLabel(item.drinkConfig)}`}
                    onClick={() => removeFromCart(item.id)}
                  >✕</button>
                </div>
              )
            })}
          </div>

          <div className="fuel-cart__footer">
            <div className="fuel-cart__total">
              <span>Drink Total</span>
              <span className="fuel-cart__total-amt">₹{cartTotal}</span>
            </div>
            <Button as="link" to="/checkout" variant="primary">Go to Checkout →</Button>
          </div>
        </div>
      )}

      {cart.length === 0 && (
        <p className="fuel-page__empty-hint">
          Build a drink above and click <strong>Add to Order</strong> to start your tab.
        </p>
      )}
    </main>
  )
}
