import React from 'react'

export default function ChildEducationPlans() {
  const points = ['Milestone payouts', 'Premium waiver options', 'Long-term savings discipline']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Child Education Plans</h1>
        <p className="mt-2 text-neutral-700">Secure funds for your child’s education milestones.</p>
        <ul className="mt-6 list-disc list-inside text-neutral-700">
          {points.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}
