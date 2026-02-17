import React from 'react'
import { Link } from 'react-router-dom'

const items = [
  { title: 'Bike Insurance', to: '/insurance/bike', desc: 'Two-wheeler policies, renewals, and claims' },
  { title: 'Car Insurance', to: '/insurance/car', desc: 'Comprehensive/third-party, add-ons, and claims' },
  { title: 'Health Insurance', to: '/insurance/health', desc: 'Individual/family, cashless network guidance' },
  { title: 'Term Insurance', to: '/insurance/term', desc: 'Pure protection plans and riders' },
  { title: 'Life Insurance', to: '/insurance/life', desc: 'Endowment, ULIP, and whole-life support' },
  { title: 'Saving Plans', to: '/insurance/saving-plans', desc: 'Retirement and child education savings' }
]

export default function Insurance() {
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Insurance Services</h1>
        <p className="mt-2 text-neutral-700">Advisory, comparisons, renewals, and claims support.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map(i => (
            <Link
              key={i.to}
              to={i.to}
              className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow block"
            >
              <h3 className="text-xl font-semibold text-[var(--brand-brown-dark)]">{i.title}</h3>
              <p className="mt-2 text-neutral-700">{i.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
