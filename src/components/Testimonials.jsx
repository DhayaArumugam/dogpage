import React from 'react'
import leaf from '../images/leaf.png'
import heart from '../images/heart.png'
import ceo from '../images/ceo.png'
import paper from '../images/paper.png'
import line from '../images/line.png'
import down from '../images/down.png'
const testimonials = [
  { 
    text: 'I don’t have words to praise them.. they have treated more than 15000 stray animals with very pure intentions … they’ve put their heart into it … today I saw a wounded dog in my street n I was saddened & helpless to see his condition… I called the Dog home foundation…they promptly responded & came with ambulance to rescue the dog .. I couldn’t thank them enough.. what an amazing way to keep the humanity alive guys plz support them.. donate them .. n help them spread the word !!! More power to the DHF team',
    name: 'Curtis Fahey',
    role: 'CEO AidUs',
    avatar: ceo,
  },
  {
    text: 'I am very warm-heartedly thankful as well as appreciative for all those persistent efforts that your Dog home foundation team is actually making in the very direction of protecting those very diseased / needy animals wandering freely in the streets. The constant hard work of your animal aid organization is not ordinary to find. Proud to have this team in jodhpur. GOOD JOB team DogHomeFoundation humanity alive guys plz support them.. donate them .. n help them spread the word !!! More power to the DHF team ',
    name: 'Curtis Fahey',
    role: 'CEO AidUs',
    avatar: ceo ,
  },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden  py-20 px-6 text-[#20214c] bg-no-repeat bg-cover bg-center"
    style={{ backgroundImage: `url(${paper})` }}>
      <img
        src={leaf}
        alt="Decoration"
        className=" absolute left-0 bottom-20  object-contain opacity-90"
      />
      <img
        src={heart}
        alt="Decoration"
        className=" absolute right-0 bottom-0  object-contain opacity-95"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-semibold text-2xl uppercase tracking-[0.35em] text-[#d5bb49] mb-3">
              Testimonial
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-[#2a2b5c] md:text-5xl">
              What do people praise about our Foundation?
            </h2>
          </div>
          <div className="flex gap-3">
            <button className="h-11 w-11 rounded-full border border-[#f15a2a] bg-white text-[#f15a2a] transition hover:bg-[#f15a2a] hover:text-white">
              ←
            </button>
            <button className="h-11 w-11 rounded-full border border-[#f15a2a] bg-white text-[#f15a2a] transition hover:bg-[#f15a2a] hover:text-white">
              →
            </button>
          </div>
        </div>
        
        <div className="grid relative gap-8 lg:grid-cols-2">
          {testimonials.map((item) => (
            <article
              key={item.name + item.role}
              className="rounded-[28px] bg-white p-8 shadow-[0_25px_80px_rgba(37,57,117,0.12)]"
            >    
              <p className="text-sm leading-7 text-slate-600">{item.text}</p>
              <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
                <img src={item.avatar} alt={item.name} className="h-14 w-14 rounded-full object-cover" />
                <div>
                  <p className="text-base font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
          
        </div>
         <span className='absolute left- top-70'> <img src={line} alt="Line" className="w-130  mb-6 ml-4" /></span>
          <span className='absolute left-1/2 top-70'> <img src={line} alt="Line" className=" w-130 ml-7 mb-6" /></span>
           <span className='absolute left-160 top-70'> <img src={down} alt="Line" className=" " /></span>
           <span className='absolute right-160 top-70'> <img src={down} alt="Line" className=" " /></span>
      </div>
         
          
    </section>
  )
}
