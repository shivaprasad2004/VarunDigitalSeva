import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section id="home" className="section bg-white">
      <div className="container grid md:grid-cols-2 items-center gap-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            One Stop for Insurance & Common Service Center
          </h1>
          <p className="mt-4 text-neutral-700">
            Varun CSC Centre And Aadhar Services is your trusted partner for insurance advisory and
            easy access to government and utility services through our CSC.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/government" className="rounded-md bg-[var(--brand-brown)] text-white px-5 py-3 hover:bg-[var(--brand-brown-dark)]">
              Explore Government Services
            </Link>
            <Link to="/meeseva" className="rounded-md border border-[var(--brand-brown)] text-[var(--brand-brown)] px-5 py-3 hover:bg-[var(--brand-brown-light)]/10">
              Explore MeeSeva
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-xl bg-[var(--brand-brown-light)]/10 border border-[var(--brand-brown-light)] flex items-center justify-center">
            <span className="text-[var(--brand-brown-dark)] font-medium">Varun CSC Centre And Aadhar Services — White & Brown Theme</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const cards = [
    {
      title: 'Insurance Advisory',
      id: 'insurance',
      points: [
        'Life, Health, Motor & General',
        'Policy comparison and renewal',
        'Claims assistance and support'
      ]
    },
    {
      title: 'Common Service Center (CSC)',
      id: 'csc',
      points: [
        'Govt. certificates and e-services',
        'Bill payments and utility services',
        'PAN, Aadhaar, Banking assistance'
      ]
    },
    {
      title: 'Varun CSC Centre And Aadhar Services Benefits',
      id: 'benefits',
      points: [
        'Trusted, local assistance',
        'Fast turnaround and guidance',
        'Transparent pricing'
      ]
    }
  ]
  return (
    <section id="services" className="section bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold">Our Services</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cards.map(card => (
            <article key={card.id} className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-[var(--brand-brown-dark)]">{card.title}</h3>
              <ul className="mt-4 space-y-2 list-disc list-inside text-neutral-700">
                {card.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section bg-[var(--brand-brown-light)]/10">
      <div className="container">
        <h2 className="text-3xl font-bold">Get in Touch</h2>
        <p className="mt-2 text-neutral-700">Reach us for insurance advice or CSC assistance.</p>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <input className="border border-neutral-300 rounded-md px-4 py-3" placeholder="Your Name" />
          <input className="border border-neutral-300 rounded-md px-4 py-3" placeholder="Phone or Email" />
          <textarea className="md:col-span-2 border border-neutral-300 rounded-md px-4 py-3" rows="4" placeholder="How can we help?" />
          <button type="button" className="md:col-span-2 rounded-md bg-[var(--brand-brown)] text-white px-6 py-3 hover:bg-[var(--brand-brown-dark)]">
            Request Callback
          </button>
        </form>
        <div className="mt-6 text-sm text-neutral-700 space-y-1">
          <div>
            Call us: <a className="font-medium text-[var(--brand-brown-dark)] hover:underline" href="tel:+916300361790">+91 63003 61790</a>
          </div>
          <div>
            Email: <a className="font-medium text-[var(--brand-brown-dark)] hover:underline" href="mailto:Varundigitalseva@gmail.com">Varundigitalseva@gmail.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Contact />
    </>
  )
}
