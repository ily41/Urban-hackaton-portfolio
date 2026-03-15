import { useEffect, useState, useRef } from 'react'
import { NAV_LINKS } from '../constants/data'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Navbar() {
  const [open, setOpen]             = useState(false)
  const [active, setActive]         = useState('hero')
  const navRef                      = useRef(null)

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(navRef.current, 
      { y: -76, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )

    // Glassy effect with GSAP
    gsap.to(navRef.current, {
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      backdropFilter: 'blur(12px)',
      paddingTop: '4px',
      paddingBottom: '4px',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
      duration: 0.3,
      scrollTrigger: {
        trigger: 'body',
        start: 'top -20',
        toggleActions: 'play none none reverse',
      }
    })

    const onScroll = () => {
      const ids = ['hero', 'whyus', 'services', 'contact']
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && window.scrollY + 100 >= el.offsetTop) {
          setActive(ids[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.getElementById(href.replace('#', ''))
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  const sectionOf = (href) => href.replace('#', '')

  return (
    <>
      <nav
        ref={navRef}
        id="main-navbar"
        className="fixed top-0 left-0 w-full z-50 bg-white p-3"
      >
        <div className=" mx-auto px-6 md:px-16 h-[76px] flex items-center justify-between">
          <div className='flex items-center gap-20'>

            <a
            href="#hero"
            onClick={(e) => go(e, '#hero')}
            className="flex-shrink-0 cursor-custom"
            aria-label="NIOY Ana Səhifə"
          >
            <img src="/logo.svg" alt="NIOY logo" className="h-[44px] w-auto" />
            </a>

            <ul className="hidden md:flex items-center gap-9 list-none">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = active === sectionOf(href)
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => go(e, href)}
                    className={`
                      relative text-[15px] font-medium text-[#2F2F2F] no-underline
                      pb-1 cursor-custom transition-colors duration-200
                      after:content-[''] after:absolute after:bottom-[-2px]
                      after:left-1/2 after:-translate-x-1/2
                      after:w-[18px] after:h-[3px] after:bg-[#318EDA] after:rounded-full
                      after:transition-transform after:duration-200 after:origin-center
                      ${isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}
                    `}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                  </a>

                </li>
              )
            })}
            </ul>
          </div>

          <a
            href="#download"
            id="nav-cta"
            className="hidden md:inline-flex items-center bg-[#2F2F2F] text-white text-[15px]
                       font-semibold px-8 py-3 rounded-lg cursor-custom no-underline
                       transition-all duration-200 hover:bg-[#1a1a1a] hover:-translate-y-px"
          >
            İndi Yüklə
          </a>

          <button
            id="nav-hamburger"
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-[5px] bg-transparent border-0 p-1 cursor-custom"
            aria-label={open ? 'Menyu bağla' : 'Menyu aç'}
            aria-expanded={open}
          >
            <span className={`block w-6 h-0.5 bg-[#2F2F2F] rounded transition-transform duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#2F2F2F] rounded transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#2F2F2F] rounded transition-transform duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`md:hidden fixed top-[83px] left-0 right-0 bg-white border-b border-gray-100
                    shadow-lg z-40 flex flex-col transition-all duration-300
                    ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
      >
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            onClick={(e) => go(e, href)}
            className={`px-6 py-4 text-base font-medium border-b border-gray-100 last:border-0
                        no-underline cursor-custom transition-colors duration-150
                        ${active === sectionOf(href) ? 'text-[#318EDA]' : 'text-[#2F2F2F]'}`}
          >
            {label}
          </a>
        ))}
        <a
          href="#download"
          onClick={() => setOpen(false)}
          className="mx-5 my-4 bg-[#2F2F2F] text-white text-center py-3.5 rounded-lg
                     font-semibold no-underline cursor-custom"
        >
          İndi Yüklə
        </a>
      </div>
    </>
  )
}
