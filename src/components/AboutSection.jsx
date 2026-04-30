import React from 'react'
import dog from '../images/dog.png'
import cow1 from '../images/cow1.png'
import playIcon from '../images/play.png'
import paper from '../images/paper.png'
import locate from '../images/locate.png'
import hearted from '../images/hearted.png'
import heartc from '../images/heartc.png'
import hearte from '../images/hearte.png'
import right from '../images/right.png'
import one from '../images/one.png'
import two from '../images/two.png'
export const AboutSection = () => {
  return (
   <section
  id="about"
  className="relative overflow-hidden bg-[#f7f7f7] py-20 text-[#20214c] bg-no-repeat bg-cover bg-center"
  style={{ backgroundImage: `url(${paper})` }}
>
        <div className="pointer-events-none absolute left-6 top-6 text-4xl text-cyan-500">
          <img src={heartc} alt="Heart" className="" />
        </div>
        <div className="pointer-events-none absolute right-10 top-12 text-4xl text-orange-500">
          <img src={hearte} alt="Heart" className="" />
        </div>
        <div className="pointer-events-none absolute bottom-24 text-4xl ">
          <img src={right} alt="Right Arrow" className="" />
        </div>
        <div className="pointer-events-none absolute left-70 bottom-24 text-4xl ">
          <img src={one} alt="One" className="" />
        </div>
        <div className="pointer-events-none absolute right-35 bottom-50 text-3xl text-amber-500">
          <img src={two} alt="Two" className="" />
        </div>

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[42px]  p-3    ">
              <img
                src={dog}
                alt="Rescued dog"
                className="h-[420px] w-full rounded-[36px] object-cover"
              />
              <button className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ebcc45] shadow-lg">
                <img src={playIcon} alt="Play video" className="h-8 w-8" />
              </button>
            </div>

            <div className="absolute -bottom-8 right-15 h-40 w-50 ">
              <img src={cow1} alt="Animal" className="h-full w-full object-cover" />
            </div>
          </div>

          <div>
            <p className="text-3xl text-[#d5bb49]">
              <img src={hearted} alt="Heart" className="inline h-10 w-10 mr-3" />
               About Dog Home Foundation</p>
            <h2 className="mt-3 max-w-[560px] text-4xl font-bold leading-tight md:text-5xl">
              Helping is Great Virtue for Every Human&apos;s
            </h2>
            <p className="mt-6 max-w-[560px] border-l-2 border-[#ebcc45] pl-5 text-[15px] leading-8 text-slate-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-5 text-[#20214c] sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#2d327a] text-lg text-white"><i className="fa-solid fa-paw"></i>  </span>
                <div>
                  <p className="text-3xl font-bold leading-none">63K</p>
                  <p className="mt-1 text-sm text-slate-600">Made Happy Animal</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#2d327a] text-lg text-white">
                  <img src={locate} alt="Location" className="h-7 w-7 text-lg text-white" />
                </span>
                <div>
                  <p className="text-3xl font-bold leading-none">500+</p>
                  <p className="mt-1 text-sm text-slate-600">Permanent Resident</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#2d327a] text-lg text-white"><i className="fa-solid fa-hand-holding-dollar"></i></span>
                <div>
                  <p className="text-3xl font-bold leading-none">100M+</p>
                  <p className="mt-1 text-sm text-slate-600">Donation Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#2d327a] text-lg text-white"><i className="fa-solid fa-hand-holding-heart"></i></span>
                <div>
                  <p className="text-3xl font-bold leading-none">180+</p>
                  <p className="mt-1 text-sm text-slate-600">Successful Adoption</p>
                </div>
              </div>
            </div>

            <button className="mt-10 rounded-full bg-[#ebcc45] px-10 py-4 text-sm font-bold text-[#20214c] transition hover:bg-[#ddb932]">
              About Us
            </button>
          </div>
        </div>
      </section>
  )
}
