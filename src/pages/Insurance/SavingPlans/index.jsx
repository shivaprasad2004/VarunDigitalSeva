import React from 'react'
import { Link } from 'react-router-dom'

export default function SavingPlans() {
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Saving Plans</h1>
        <p className="mt-2 text-neutral-700">Structured savings for life goals.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Link to="/insurance/saving-plans/retirement" className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow block">
            <h3 className="text-xl font-semibold text-[var(--brand-brown-dark)]">Retirement Saving</h3>
            <p className="mt-2 text-neutral-700">Build a corpus for post-retirement income.</p>
          </Link>
          <Link to="/insurance/saving-plans/child-education" className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow block">
            <h3 className="text-xl font-semibold text-[var(--brand-brown-dark)]">Child Education Plans</h3>
            <p className="mt-2 text-neutral-700">Plan for school and higher education expenses.</p>
          </Link>
        </div>
      </div>
    </section>
  )
}
