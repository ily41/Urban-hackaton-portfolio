export default function Services() {
  const row1 = [
    {
      title: 'Ağıllı Marşrut Proqnozu',
      desc: 'AI və məlumat analizi ilə ən sürətli və ən az tıxac olan marşrutları tapın.',
      highlight: true,
    },
    {
      title: 'İnfrastruktur Problemlərinin Bildirilməsi',
      desc: 'Çuxurlar, işləməyən işıqforlar və ya digər şəhər problemlərini platforma vasitəsilə bildirin.',
    },
  ];

  const row2 = [
    {
      title: 'İcma Platforması',
      desc: 'Şəhər problemlərinin həllinə töhfə verən aktiv istifadəçi icmasına qoşulun.',
    },
    {
      title: 'Əlçatanlıq Dəstəyi',
      desc: 'Əlilliyi olan şəxslərin qarşılaşdığı şəhər maneələrini müəyyən edib report etməyə kömək edir.',
    },
    {
      title: 'Mükafat Sistemi',
      desc: 'Problemləri bildirdiyiniz və şəhərin inkişafına töhfə verdiyiniz üçün xal və mükafatlar qazanın.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="px-6 md:px-16 mx-auto">
        {/* Header Section */}
        <div 
          data-aos="fade-up"
          className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
          <h2 className="text-[28px] md:text-[36px] font-bold text-[#2F2F2F]">Xidmətlərimiz</h2>
          <p className="text-[14px] md:text-[15px] leading-relaxed text-[#9CA3AF] max-w-[420px] md:text-right">
            Sadəcə naviqasiya deyil — şəhər hərəkətini və infrastrukturu yaxşılaşdırmaq üçün hazırlanmış alətlər.
          </p>
        </div>

        {/* First Row: 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {row1.map((item, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              className={`p-10 md:p-12 rounded-[24px] border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.06)] transition-all duration-500 min-h-[240px] md:h-[280px] flex flex-col justify-center ${
                item.highlight ? 'bg-gradient-to-br from-[#FFFBF8] to-white' : 'bg-white'
              }`}
            >
              <h3 className="text-[22px] md:text-[24px] font-bold text-[#2F2F2F] mb-4">{item.title}</h3>
              <p className="text-[15px] md:text-[16px] leading-[1.6] text-gray-400 max-w-[340px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Second Row: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {row2.map((item, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              className="p-8 md:p-10 rounded-[20px] border border-gray-100 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.06)] transition-all duration-500 min-h-[220px] md:h-[240px] flex flex-col justify-center"
            >
              <h3 className="text-[18px] md:text-[20px] font-bold text-[#2F2F2F] mb-4">{item.title}</h3>
              <p className="text-[13px] md:text-[14px] leading-[1.6] text-gray-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
