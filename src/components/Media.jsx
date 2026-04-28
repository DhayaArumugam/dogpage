import React from 'react'
import betterIndiaLogo from '../images/betterIndia.png'
import businessTodayLogo from '../images/businessToday.png'
import hindustanTimesLogo from '../images/hindustanTimes.png'
import indiaTodayLogo from '../images/indiaToday.png'
import indianExpressLogo from '../images/indianExpress.png'
import newsLogo from '../images/News.png'

import dog1 from '../images/dog1.png'
import cow2 from '../images/cow2.png'
import camel from '../images/camel.png'
import dog2 from '../images/dog2.png'
import puppy from '../images/puppy.png'
import cat from '../images/cat.png'

const featuredLogos = [
  { src: indiaTodayLogo, alt: 'India Today' },
  { src: businessTodayLogo, alt: 'Business Today' },
  { src: newsLogo, alt: 'News 18 India' },
  { src: indianExpressLogo, alt: 'The Indian Express' },
  { src: betterIndiaLogo, alt: 'The Better India' },
  { src: hindustanTimesLogo, alt: 'Hindustan Times' },  
]

const animals = [
  dog1,
  cow2,
  camel,
  dog2,
  puppy,
  cat
]

export const Media = () => {
  return (
    <>
      {/* Logo Section */}
     <section className="bg-white">
  <div className="flex justify-around ">
    {featuredLogos.map((item) => (
      <img
        key={item.alt}
        src={item.src}
        alt={item.alt}
        className="h-16  md:h-20 lg:h-24 xl:h-28 w-auto object-contain"
      />
    ))}
  </div>
</section>

      {/* Image Gallery */}
      <section className="bg-white py-8 ">
        <div className="flex justify-between ">
          {animals.map((img, index) => (
            <div
              key={index}
              className="min-w-[240px] h-[400px] overflow-hidden"
            >
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}