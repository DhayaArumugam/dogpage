import React, { useRef } from 'react'
import cameltreat from '../images/cameltreat.png'
import cowtreat from '../images/cowtreat.png'
import dogtreat from '../images/dogtreat.png' 
import cowfeed from '../images/cowfeed.png'
import paper from '../images/paper.png'
import first from '../images/first.png'

const campaigns = [
  {
    image: cameltreat,
    tag: 'Camel',
    title: 'This Diwali Help Dog Home Foundation To Save Hundreds Of Accidental And Injured ',
    raised: '120,000',
    remaining: '720,000',
    progress: 90,
  },
  {
    image: cowtreat,
    tag: 'Cow',
    title: 'This Diwali Help Cow Foundation Rescue Thousands Of Accidental And Abused',
    raised: '120,000',
    remaining: '420,000',
    progress: 90,
  },
  {
    image: dogtreat,
    tag: 'Dog',
    title: 'This Diwali Help Dog Home Foundation Rescue Thousands Of Accidental',
    raised: '120,000',
    remaining: '420,000',
    progress: 90,
  },
  {
    image: cowfeed,
    tag: 'Dog',
    title: 'Feed Abandoned And Accidental Cows With Krishna Janmashtami Campaign  ',
    raised: '120,000',
    remaining: '420,000',
    progress: 90,
  },
  {
    image: dogtreat,
    tag: 'Dog',
    title: 'This Diwali Help Dog Home Foundation Rescue Thousands Of Accidental ',
    raised: '120,000',
    remaining: '420,000',
    progress: 90,
  },
   {
    image: cowtreat,
    tag: 'Cow',
    title: 'This Diwali Help Cow Foundation Rescue Thousands Of Accidental And Abused',
    raised: '120,000',
    remaining: '420,000',
    progress: 90,
  },
]

export function Card() {
  const scrollRef = useRef(null)

 const scrollLeft = () => {
  if (scrollRef.current) {
    scrollRef.current.scrollBy({
      left: -300,
      behavior: 'smooth',
    })
  }
}

const scrollRight = () => {
  if (scrollRef.current) {
    scrollRef.current.scrollBy({
      left: scrollRef.current.offsetWidth,
      behavior: 'smooth',
    })
  }
}
  return (
    <section id='adopt' className="relative overflow-hidden py-14 pt-12">
      <div className="absolute inset-0 bg-[#2f3278]" />
      <div className="absolute bottom-0 left-0 right-0 h-[48%]" style={{ backgroundImage: `url(${paper})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }} />
      <div className="pointer-events-none absolute left-10   bottom-40 text-4xl ">
                <img src={first} alt="One" className="" />
              </div>
      <div className="relative z-10 mx-auto max-w-[1480px] ">
        <div className="mb-7 flex  justify-between ">
          <div>
            <p className="text-[2rem] leading-none text-[#e7cc52]">Featured Campaign</p>
            <h2 className="mt-2 text-[3rem] font-semibold leading-none text-white md:text-[3.35rem]">
              Make A Donation
            </h2>
          </div>

         <div className="mt-6 flex justify-center md:justify-end gap-3">
            <button
              onClick={scrollLeft}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/12 text-xl text-white transition hover:bg-[#e4c23e]"> ←
            </button>

            <button
              onClick={scrollRight}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/12 text-xl text-white transition hover:bg-[#e4c23e]">→
            </button>
          </div>
        </div>

     <div
  ref={scrollRef}
  className="flex gap-4 overflow-x-auto pb-3 scroll-smooth scrollbar-hide"
>
          {campaigns.map((campaign, index) => (
            <article
              key={`${campaign.title}-${index}`}
              className="min-w-[360px] max-w-[360px] min-h-[500px] max-h-[500px] rounded-2xl bg-white p-2.5 shadow-[0_20px_40px_rgba(16,22,72,0.22)]"
            >
              <div className="relative">
                <img
                  src={campaign.image}
                  alt={campaign.tag}
                  className="h-40 w-full rounded-xl object-cover"
                />
                <span className="absolute bottom-2 right-2 rounded-full bg-[#e5c43d] px-5 py-1 text-[11px] font-semibold text-[#2b2d60]">
                  {campaign.tag}
                </span>
              </div>

              <h3 className="mt-3 overflow-hidden  font-semibold leading-8 text-[#1f224e]">
                {campaign.title}
              </h3>
              <p className="mt-2 h-[44px] overflow-hidden text-[12px] leading-5 text-slate-500">
                Dog Home Foundation is a dedicated organization committed to rescuing and caring...
              </p>

              <div className="mt-4">
                <div className="mb-2 flex justify-end text-xs font-semibold text-[#d8bf4f]">
                  {campaign.progress}%
                </div>
                <div className="h-[5px] rounded-full bg-[#ebe7d3]">
                  <div
                    className="relative h-[5px] rounded-full bg-[#e3c84a]"
                    style={{ width: `${campaign.progress}%` }}
                  >
                    <span className="absolute -right-1.5 -top-[5px] h-3.5 w-3.5 rounded-full border-2 border-[#d9bb3f] bg-white" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-between border-t border-[#ececf6] pt-3 text-[11px] text-[#5e6484] bg-[#f3f1e7] p-3 rounded-lg">
                <div>
                  <p className="font-semibold text-[#1f224e]">Goal:</p>
                  <p>₹20,000</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1f224e]">Raised:</p>
                  <p>₹{campaign.raised}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1f224e]">Remaining:</p>
                  <p>₹{campaign.remaining}</p>
                </div>
              </div>

              <button className="mt-4 w-full rounded-full bg-[#2f3378] py-3 text-sm font-medium text-white">
                Make A Donation
              </button>
            </article>
          ))}
        </div>

        <div className="mt-7 text-center md:mt-8">
          <button className="rounded-full bg-[#e4c23e] px-11 py-4 text-sm font-bold text-[#2f3378] shadow-[0_14px_24px_rgba(228,194,62,0.38)]">
            See All Campaigns
          </button>
        </div>
      </div>
    </section>
  )
}
