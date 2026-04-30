import React from 'react'
import youtube from '../images/youtube.png'
import fly1 from '../images/fly1.png'
import fly2 from '../images/fly2.png'
export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-16 text-[#20214c] md:py-20">
      <div className='mx-auto mb-12 grid w-full max-w-6xl gap-10 md:grid-cols-2 md:items-center'>
        <div className='w-full'>
          <p className=" font-semibold uppercase tracking-[0.4em] text-[#ECC847] mb-4">
            Celebrity Acknowledgement
          </p>
          <h2 className="text-4xl sm:text-4xl font-semibold leading-tight text-[#23235d]">
            Celebrity Acknowledgement Towards
           Dog Home Foundation | John Abraham | Rannvijay Singha
          </h2>
          <p className="mt-8 text-base leading-8 text-slate-600">
            We are acknowledged by well-known celebrities such as John Abraham, Armaan Malik, Shirley Setia, Amaal Malik, Vidhya Malvade, Shreyash Iyer, Jubin Nautiyal, Dhwani Bhanushali, Nikki Tamboli, and Ankita Lokhande, Sachin Gupta etc. whose words help us reach a wider audience and connect for the welfare of animals. We deeply respect their words and emotions towards furry tails.
          </p> 
        </div>
        <div className='w-full'>
          <img src={youtube} alt="YouTube" className="mx-auto w-full max-w-xl rounded-2xl object-cover" />
        </div>
      </div>
      <span className="absolute left-0 top-20 hidden md:block"><img src={fly1} alt="offr" /></span>
      <span className="absolute right-0 top-20 hidden md:block"><img src={fly2} alt="hear" /></span>
    </section>
  )
}
