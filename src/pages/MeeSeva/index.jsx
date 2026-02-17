import React from 'react'
import { Link } from 'react-router-dom'

const items = [
  { title: 'Income Certificate', to: '/meeseva/income-certificate', desc: 'Proof of income for schemes' },
  { title: 'Caste Certificate', to: '/meeseva/caste-certificate', desc: 'Caste verification services' },
  { title: 'Birth Certificate', to: '/meeseva/birth-certificate', desc: 'Apply and corrections' },
  { title: 'Death Certificate', to: '/meeseva/death-certificate', desc: 'Application and records' },
  { title: 'Family Member Certificate', to: '/meeseva/family-member-certificate', desc: 'Household member proof' },
  { title: 'EWS Certificate', to: '/meeseva/ews-certificate', desc: 'Economically Weaker Section certificate' }
]

export default function MeeSeva() {
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">MeeSeva Services</h1>
        <p className="mt-2 text-neutral-700">End-to-end support for state e-services.</p>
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
