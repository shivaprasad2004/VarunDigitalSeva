import React from 'react'

export default function RetirementSaving() {
  const points = ['Goal-based planning', 'Tax benefits as applicable', 'Systematic premium options']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Retirement Saving</h1>
        <p className="mt-2 text-neutral-700">Plan ahead for steady post-retirement income.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
