import React from 'react'

export default function CarInsurance() {
  const points = ['Own-damage and third-party cover', 'Add-ons: zero dep, engine protect', 'Cashless network guidance']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Car Insurance</h1>
        <p className="mt-2 text-neutral-700">Policy comparisons, renewals, and claim filing assistance.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
