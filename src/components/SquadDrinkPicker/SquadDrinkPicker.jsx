import { useState } from 'react'
import { drinks } from '../../data/drinks.js'
import { milkOptions, sweetnessOptions, syrupOptions, extraOptions } from '../../data/ingredients.js'
import { calculateDrinkMetrics, getDrinkLabel } from '../../context/calculations.js'
import IngredientOption from '../IngredientOption/IngredientOption.jsx'
import Button from '../Button/Button.jsx'
import './SquadDrinkPicker.css'

const DEFAULT_CONFIG = {
  baseId: 'espresso',
  milkId: 'none',
  sweetnessId: 'none',
  syrupIds: [],
  extraIds: [],
}

/**
 * SquadDrinkPicker
 * A modal overlay that lets a squad member customise their drink.
 * Uses the same IngredientOption chips as FuelBuilder.
 * Saves only to that member; never touches the personal Fuel cart.
 *
 * Props:
 *   memberName   : string — displayed in the modal heading
 *   initialConfig: drinkConfig | null — existing drink to edit (or null for new)
 *   onSave       : (drinkConfig) => void
 *   onCancel     : () => void
 */
export default function SquadDrinkPicker({ memberName, initialConfig, onSave, onCancel }) {
  const [draft, setDraft] = useState(initialConfig || DEFAULT_CONFIG)

  const metrics = calculateDrinkMetrics(draft)
  const base    = drinks.find(d => d.id === draft.baseId) || drinks[0]

  function setBase(id)      { setDraft(d => ({ ...d, baseId: id })) }
  function setMilk(id)      { setDraft(d => ({ ...d, milkId: id })) }
  function setSweetness(id) { setDraft(d => ({ ...d, sweetnessId: id })) }
  function toggleSyrup(id)  { setDraft(d => ({ ...d, syrupIds: d.syrupIds.includes(id) ? d.syrupIds.filter(s => s !== id) : [...d.syrupIds, id] })) }
  function toggleExtra(id)  { setDraft(d => ({ ...d, extraIds: d.extraIds.includes(id) ? d.extraIds.filter(e => e !== id) : [...d.extraIds, id] })) }

  return (
    <div className="sdp-overlay" role="dialog" aria-modal="true" aria-labelledby="sdp-title">
      <div className="sdp-modal">

        {/* Header */}
        <div className="sdp-header">
          <div>
            <h2 className="sdp-title" id="sdp-title">Build {memberName}'s Drink</h2>
            <p className="sdp-subtitle">
              {getDrinkLabel(draft)} · <strong>₹{metrics.price}</strong>
            </p>
          </div>
          <button className="sdp-close" onClick={onCancel} aria-label="Cancel">✕</button>
        </div>

        {/* Controls */}
        <div className="sdp-controls">

          <section className="sdp-section">
            <p className="sdp-section-label">BASE</p>
            <div className="sdp-chip-row">
              {drinks.map(d => (
                <IngredientOption
                  key={d.id}
                  label={d.name}
                  isSelected={draft.baseId === d.id}
                  onClick={() => setBase(d.id)}
                  size="chip"
                />
              ))}
            </div>
          </section>

          <section className="sdp-section">
            <p className="sdp-section-label">MILK</p>
            <div className="sdp-chip-row">
              {milkOptions.map(m => (
                <IngredientOption
                  key={m.id}
                  label={m.label}
                  isSelected={draft.milkId === m.id}
                  onClick={() => setMilk(m.id)}
                  size="chip"
                />
              ))}
            </div>
          </section>

          <section className="sdp-section">
            <p className="sdp-section-label">SWEETNESS</p>
            <div className="sdp-chip-row">
              {sweetnessOptions.map(s => (
                <IngredientOption
                  key={s.id}
                  label={s.label}
                  isSelected={draft.sweetnessId === s.id}
                  onClick={() => setSweetness(s.id)}
                  size="chip"
                />
              ))}
            </div>
          </section>

          <section className="sdp-section">
            <p className="sdp-section-label">SYRUPS</p>
            <div className="sdp-chip-row">
              {syrupOptions.map(s => (
                <IngredientOption
                  key={s.id}
                  label={s.label}
                  isSelected={draft.syrupIds.includes(s.id)}
                  onClick={() => toggleSyrup(s.id)}
                  size="chip"
                />
              ))}
            </div>
          </section>

          <section className="sdp-section">
            <p className="sdp-section-label">EXTRAS</p>
            <div className="sdp-chip-row">
              {extraOptions.map(e => (
                <IngredientOption
                  key={e.id}
                  label={e.label}
                  isSelected={draft.extraIds.includes(e.id)}
                  onClick={() => toggleExtra(e.id)}
                  size="chip"
                />
              ))}
            </div>
          </section>
        </div>

        {/* Price bar + actions */}
        <div className="sdp-footer">
          <div className="sdp-price-summary">
            <span className="sdp-price-label">Total</span>
            <span className="sdp-price-amount">₹{metrics.price}</span>
          </div>
          <div className="sdp-actions">
            <Button variant="primary" onClick={() => onSave(draft)}>Save Drink</Button>
            <Button variant="ghost" onClick={onCancel}>Cancel</Button>
          </div>
        </div>

      </div>
    </div>
  )
}
