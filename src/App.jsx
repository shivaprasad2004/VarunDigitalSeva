import React from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet } from 'react-router-dom'
import Home from './pages/Home/index.jsx'
import Government from './pages/Government/index.jsx'
import Aadhar from './pages/Government/Aadhar/index.jsx'
import PanCard from './pages/Government/PanCard/index.jsx'
import VoterId from './pages/Government/VoterId/index.jsx'
import AbhaCard from './pages/Government/AbhaCard/index.jsx'
import AyushmanBharat from './pages/Government/AyushmanBharat/index.jsx'
import LabourLicence from './pages/Government/LabourLicence/index.jsx'
import Scholarship from './pages/Government/Scholarship/index.jsx'
import PensionerCertificate from './pages/Government/PensionerCertificate/index.jsx'
import Insurance from './pages/Insurance/index.jsx'
import BikeInsurance from './pages/Insurance/BikeInsurance/index.jsx'
import CarInsurance from './pages/Insurance/CarInsurance/index.jsx'
import HealthInsurance from './pages/Insurance/HealthInsurance/index.jsx'
import TermInsurance from './pages/Insurance/TermInsurance/index.jsx'
import LifeInsurance from './pages/Insurance/LifeInsurance/index.jsx'
import SavingPlans from './pages/Insurance/SavingPlans/index.jsx'
import RetirementSaving from './pages/Insurance/SavingPlans/Retirement/index.jsx'
import ChildEducationPlans from './pages/Insurance/SavingPlans/ChildEducation/index.jsx'
import MeeSeva from './pages/MeeSeva/index.jsx'
import IncomeCertificate from './pages/MeeSeva/IncomeCertificate/index.jsx'
import CasteCertificate from './pages/MeeSeva/CasteCertificate/index.jsx'
import BirthCertificate from './pages/MeeSeva/BirthCertificate/index.jsx'
import DeathCertificate from './pages/MeeSeva/DeathCertificate/index.jsx'
import FamilyMemberCertificate from './pages/MeeSeva/FamilyMemberCertificate/index.jsx'
import EwsCertificate from './pages/MeeSeva/EwsCertificate/index.jsx'

function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-neutral-200">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="font-bold text-lg tracking-wide">
          <span className="text-[var(--brand-brown)]">Varun</span> CSC Centre And Aadhar Services
        </Link>
        <nav className="hidden md:flex gap-6 text-sm">
          <NavLink to="/insurance" className={({isActive}) => isActive ? 'text-[var(--brand-brown)]' : 'hover:text-[var(--brand-brown)]'}>Insurance</NavLink>
          <NavLink to="/government" className={({isActive}) => isActive ? 'text-[var(--brand-brown)]' : 'hover:text-[var(--brand-brown)]'}>Government</NavLink>
          <NavLink to="/meeseva" className={({isActive}) => isActive ? 'text-[var(--brand-brown)]' : 'hover:text-[var(--brand-brown)]'}>MeeSeva</NavLink>
          <a href="#contact" className="hover:text-[var(--brand-brown)]">Contact</a>
        </nav>
        <Link to="/insurance" className="inline-flex items-center rounded-md bg-[var(--brand-brown)] px-4 py-2 text-white hover:bg-[var(--brand-brown-dark)]">
          Get Assistance
        </Link>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="container py-6 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-neutral-600">© {new Date().getFullYear()} Varun CSC Centre And Aadhar Services. All rights reserved.</p>
        <div className="flex gap-4">
          <NavLink to="/insurance" className="hover:text-[var(--brand-brown)]">Insurance</NavLink>
          <NavLink to="/government" className="hover:text-[var(--brand-brown)]">Government</NavLink>
          <NavLink to="/meeseva" className="hover:text-[var(--brand-brown)]">MeeSeva</NavLink>
          <a href="#contact" className="hover:text-[var(--brand-brown)]">Contact</a>
        </div>
        <div className="text-neutral-600">
          <a className="hover:text-[var(--brand-brown)]" href="tel:+916300361790">+91 63003 61790</a>
          <span className="mx-2">·</span>
          <a className="hover:text-[var(--brand-brown)]" href="mailto:Varundigitalseva@gmail.com">Varundigitalseva@gmail.com</a>
        </div>
      </div>
    </footer>
  )
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="insurance" element={<Insurance />} />
          <Route path="insurance/bike" element={<BikeInsurance />} />
          <Route path="insurance/car" element={<CarInsurance />} />
          <Route path="insurance/health" element={<HealthInsurance />} />
          <Route path="insurance/term" element={<TermInsurance />} />
          <Route path="insurance/life" element={<LifeInsurance />} />
          <Route path="insurance/saving-plans" element={<SavingPlans />} />
          <Route path="insurance/saving-plans/retirement" element={<RetirementSaving />} />
          <Route path="insurance/saving-plans/child-education" element={<ChildEducationPlans />} />
          <Route path="government" element={<Government />} />
          <Route path="government/aadhar" element={<Aadhar />} />
          <Route path="government/pancard" element={<PanCard />} />
          <Route path="government/voterid" element={<VoterId />} />
          <Route path="government/abha-card" element={<AbhaCard />} />
          <Route path="government/ayushman-bharat" element={<AyushmanBharat />} />
          <Route path="government/labour-licence" element={<LabourLicence />} />
          <Route path="government/scholarship" element={<Scholarship />} />
          <Route path="government/pensioner-certificate" element={<PensionerCertificate />} />
          <Route path="meeseva" element={<MeeSeva />} />
          <Route path="meeseva/income-certificate" element={<IncomeCertificate />} />
          <Route path="meeseva/caste-certificate" element={<CasteCertificate />} />
          <Route path="meeseva/birth-certificate" element={<BirthCertificate />} />
          <Route path="meeseva/death-certificate" element={<DeathCertificate />} />
          <Route path="meeseva/family-member-certificate" element={<FamilyMemberCertificate />} />
          <Route path="meeseva/ews-certificate" element={<EwsCertificate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
