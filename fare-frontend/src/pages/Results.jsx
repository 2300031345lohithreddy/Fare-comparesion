import { useLocation, Link } from 'react-router-dom'
import ProviderCard from '../components/ProviderCard.jsx'

export default function Results() {
  const { state } = useLocation() || {}
  const query = state?.query
  const results = state?.results

  // If user refreshed, show a friendly message
  if (!results) {
    return (
      <div className="card">
        <h2 style={{ marginTop:0 }}>Results unavailable</h2>
        <p style={{ color:'var(--muted)' }}>
          Please re-run the comparison from the home page.
        </p>
        <Link className="btn primary" to="/">Go Back</Link>
      </div>
    )
  }

  // Expecting a structure like:
  // {
  //   uber: { estimate, etaMinutes, category, deeplink, redirectUrl },
  //   ola:  { estimate, etaMinutes, category, deeplink, redirectUrl },
  //   rapido:{ estimate, etaMinutes, category, deeplink, redirectUrl }
  // }
  const providers = [
    { key: 'uber',   name: 'Uber'   },
    { key: 'ola',    name: 'Ola'    },
    { key: 'rapido', name: 'Rapido' },
  ]

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Your Trip</h2>
        <div style={{ color:'var(--muted)' }}>
          <div><strong>{query.city}, {query.country}</strong></div>
          <div><strong>From:</strong> {query.pickupAddress}</div>
          <div><strong>To:</strong> {query.dropAddress}</div>
          <div><strong>Distance:</strong> {query.distanceKm} km</div>
          <div><strong>Time:</strong> {query.timeOfDay}</div>
        </div>
        <div className="actions" style={{ marginTop: 12 }}>
          <Link className="btn" to="/">New Search</Link>
        </div>
      </div>

      {providers.map(p => {
        const r = results?.[p.key] || {}
        return (
          <ProviderCard
            key={p.key}
            name={p.name}
            estimate={r.estimate}
            etaMinutes={r.etaMinutes}
            category={r.category}
            deeplink={r.deeplink}
            redirectUrl={r.redirectUrl}
          />
        )
      })}
    </div>
  )
}
