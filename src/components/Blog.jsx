import React from 'react'
import greendog from '../images/greendog.png'
import smallcow from '../images/smallcow.png'
import curve from '../images/curve.png'
import heartup from '../images/heartup.png'
import first from '../images/first.png'
import hear from '../images/hear.png'
const articles = [
  {
    title: 'Dog punished for barking at night',
    date: 'January 3, 2024',
    image: greendog,
  },
  {
    title: 'cow punished for barking at night',
    date: 'January 3, 2024',
    image: smallcow,
  },
  {
    title: 'Dog punished for barking at night',
    date: 'January 3, 2024',
    image: greendog    ,
  },
]

export function Blog() {
  return (
    <section id='blog' className="relative overflow-hidden bg-[#2b2d66] py-16 md:py-20">
      <span className='absolute left-4 top-6 hidden md:block'><img src={curve} alt="curve" /></span>
      <span className='absolute right-4 top-6 hidden md:block'><img src={heartup} alt="heartup" /></span>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 mt-2 text-xl font-semibold uppercase tracking-[0.3em] text-[#e6c33b] md:text-2xl">
              Our Blog
            </p>
            <h2 className="text-4xl font-semibold leading-tight md:text-5xl text-white">
              Recent News & Articles.
            </h2>
          </div>
          <button className="inline-flex items-center justify-center rounded-full bg-[#e6c33b] px-6 py-3 text-sm font-semibold text-[#1b1b4b] transition hover:bg-[#f2d44f]">
            Explore Blogs
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article key={index} className="overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
              <img src={article.image} alt={article.title} className="w-full h-72 object-cover" />
              <div className=" bg-white space-y-5 p-6">
                <span className="inline-block rounded-full bg-[#e6c33b] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#1b1b4b]">
                  {article.date}
                </span>
                <h3 className="text-2xl font-semibold leading-tight ">
                  {article.title}
                </h3>
                <button className="rounded-full bg-[#2b2d66] text-white px-5 py-3 text-sm font-semibold  transition ">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <span className='absolute bottom-4 left-3 hidden md:block'><img src={first} alt="first " /></span>
      <span className='absolute bottom-4 right-3 hidden md:block'><img src={hear} alt="hear " /></span>
    </section>
  )
}
