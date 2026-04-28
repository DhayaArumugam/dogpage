import React from "react";
import crack from '../images/crack.png'
import paper from '../images/paper.png'
import leaf from '../images/leaf.png'
import gift from '../images/gift.png'
export const MonthlyDonation = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#2E3168] text-white">
      <div className="bg-Foundation/Sec/sec-500"><img src={crack} alt="Crack" /></div>
      {/* TOP ROUGH SHAPE */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0000  0 990 200"
          className="w-full h-[100px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C200,100 400,0 700,40 C1000,80 1200,20 1440,60 L1440,0 L0,0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-12 ">
          <div className="w-full   ">
            <p className="text-[#d4bc55] text-[22px] mb-4">Monthly Donation</p>

            <h1 className="text-[50px] md:text-[50px] font-bold leading-[1.05] mb-5 max-w-[780px]">
              Make a Monthly Donation and   
              Make a Difference!
            </h1>

            <p className="text-[#c4c6da] text-[14px] md:text-[16px] leading-relaxed max-w-[760px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          <div className="w-full max-w-[560px] lg:ml-auto lg:mt-8 rounded-[18px] bg-[#f6f6f7] text-[#1c1f2e] p-5 md:p-6 shadow-xl mb-8 ">
            <div className="space-y-4">
              <div>
                <label className="block text-[16px] font-medium mb-2 text-[#121426]">
                  Select A Cause
                </label>
                <div className="relative">
                  <select className="w-full h-12 rounded-full border border-[#9394ab] bg-transparent px-6 pr-12 text-[14px] text-[#2f325d] appearance-none outline-none">
                    <option>Shelter Construction</option>
                    <option>Food Donation</option>
                    <option>Animal Rescue</option>
                  </select>
                  <span className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-[#2f325d] text-[11px]">
                    ▼
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[16px] font-medium mb-2 text-[#121426]">
                  Enter Amount
                </label>
                <input
                  type="text"
                  placeholder="Enter Amount"
                  className="w-full h-12 rounded-full border border-[#d7d8e5] bg-transparent px-6 text-[14px] text-[#2f325d] placeholder:text-[#7e8097] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button className="h-12 rounded-full border border-[#d7c45f] text-[#d7c45f] text-[17px] font-semibold">
                  ₹2000
                </button>
                <button className="h-12 rounded-full border border-[#d7c45f] text-[#d7c45f] text-[17px] font-semibold">
                  ₹4000
                </button>
                <button className="h-12 rounded-full bg-[#353a78] text-white text-[17px] font-semibold">
                  ₹6000
                </button>
                <button className="h-12 rounded-full border border-[#d7c45f] text-[#d7c45f] text-[17px] font-semibold">
                  ₹8000
                </button>
              </div>

              <button className="w-full h-14 rounded-full bg-[#e6c648] text-[#1f2240] text-[20px] font-bold">
                ₹3000/ Donate Monthly
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM WAVE */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none ">
      <svg viewBox="0 0 1440 200" className="w-full">
  <defs>
    <pattern id="paperPattern" patternUnits="userSpaceOnUse" width="1440" height="200">
      <image
        href={paper}
        x="0"
        y="0"
        width="1440"
        height="200"
        preserveAspectRatio="xMidYMid slice"
      />
    </pattern>
  </defs>

  <path
    d="M0,100 C300,200 600,0 900,80 C1200,150 1400,100 1440,120 L1440,200 L0,200 Z"
    fill="url(#paperPattern)"
  />
</svg>
      </div>
      <span className="absolute left-0 bottom-20 "><img src={leaf} alt="leaf" /></span>
      <span className="absolute right-10 bottom-0 "><img src={gift} alt="gift" /></span>
    </section>
  );
};