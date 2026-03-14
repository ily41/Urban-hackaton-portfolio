import { useState } from 'react'
import { CARDS } from '../constants/data'

function Card({ card, isActive, onHover, onLeave }) {
  return (
    <article
      id={card.id}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`
        flex flex-col gap-4 rounded-2xl border p-8 transition-all duration-300
        ${isActive
          ? 'border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.10)]'
          : 'border-gray-200 hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
          <img src={card.icon} alt="" width={56} height={56} />
        </div>
        <h3 className="text-[17px] font-bold text-[#2F2F2F] leading-snug">
          {card.title}
        </h3>
      </div>

      <p className="text-[14px] leading-[1.78] text-gray-500 flex-1">
        {card.text}
      </p>

      <a
        href="#"
        className={`
          flex items-center justify-center gap-2 text-[14px] font-semibold
          py-3.5 rounded-lg border-[1.5px] transition-all duration-500 no-underline cursor-custom
          ${isActive
            ? 'bg-[#2F2F2F] text-white border-[#2F2F2F] hover:bg-[#1a1a1a] hover:border-[#1a1a1a]'
            : 'bg-white text-[#2F2F2F] border-gray-200 hover:border-[#2F2F2F]'
          }
        `}
        aria-label={`Learn More – ${card.title}`}
        onClick={(e) => e.preventDefault()}
      >
        Learn More
        <span aria-hidden="true" className="text-base">↗</span>
      </a>
    </article>
  )
}

export default function WhyUs() {
  const [hovered, setHovered] = useState(null)

  const getActive = (idx) => hovered === null ? idx === 0 : hovered === idx

  return (
    <section id="whyus" className="py-24 bg-white">
      <div className=" mx-auto px-6 md:px-16">
        <div
          data-aos="fade-up"
          className="flex items-start justify-between gap-16 mb-16
                        flex-col md:flex-row">
          <div className="flex-shrink-0">
            <h2 className="text-[36px] font-bold text-[#2F2F2F] leading-snug tracking-tight">
              Niyə{' '}
              <span className="text-[#318EDA]">biz?</span>
            </h2>
          </div>
          <p className="text-[15px] leading-[1.78] text-gray-500 max-w-[540px]">
            Biz inanırıq ki, şəhərlər daha sürətli deyil, daha ağıllı hərəkat etməlidir.
            AI əsaslı platformamız tıxacları proqnozlaşdırır, ən optimal marşrutları
            təklif edir və istifadəçilərə infrastruktur problemlərini bildirməyə imkan
            verir. Birlikdə daha davamlı, əlçatan və səmərəli şəhər mühiti yaradırıq.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARDS.map((card, idx) => (
            <div key={card.id}>
              <Card
                card={card}
                isActive={getActive(idx)}
                onHover={() => setHovered(idx)}
                onLeave={() => setHovered(null)}
              />
            </div>

          ))}
        </div>
      </div>
    </section>
  )
}
