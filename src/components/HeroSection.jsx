import { useState } from "react";
import cowImage from '../images/cow.png'
import logo from '../images/logo.png'
import person from '../images/person.png'
import solar from '../images/solar.png'

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About Us', id: 'about' },
  { name: 'What We Do', id: 'whatwedo' },
  { name: 'Adopt an Animal', id: 'adopt' },
  { name: 'Success Stories', id: 'stories' },
  { name: 'Careers', id: 'careers' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'Blog', id: 'blog' },
  { name: 'Contact Us', id: 'contact' },
];

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="  relative min-h-screen overflow-hidden bg-[#34398c] text-white">

      {/* Background */}
      <img
        src={cowImage}
        alt="Cow"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1320px] flex-col px-4 md:px-6 py-4">

        {/* Header */}
        <header className="flex items-center justify-between">

          {/* Logo */}
          <img src={logo} className="h-30 w-30" />

          {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium ">

{navItems.map((item, index) => (
  <a
    key={item.id}
    href={`#${item.id}`}
    className={`flex items-center gap-1 transition ${
      index === 0
        ? "text-[#f0c54e] font-semibold"
        : "text-white hover:text-[#f0c54e]"
    }`}
  >
    {item.name}

    {(item.name === "About Us" || item.name === "What We Do") && (
      <span className="text-xs">▼</span>
    )}
  </a>
))}

</nav>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            <img src={person} className="h-15 w-15 rounded-full" />
            <div className="grid"> <span className="text-yellow-400 ">
  Id 154846
</span>
            <span className="text-sm">Siraj Kumar</span></div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </header>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden mt-4 flex flex-col gap-4 bg-black/70 p-4 rounded-lg">
            {navItems.map((item) => (
              <a key={item} href="#" className="hover:text-[#f0c54e]">
                {item}
              </a>
            ))}
          </div>
        )}

        {/* Hero Content */}
        <div className="flex flex-1 items-center justify-center text-center mb-50 ml-20">
          <div className="max-w-[850px]">

            <p className="text-3xl sm:text-4xl md:text-6xl text-[#FFD232] font-[Pacifico]">
              Help, Donate & Fundraise
            </p>

            <p className="mt-4 text-5xl  font-semibold leading-tight">
              Your Contribution is Important
            </p>

            <p className="mt-4 text-xs sm:text-sm md:text-base text-white/80 px-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
            </p>

            <button className="mt-6 md:mt-10 rounded-full border border-[#FFD232] px-6 md:px-10 py-2 md:py-3 text-sm text-white hover:bg-yellow-400 transition">
              Donate Now
            </button>

          </div>
        </div>

        {/* Bottom Button */}
        <div className="mt-6 md:mt-auto flex justify-end">
          <button className="flex items-center gap-2 md:gap-3 rounded-full bg-[#ef632f] px-3 md:px-5 py-2 md:py-3 text-xs md:text-sm ml-50 mb-30">
            <span className="h-8 w-8 md:h-10 md:w-10 flex items-center justify-center rounded-full bg-white text-[#ef632f]">
              <img src={solar} alt="Report" className="h-4 w-4 md:h-5 md:w-5" />
            </span>
            <span>
              Report an ill or <br className="hidden md:block" />
              injured animal
            </span>
          </button>
        </div>

      </div>
    </section>
  )
}