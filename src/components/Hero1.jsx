import React from "react";
import dog3 from "../images/dog3.png"; 
import arrow1 from "../images/arrow1.png";
import arrow2 from "../images/arrow2.png";
const Hero1 = () => {
  return (
    <section className="relative h-140 w-full overflow-hidden">

      {/* Background Image */}
      <img
        src={dog3}
        alt="dog"
        className="absolute inset-0 w-full h-screen object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        
        <p className="text-yellow-400 text-lg mb-3">
          Compassion in Action: Join Us Today
        </p>

        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-6">
          Animals Need Your Help <br />
          By Donating Today
        </h1>

        <button className="bg-yellow-500 text-[#1d2235] px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition">
          Become volunteer
        </button>
      </div>

      {/* Left Arrow */}
      <button className="absolute left-30  top-1/2 -translate-y-1/2 text-white text-5xl opacity-80 hover:opacity-100">
        <img src={arrow1} alt="Left Arrow" className="h-full w-full" />
      </button>

      {/* Right Arrow */}
      <button className="absolute right-30 top-1/2 -translate-y-1/2 text-white text-5xl opacity-80 hover:opacity-100">
        <img src={arrow2} alt="Right Arrow" className="h-full w-full" />
      </button>

    </section>
  );
};

export default Hero1;