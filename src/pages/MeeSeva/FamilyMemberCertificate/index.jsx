import React from 'react'

export default function FamilyMemberCertificate() {
  const docs = ['Aadhar of head of family', 'Address proof', 'Household details']
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Family Member Certificate</h1>
        <p className="mt-2 text-neutral-700">Household member listing and verification.</p>
        <div className="mt-6 rounded-xl border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-[var(--brand-brown-dark)]">Typical Requirements</h2>
          <ul className="mt-3 list-disc list-inside text-neutral-700">
            {docs.map(d => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
