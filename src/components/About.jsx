import React, { useState, useEffect, useRef } from 'react'

const cards = [
  {
    icon: '/images/user.png',
    alt: 'Empower',
    title: 'Empower',
    description: 'We simplify financial management to help businesses thrive.',
  },
  {
    icon: '/images/check.png',
    alt: 'Simplify',
    title: 'Simplify',
    description: 'Making accounting accessible for everyone, regardless of expertise.',
  },
  {
    icon: '/images/idea.png',
    alt: 'Innovate',
    title: 'Innovate',
    description: 'Continuously enhancing our software to meet evolving business needs.',
  },
  {
    icon: '/images/trust.png',
    alt: 'Trust',
    title: 'Trust',
    description: 'Fostering transparency in every transaction for informed decisions.',
  },
]

const About = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isLargeScreen, setIsLargeScreen] = useState(false)
  const touchStartX = useRef(null)
  const touchEndX = useRef(null)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024)
    }
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  const goTo = (index) => {
    if (isTransitioning || index === activeIndex) return
    setIsTransitioning(true)
    setActiveIndex((index + cards.length) % cards.length)
    setTimeout(() => setIsTransitioning(false), 350)
  }

  const goPrev = () => goTo(activeIndex - 1)
  const goNext = () => goTo(activeIndex + 1)

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX
  }

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX
    const delta = touchStartX.current - touchEndX.current
    if (Math.abs(delta) > 50) {
      delta > 0 ? goNext() : goPrev()
    }
  }

  return (
    <section className="py-16 px-4 sm:px-8 lg:px-16 bg-white">
      {/* Heading */}
      <h2 className="text-4xl sm:text-5xl text-[#305728] font-bold leading-tight mb-10 max-w-xl">
        We help businesses grow. Together.
      </h2>

      {/* Main layout: image left, cards right */}
      <div className="flex flex-col lg:flex-row items-center gap-10">

        {/* Right: Cards — grid on lg+, carousel on smaller */}
        <div className="">

          {/* ── LARGE SCREEN: 4-column grid ── */}
          {isLargeScreen ? (
            <div className="grid grid-cols-4 gap-4">
              {cards.map((card) => (
                <Card key={card.title} card={card} />
              ))}
            </div>
          ) : (
            /* ── SMALL / MEDIUM SCREENS: Carousel ── */
            <div
              className="relative overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Slide track */}
              <div
                className="flex transition-transform duration-350 ease-in-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {cards.map((card) => (
                  <div
                    key={card.title}
                    className="min-w-full px-1"
                  >
                    <Card card={card} />
                  </div>
                ))}
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center justify-between mt-5">
                <button
                  onClick={goPrev}
                  aria-label="Previous card"
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-[#305728] text-[#305728] hover:bg-[#305728] hover:text-white transition-colors duration-200 disabled:opacity-40"
                  disabled={isTransitioning}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                {/* Dot indicators */}
                <div className="flex gap-2">
                  {cards.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Go to card ${i + 1}`}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? 'bg-[#305728] scale-125'
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={goNext}
                  aria-label="Next card"
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-[#305728] text-[#305728] hover:bg-[#305728] hover:text-white transition-colors duration-200 disabled:opacity-40"
                  disabled={isTransitioning}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const Card = ({ card }) => (
  <div className="border border-gray-200 rounded-xl p-4 flex flex-col gap-3 h-full shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 bg-white">
    <img src={card.icon} alt={card.alt} className="w-14 h-14 object-contain" />
    <h3 className="text-2xl font-semibold text-gray-800 mt-6">{card.title}</h3>
    <p className="text-gray-500 text-lg leading-relaxed mt-4">{card.description}</p>
  </div>
)

export default About