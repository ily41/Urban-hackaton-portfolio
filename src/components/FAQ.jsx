import { useState } from 'react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(1); // Set second element active by default as in picture

  const faqs = [
    {
      question: 'Platforma necə işləyir?',
      answer: 'Platformamız vasitəsilə şəhər problemlərini bildirmək çox sadədir. Cəmi bir neçə addımda problemi paylaşın, icmaya töhfə verin və mükafat qazanun.',
    },
    {
      question: 'Hansı problemləri report edə bilərəm?',
      answer: 'Platformada 4 əsas kateqoriya mövcuddur: inklüzivlik, infrastruktur, trafik və ekoloji problemlər. Bu kateqoriyalar şəhər mühitinin yaxşılaşdırılmasına kömək edir.',
    },
    {
      question: 'Report etdiyim məlumatlar necə istifadə olunur?',
      answer: 'Toplanan məlumatlar anonimləşdirilir və şəhər infrastrukturunun optimallaşdırılması üçün aidiyyatı qurumlara təqdim edilir.',
    },
    {
      question: 'Mükafat sistemi necə işləyir?',
      answer: 'Hər bir təsdiqlənmiş report üçün xallar qazanırsınız. Bu xalları müxtəlif partnyor şəbəkələrimizdə endirimlər və hədiyyələr üçün istifadə edə bilərsiniz.',
    },
    {
      question: 'Bu platforma şəhərə necə kömək edir?',
      answer: 'Vətəndaş aktivliyini artıraraq problemlərin daha tez aşkarlanmasına və həll olunmasına şərait yaradır, şəhəri daha yaşana bilən edir.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="px-6 md:px-16 mx-auto max-w-[1000px]">
        {/* Header */}
        <h2 
          data-aos="fade-up"
          className="text-[26px] md:text-[32px] font-bold text-[#2F2F2F] text-center mb-10 md:mb-12">
          <span className="text-[#318EDA]">Tez-tez</span> Verilən Suallar
        </h2>

        {/* FAQ List */}
        <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div key={idx} data-aos="fade-up">
                  <div
                    onClick={() => setActiveIndex(isActive ? null : idx)}
                    className={`group relative rounded-xl border border-gray-100 transition-all duration-300 cursor-pointer overflow-hidden ${
                      isActive ? 'bg-[#2F2F2F] border-[#2F2F2F]' : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    {/* Banner image for active state only */}
                    {isActive && (
                      <img
                        src="/banner.svg"
                        alt=""
                        className="absolute right-[-10px] bottom-[-10px] h-[80px] w-auto object-contain opacity-80"
                      />
                    )}

                    <div className="p-6 md:p-8 relative z-10">
                      <div className="flex justify-between items-center gap-4">
                        <h3
                          className={`text-[18px] font-semibold transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-[#2F2F2F]'
                          }`}
                        >
                          {faq.question}
                        </h3>
                        <div className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}>
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className={isActive ? 'text-white' : 'text-[#2F2F2F]'}
                          >
                            <path
                              d="M6 9L12 15L18 9"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>

                      <div
                        className={`transition-all duration-300 overflow-hidden ${
                          isActive ? 'max-h-[200px] mt-4 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="text-[15px] leading-relaxed text-gray-400 max-w-[80%]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
