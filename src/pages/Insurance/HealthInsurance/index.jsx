import React from 'react'

export default function HealthInsurance() {
  const points = ['Individual and family floater plans', 'Pre/post hospitalization coverage', 'Cashless hospitals and claims']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Health Insurance</h1>
        <p className="mt-2 text-neutral-700">Plan selection, cashless network info, and claims support.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
