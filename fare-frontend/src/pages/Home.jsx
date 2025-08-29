import MultiStepForm from '../components/MultiStepForm.jsx'

export default function Home() {
  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Compare Uber, Ola & Rapido</h2>
        <p style={{ color:'var(--muted)' }}>
          Enter your trip details to see live/estimated prices and ETAs side-by-side.
        </p>
      </div>
      <MultiStepForm />
    </div>
  )
}
