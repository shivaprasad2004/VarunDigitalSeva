import React from 'react'

export default function TermInsurance() {
  const points = ['High cover at low premium', 'Riders for critical illness/accident', 'Claim assistance']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Term Insurance</h1>
        <p className="mt-2 text-neutral-700">Compare premiums and benefits with unbiased guidance.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
