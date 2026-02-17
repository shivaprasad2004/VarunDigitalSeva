import React from 'react'

export default function BikeInsurance() {
  const points = ['Third-party and comprehensive options', 'NCB, add-ons, zero depreciation', 'Fast renewal and claims help']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Bike Insurance</h1>
        <p className="mt-2 text-neutral-700">Two-wheeler policy selection, renewal, and claims support.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
