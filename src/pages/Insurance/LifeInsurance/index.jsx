import React from 'react'

export default function LifeInsurance() {
  const points = ['Endowment and ULIP options', 'Bonus/returns guidance', 'Maturity and claim support']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Life Insurance</h1>
        <p className="mt-2 text-neutral-700">Long-term protection and savings with advisory support.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
