export default function ProviderCard({ name, estimate, etaMinutes, category, deeplink, redirectUrl }) {
  return (
    <div className="card">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <h3 style={{ margin:'0 0 6px 0' }}>{name}</h3>
          <div style={{ color:'var(--muted)', fontSize:'0.95rem' }}>
            {category ? `${category} • ` : ''}{etaMinutes != null ? `ETA ${etaMinutes} min` : 'ETA —'}
          </div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontSize:'1.6rem', fontWeight:800 }}>₹{estimate?.toFixed?.(0) ?? '—'}</div>
          <div className="actions" style={{ justifyContent:'flex-end', marginTop:8 }}>
            {deeplink && (
              <a className="btn success" href={deeplink}>Book</a>
            )}
            {!deeplink && redirectUrl && (
              <a className="btn success" href={redirectUrl}>Book</a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
