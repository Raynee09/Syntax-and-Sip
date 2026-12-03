import { useState } from 'react'
import { milkOptions, sweetnessOptions, syrupOptions, extraOptions } from '../../data/ingredients.js'
import { calculateDrinkMetrics, getDrinkLabel } from '../../context/calculations.js'
import SquadDrinkPicker from '../SquadDrinkPicker/SquadDrinkPicker.jsx'
import './SquadMember.css'

/** Build a readable customisation summary: "Oat Milk · Medium · Caramel · Whipped Cream" */
function getCustomSummary(config) {
  if (!config) return null
  const parts = []

  const milk = milkOptions.find(o => o.id === config.milkId)
  if (milk && milk.id !== 'none') parts.push(milk.label)

  const sweet = sweetnessOptions.find(o => o.id === config.sweetnessId)
  if (sweet && sweet.id !== 'none') parts.push(sweet.label)

  ;(config.syrupIds || []).forEach(id => {
    const s = syrupOptions.find(o => o.id === id)
    if (s) parts.push(s.label)
  })

  ;(config.extraIds || []).forEach(id => {
    const e = extraOptions.find(o => o.id === id)
    if (e) parts.push(e.label)
  })

  return parts.length > 0 ? parts.join(' · ') : null
}

export default function SquadMember({ member, onRemove, onUpdateName, onUpdateDrink }) {
  const [editingName, setEditingName] = useState(false)
  const [nameVal,     setNameVal]     = useState(member.name)
  const [pickerOpen,  setPickerOpen]  = useState(false)

  const metrics      = member.drinkConfig ? calculateDrinkMetrics(member.drinkConfig) : null
  const customSummary = getCustomSummary(member.drinkConfig)

  function handleNameBlur() {
    setEditingName(false)
    const trimmed = nameVal.trim()
    if (trimmed && trimmed !== member.name) onUpdateName(member.id, trimmed)
    else setNameVal(member.name)
  }

  function handleSaveDrink(drinkConfig) {
    onUpdateDrink(member.id, drinkConfig)
    setPickerOpen(false)
  }

  function handleRemoveDrink(e) {
    e.stopPropagation()
    onUpdateDrink(member.id, null)
  }

  // Two-letter initials for avatar
  const initials = member.name
    .split(' ')
    .map(w => w[0] || '')
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <>
      <div className="squad-member">

        {/* ── Avatar + name ── */}
        <div className="squad-member__identity">
          <div className="squad-member__avatar" aria-hidden="true">{initials}</div>
          <div className="squad-member__name-wrap">
            {editingName ? (
              <input
                className="squad-member__name-input"
                value={nameVal}
                onChange={e => setNameVal(e.target.value)}
                onBlur={handleNameBlur}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleNameBlur()
                  if (e.key === 'Escape') { setNameVal(member.name); setEditingName(false) }
                }}
                autoFocus
                aria-label="Edit member name"
              />
            ) : (
              <button
                type="button"
                className="squad-member__name"
                onClick={() => setEditingName(true)}
                aria-label={`Edit name: ${member.name}`}
              >
                {member.name}
              </button>
            )}
          </div>
        </div>

        {/* ── Drink info ── */}
        <div className="squad-member__drink">
          {member.drinkConfig ? (
            <>
              <span className="squad-member__drink-name">
                {getDrinkLabel(member.drinkConfig)}
              </span>
              {customSummary && (
                <span className="squad-member__drink-custom">{customSummary}</span>
              )}
            </>
          ) : (
            <span className="squad-member__drink-empty">No drink selected</span>
          )}
        </div>

        {/* ── Price + action buttons ── */}
        <div className="squad-member__right">
          <span className="squad-member__price">
            {metrics ? `₹${metrics.price}` : '—'}
          </span>
          <div className="squad-member__actions">
            <button
              type="button"
              className="squad-member__action-btn squad-member__action-btn--edit"
              onClick={() => setPickerOpen(true)}
              aria-label={`${member.drinkConfig ? 'Edit' : 'Add'} drink for ${member.name}`}
            >
              {member.drinkConfig ? 'Edit' : 'Add Drink'}
            </button>
            {member.drinkConfig && (
              <button
                type="button"
                className="squad-member__action-btn squad-member__action-btn--clear"
                onClick={handleRemoveDrink}
                aria-label={`Clear drink for ${member.name}`}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              className="squad-member__action-btn squad-member__action-btn--remove"
              onClick={() => onRemove(member.id)}
              aria-label={`Remove ${member.name} from squad`}
            >
              ✕
            </button>
          </div>
        </div>

      </div>

      {/* Drink picker modal — only mounted when open */}
      {pickerOpen && (
        <SquadDrinkPicker
          memberName={member.name}
          initialConfig={member.drinkConfig}
          onSave={handleSaveDrink}
          onCancel={() => setPickerOpen(false)}
        />
      )}
    </>
  )
}
