import React from 'react'
import pige from '../images/pige.png'
import sanju from '../images/sanju.png'
import acid from '../images/acid.png'
import paper from '../images/paper.png'
import leaf from '../images/leaf.png'
import gift from '../images/gift.png'
const storyCards = [
  {
    title: 'The Pigeon Who Preferred His Cage',
    description:
      'A rescued pigeon healed after weeks of care and was released back to freedom with renewed strength.',
    image: pige,
  },
  {
    title: 'How Sanju was sentenced to death until hanging?',
    description:
      'Sanju the cow recovered from a brutal injury thanks to our team and is now ready for a new life.',
    image: sanju,
  },
  {
    title: 'How a thirsty cow became an acid victim',
    description:
      'This rescue story shows our dedication when animals arrive in critical condition.',
    image: acid,
  },
]

export function SuccessStories() {
  return (
    <section id='stories'
     className="relative py-20 px-6 text-[#141432] bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${paper})` }}>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-12">
          <div className="max-w-3xl">
            <p className="font-semibold uppercase tracking-[0.4em] text-[#d5bb49] mb-3">
              Our hurt to healed stories
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-[#2a2b5c] md:text-5xl">
              Success Stories
            </h2>
          </div>
          <div className="flex gap-3">
            <button className="h-11 w-11 rounded-full border border-[#ef5b2e] text-[#ef5b2e] transition hover:bg-[#ef5b2e] hover:text-white">
              ←
            </button>
            <button className="h-11 w-11 rounded-full border border-[#ef5b2e] text-[#ef5b2e] transition hover:bg-[#ef5b2e] hover:text-white">
              →
            </button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {storyCards.map((card) => (
            <article key={card.title} className="overflow-hidden rounded-[32px] bg-white shadow-[0_20px_60px_rgba(10,23,91,0.08)]">
              <img src={card.image} alt={card.title} className="h-72 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#141432] mb-3">{card.title}</h3>
                <p className="text-sm leading-7 text-slate-600 mb-6">{card.description}</p>
                <button className="rounded-full bg-[#2a2b5c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1f214f]">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
        <span className="absolute left-1 bottom-20 "><img src={leaf} alt="leaf" /></span>
        <span className="absolute right-30 bottom-1 "><img src={gift} alt="gift" /></span>
    </section>
  )
}
