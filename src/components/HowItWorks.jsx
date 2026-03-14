export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Kateqoriya seç',
      desc: 'İnklüzivlik, infrastruktur, trafik və ya ekoloji problemlərdən birini seçərək report etmək istədiyiniz mövzunu müəyyən edin.',
      color: '#318EDA',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      shadow: 'shadow-[0_0_20px_rgba(49,142,218,0.2)]',
    },
    {
      number: '02',
      title: 'Şəkil çək və paylaş',
      desc: 'Problemin şəklini çəkin və istəsəniz qısa şərh əlavə edərək məlumatı platformaya göndərin.',
      color: '#F5933A',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      shadow: 'shadow-[0_0_20px_rgba(245,147,58,0.2)]',
    },
    {
      number: '03',
      title: 'Mükafat qazan',
      desc: 'Problemləri bildirdikcə xal və mükafatlar qazanın və daha yaxşı şəhər mühitinin formalaşmasına töhfə verin.',
      color: '#22C55E',
      bg: 'bg-green-50',
      border: 'border-green-200',
      shadow: 'shadow-[0_0_20px_rgba(34,197,94,0.2)]',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      <div className="px-6 md:px-16 mx-auto">
        {/* Header */}
        <div 
          data-aos="fade-up"
          className="text-center mb-16 md:mb-24">
          <h2 className="text-[28px] md:text-[36px] font-bold text-[#2F2F2F] mb-6">
            Necə <span className="text-[#318EDA]">işləyir</span>
          </h2>
          <p className="text-[#9CA3AF] text-[14px] md:text-[15px] leading-relaxed max-w-[700px] mx-auto">
            Platformamız vasitəsilə şəhər problemlərini bildirmək çox sadədir. Cəmi bir neçə addımda problemi paylaşın, icmaya töhfə verin və mükafat qazanın.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connecting Lines (Desktop only) */}
          <div className="hidden md:block absolute top-14 left-0 w-full h-[2px]">
             <div className="flex justify-around items-center h-full px-[15%]">
                <div className="w-[120px] h-[2px] bg-gray-200"></div>
                <div className="w-[120px] h-[2px] bg-gray-200"></div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                data-aos="fade-up"
                className="flex flex-col items-center text-center">
                {/* Circle */}
                <div
                  className={`w-28 h-28 rounded-full flex items-center justify-center border-[6px]  border-solid ${step.border} bg-white mb-8 relative group transition-all duration-500 hover:scale-105 ${step.shadow}`}
                >
                  <span
                    className="text-[28px] font-bold"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </span>
                  
                  {/* Outer glow ring */}
                  <div className={`absolute -inset-2 rounded-full opacity-20 ${step.bg} -z-10 blur-md`}></div>
                </div>

                {/* Text content */}
                <h3 className="text-[20px] font-bold text-[#2F2F2F] mb-4">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#9CA3AF] max-w-[280px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
