import { useState } from 'react'
import Spinner from './Spinner.jsx'
import { compareFares, saveFareRecord } from '../api/fareService.js'
import { useNavigate } from 'react-router-dom'

const steps = ['Country', 'City', 'Pickup & Drop', 'Distance & Time', 'Review']

export default function MultiStepForm() {
  const [active, setActive] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const nav = useNavigate()

  const [form, setForm] = useState({
    country: 'India',
    city: '',
    pickupAddress: '',
    dropAddress: '',
    distanceKm: '',
    timeOfDay: '', // HH:mm
  })

  const next = () => setActive(s => Math.min(s + 1, steps.length - 1))
  const prev = () => setActive(s => Math.max(s - 1, 0))

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const canNext = () => {
    if (active === 0) return !!form.country
    if (active === 1) return !!form.city
    if (active === 2) return form.pickupAddress.trim() && form.dropAddress.trim()
    if (active === 3) return Number(form.distanceKm) > 0 && /^\d{2}:\d{2}$/.test(form.timeOfDay)
    return true
  }

  const submit = async () => {
    setError('')
    setLoading(true)
    try {
      const payload = {
        country: form.country,
        city: form.city,
        pickupAddress: form.pickupAddress,
        dropAddress: form.dropAddress,
        distanceKm: Number(form.distanceKm),
        timeOfDay: form.timeOfDay,
      }

      // Call backend to compare fares
      const results = await compareFares(payload)
      // Optionally record the query
      try { await saveFareRecord({ ...payload, results }); } catch {}

      // Navigate to results page carrying data
      nav('/results', { state: { query: payload, results } })
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Failed to fetch fares')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="stepper">
        {steps.map((s, i) => (
          <div key={s} className={`step ${i === active ? 'active' : ''}`}>{i+1}. {s}</div>
        ))}
      </div>

      {active === 0 && (
        <div className="grid">
          <div>
            <label>Country</label>
            <select value={form.country} onChange={e => update('country', e.target.value)}>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>Singapore</option>
              <option>Other</option>
            </select>
          </div>
        </div>
      )}

      {active === 1 && (
        <div>
          <label>City</label>
          <input placeholder="e.g., Hyderabad" value={form.city}
                 onChange={e => update('city', e.target.value)} />
        </div>
      )}

      {active === 2 && (
        <div className="grid grid-2">
          <div>
            <label>Pickup Address</label>
            <input placeholder="Pickup address" value={form.pickupAddress}
                   onChange={e => update('pickupAddress', e.target.value)} />
          </div>
          <div>
            <label>Drop Address</label>
            <input placeholder="Drop address" value={form.dropAddress}
                   onChange={e => update('dropAddress', e.target.value)} />
          </div>
        </div>
      )}

      {active === 3 && (
        <div className="grid grid-2">
          <div>
            <label>Distance (km)</label>
            <input type="number" min="0" step="0.1" placeholder="e.g., 12.5" value={form.distanceKm}
                   onChange={e => update('distanceKm', e.target.value)} />
          </div>
          <div>
            <label>Time of Day (HH:mm)</label>
            <input type="time" value={form.timeOfDay}
                   onChange={e => update('timeOfDay', e.target.value)} />
          </div>
        </div>
      )}

      {active === 4 && (
        <div className="grid">
          <div className="card" style={{ background:'#0e1217' }}>
            <div><strong>Country:</strong> {form.country}</div>
            <div><strong>City:</strong> {form.city}</div>
            <div><strong>Pickup:</strong> {form.pickupAddress}</div>
            <div><strong>Drop:</strong> {form.dropAddress}</div>
            <div><strong>Distance:</strong> {form.distanceKm} km</div>
            <div><strong>Time:</strong> {form.timeOfDay}</div>
          </div>
        </div>
      )}

      {error && (
        <div className="card" style={{ borderColor:'var(--danger)', color:'#ffb4b4' }}>
          {error}
        </div>
      )}

      <div className="actions" style={{ marginTop: 14 }}>
        {active > 0 && <button className="btn ghost" onClick={prev}>Back</button>}
        {active < steps.length - 1 && (
          <button className="btn primary" onClick={next} disabled={!canNext()}>Next</button>
        )}
        {active === steps.length - 1 && (
          <button className="btn primary" onClick={submit} disabled={loading || !canNext()}>
            {loading ? <Spinner label="Comparing..." /> : 'Compare Fares'}
          </button>
        )}
      </div>
    </div>
  )
}
