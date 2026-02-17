import React from 'react'
import { Link } from 'react-router-dom'

const items = [
  { title: 'Aadhar', to: '/government/aadhar', desc: 'Enrollment updates, corrections, linking' },
  { title: 'PAN Card', to: '/government/pancard', desc: 'New PAN, updates, e-PAN assistance' },
  { title: 'Voter ID', to: '/government/voterid', desc: 'New EPIC, corrections, status' },
  { title: 'ABHA Card', to: '/government/abha-card', desc: 'Digital health ID creation and support' },
  { title: 'Ayushman Bharat', to: '/government/ayushman-bharat', desc: 'PM-JAY eligibility and e-card help' },
  { title: 'Labour Licence', to: '/government/labour-licence', desc: 'Registration and renewals' },
  { title: 'Scholarship', to: '/government/scholarship', desc: 'Applications and renewals' },
  { title: 'Pensioner Certificate', to: '/government/pensioner-certificate', desc: 'Issuance and verification' }
]

export default function Government() {
  return (
    <section className="section bg-white">
      <div className="container">
        <h1 className="text-3xl font-bold">Government Services</h1>
        <p className="mt-2 text-neutral-700">Assistance for citizen documents and schemes.</p>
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
