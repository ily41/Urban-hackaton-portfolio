import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const title1Ref   = useRef(null)
  const title2Ref   = useRef(null)
  const subtitleRef = useRef(null)
  const btnRef      = useRef(null)
  const imageRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo([title1Ref.current, title2Ref.current],
        { opacity: 0, y: 64 },
        { opacity: 1, y: 0, duration: 0.95, stagger: 0.15 }
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 44 },
        { opacity: 1, y: 0, duration: 0.85 },
        '-=0.7'
      )
      .fromTo(btnRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.6'
      )
      .fromTo(imageRef.current,
        { opacity: 0, x: 90, scale: 0.96 },
        { opacity: 1, x: 0, scale: 1, duration: 1.15, ease: 'power2.out' },
        '-=1.2'
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      className="flex-1 flex items-center overflow-hidden
                 min-h-[70vh] pt-28 pb-0 md:pt-32"
    >
      <div className=" mx-auto px-6 md:px-16 w-full
                      flex flex-col md:flex-row items-center justify-between gap-10">

        <div className="flex-shrink-0 relative z-10 w-full md:w-auto">
          <h1
            ref={title1Ref}
            className="text-[32px] md:text-[52px] leading-[1.12] font-extrabold tracking-[-1px] md:tracking-[-1.5px]
                       text-[#2F2F2F] opacity-0"
          >
            Daha Ağıllı və Yaşana
          </h1>
          <h1
            ref={title2Ref}
            className="text-[32px] md:text-[52px] leading-[1.12] font-extrabold tracking-[-1px] md:tracking-[-1.5px]
                       text-[#2F2F2F] mb-5 opacity-0
                       flex flex-wrap items-center gap-x-2"
          >
            Bilən Şəhərlər
            <img
              src="/cursor.svg"
              alt=""
              aria-hidden="true"
              className="inline-block w-8 md:w-12 translate-y-2 md:translate-y-4 h-8 md:h-12 align-middle ml-1"
            />
          </h1>

          <p
            ref={subtitleRef}
            className="text-[15px] md:text-[17px] leading-[1.68] text-gray-500 mb-8 md:mb-10 max-w-[380px] opacity-0"
          >
            AI əsaslı naviqasiya və icma report sistemi ilə yol hərəkətini
            optimallaşdır və şəhər problemlərinin həllində iştirak et.
          </p>

          <a
            ref={btnRef}
            href="#whyus"
            id="hero-cta"
            className="inline-flex items-center bg-[#2F2F2F] text-white text-[15px]
                       font-semibold px-8 py-3 rounded-lg no-underline cursor-custom
                       transition-all duration-200 hover:bg-[#1a1a1a] hover:-translate-y-0.5
                       opacity-0"
          >
            Daha çox
          </a>
        </div>

        <div
          ref={imageRef}
          className="flex-1 relative md:absolute md:right-0 md:top-[15%] flex items-end justify-center md:justify-end
                    opacity-0 self-center md:self-end w-full md:w-auto mt-8 md:mt-0"
        >
          <img
            src="/banner.svg"
            alt="Bakı şəhəri illüstrasiyası"
            className="w-[80%] md:w-full h-auto object-contain block"
          />
        </div>
      </div>
    </section>
  )
}
