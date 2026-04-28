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
    <section id='blog' 
    className="grid grid-auto-rows relative bg-[#2b2d66] ">
        <span className='absolute top-30 left-40 '><img src={curve} alt="curve" /> </span>
      <div className="  mx-auto max-w-6xl    h-120 mr-120 ">
        
        <div className=" flex flex-col gap-100  md:flex-row md:items-center justify-left ">
          <div>
            <p className="font-semibold text-2xl uppercase tracking-[0.35em] text-[#e6c33b] mt-8 mb-3  ">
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
      
    </div>
     <span className='absolute top-30 right-40 '><img src={heartup} alt="heartup" /> </span>
        <div className="  absolute bottom-45 left-80 grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.title} className="w-100 overflow-hidden rounded-[28px]  shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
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
      
        <div className='w-full mx-auto m-0  h-100 bg-white'>
  <span className='absolute bottom-60 left-30 '><img src={first} alt="first " /> </span>
  <span className='absolute bottom-60 right-30 '><img src={hear} alt="hear " /> </span>

        </div>
   

    </section>
  )
}
