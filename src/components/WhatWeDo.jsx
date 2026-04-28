import React, { useState } from "react"
import hearted from '../images/hearted.png'
import dog5 from '../images/dog5.png'
import bload from '../images/bload.png'
import unboxing from '../images/unboxing.png'
import help from '../images/help.png'
import animal from '../images/animal.png'
import curve from '../images/curve.png'
import offed from '../images/offed.png'
import hand from '../images/hand.png'
import heartup from '../images/heartup.png'
import offr from '../images/offr.png'
import hear from '../images/hear.png'
import human from '../images/human.png'
const tabs = [
  { name: "Rescue", iconImage: dog5 },
  { name: "Treatment", iconImage: bload },
  { name: "Release", iconImage: unboxing },
  { name: "Volunteer", iconImage: help },
  { name: "Rehabilitation", iconImage: animal },
]

export const WhatWeDo = () => {
  const [active, setActive] = useState(0) 

  return (
    <section id="whatwedo" className="relative bg-white text-white py-20 px-6">
      {/* Heading */}

      <span className="absolute left-50 top-40 "><img src={curve} alt="curve" /></span>
      <span className="absolute  top-60 "><img src={offed} alt="offed" className="w-20" /></span>
      <span className="absolute bottom-20 "><img src={hand} alt="hand" /></span>
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-[#ECC847] mb-2"> <img src={hearted} alt="Heart" className="inline-block w-8 h-8 mr-2" /> What We Do</p>

        <h2 className="text-4xl md:text-5xl font-bold text-indigo-400">
          Protecting Animals, Preserving Futures
        </h2>

        <p className="text-gray-400 mt-4 text-sm">
          We provide rescue, treatment, and rehabilitation services for animals
          in need with care and urgency.
        </p>
      </div>
       <span className="absolute right-70 top-20 "><img src={heartup} alt="heartup" /></span>
       <span className="absolute right-1 top-30 "><img src={offr} alt="offr" /></span>
       <span className="absolute right-30 bottom-30 "><img src={hear} alt="hear" /></span>


      {/* Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT MENU */}
        <div className="bg-gray-200 rounded-2xl p-6 space-y-4">
          {tabs.map((tab, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              className={`flex items-center justify-between px-5 py-4 rounded-xl cursor-pointer transition
              ${active === i ? "bg-indigo-800 text-white" : "bg-gray-100 text-gray-800"}`}
            >
              <div className="flex items-center gap-3">
                {tab.iconImage ? (
                  <img src={tab.iconImage} alt={`${tab.name} icon`} className="h-10 w-10 bg-[#ECC847]  p-2 rounded-full object-cover" />
                ) : tab.iconClass ? (
                  <i className={`text-xl ${tab.iconClass}`} />
                ) : (
                  <span className="text-xl">{tab.icon}</span>
                )}
                <span className="font-medium">{tab.name}</span>
              </div>
              {active === i && <span>→</span>}
            </div>
          ))}
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <img
            src={human}
            alt="rescue"
            className="rounded-xl w-full h-[260px] object-cover"
          />

          <h3 className="text-2xl font-semibold mt-5 text-indigo-400">
            {tabs[active].name}
          </h3>

          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Dog Home Foundation provides free rescue services for injured and
            abandoned animals. Our team ensures immediate care, transport, and
            rehabilitation to give animals a second chance at life.
          </p>

          <button className="mt-6 bg-[#ECC847] text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
            Know More
          </button>
        </div>
            
      </div>
    </section>
  )
}