import React from 'react'
import logo from '../images/logo.png'
import Symbol from '../images/Symbol.png'
import call from '../images/call.png'
import mail from '../images/mail.png'
import locat from '../images/locat.png'
const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Success Stories', href: '#success-stories' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Blog', href: '#blog' },
]

const infoLinks = [
  { label: 'Blog', href: '#blog' },
  { label: 'Who We Are', href: '#who-we-are' },
  { label: 'Our Team', href: '#our-team' },
  { label: 'Success Stories', href: '#success-stories' },
  { label: 'Contact Us', href: '#contact-us' },
  { label: 'Privacy Policies', href: '#privacy-policies' },
   { label: 'Refund Policy', href: '#refund-policy' },
    { label: 'Terms & Conditions ', href: '#Terms & Conditions' },
]

export const Footer = () => {
  return (
    <footer  className="bg-[#0f172a] text-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Dog Home Foundation logo" className="h-20 w-20 rounded-full   object-cover" />
            </div>
            <div>
              <p className="text-sm text-slate-400 leading-[40px] ">
                Dog Home Foundation is a dedicated organization committed to rescuing and caring for stray and abandoned dogs. We provide shelter, medical care, and love to these animals. 
              </p>
            </div>
          
            <div className="flex gap-3">
              <a href="https://twitter.com" aria-label="Twitter" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300 text-slate-900 transition hover:bg-amber-400">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="https://facebook.com" aria-label="Facebook" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300 text-slate-900 transition hover:bg-amber-400">
                <i className="fa-brands fa-square-facebook"></i>
              </a>
              <a href="https://pinterest.com" aria-label="Pinterest" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300 text-slate-900 transition hover:bg-amber-400">
                <img src={Symbol} alt="Pinterest" className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300 text-slate-900 transition hover:bg-amber-400">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Informations</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Contact</h3>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl ">
                  <img src={call} alt="Phone" className="h-5 w-5" />
                </span>
                <div>
                  <p>+91 93527 27457 , +91 96969 67396</p>
                
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl  text-amber-300">
                  <img src={mail} alt="mail" className="h-5 w-5" />
                </span>
                <p>contact@doghomefoundation.com</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl  text-amber-300">
                   <img src={locat} alt="Location" className="h-5 w-5 " />
                </span>
                <p className="leading-6">
                  Ganesham Farm House Plot<br />No.13, opp. GS Jangid School,<br />Bujhawad, Jodhpur, Rajasthan 342802
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-sm text-slate-500">
          © Copyright 2024 by Dog Home Foundation
        </div>
      </div>
    </footer>
  )
}
