export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="px-6 md:px-16 mx-auto">
        {/* Header Section */}
        <div 
          data-aos="fade-up"
          className="text-center mb-12 md:mb-16">
          <h2 className="text-[28px] md:text-[36px] font-bold text-[#2F2F2F] mb-6">
            Bizimlə <span className="text-[#318EDA]">Əlaqə</span>
          </h2>
          <p className="text-[#9CA3AF] text-[14px] md:text-[15px] leading-relaxed max-w-[650px] mx-auto">
            Sualınız, təklifiniz və ya əməkdaşlıq ideyanız var? Komandamız sizinlə əlaqə saxlamaqdan məmnun olar. Şəhərləri daha ağıllı və davamlı etmək üçün birlikdə çalışaq.
          </p>
        </div>

        {/* Contact Form Card */}
        <div 
          data-aos="fade-up"
          className="max-w-[900px] mx-auto bg-white rounded-[24px] md:rounded-[40px] border border-gray-100 p-8 md:p-16 shadow-[0_20px_60px_rgba(0,0,0,0.03)] transition-all duration-500 hover:shadow-[0_30px_80px_rgba(0,0,0,0.06)]">
          <form className="space-y-8" onClick={(e) => e.preventDefault()}>
            {/* Top Row: Ad & Soyad */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-[16px] font-bold text-[#2F2F2F]">
                  Ad *
                </label>
                <input
                  type="text"
                  placeholder="Adınızı daxil edin"
                  className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-[#318EDA] transition-colors"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="block text-[16px] font-bold text-[#2F2F2F]">
                  Soyad *
                </label>
                <input
                  type="text"
                  placeholder="Soyadinizi daxil edin"
                  className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-[#318EDA] transition-colors"
                  required
                />
              </div>
            </div>

            {/* Email Row */}
            <div className="space-y-3">
              <label className="block text-[16px] font-bold text-[#2F2F2F]">
                Poçt ünvanı *
              </label>
              <input
                type="email"
                placeholder="youremail@gmail.com"
                className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-[#318EDA] transition-colors"
                required
              />
            </div>

            {/* Message Row */}
            <div className="space-y-3">
              <label className="block text-[16px] font-bold text-[#2F2F2F]">
                Mesaj *
              </label>
              <textarea
                placeholder="Mesajı daxil et"
                className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-[#318EDA] transition-colors min-h-[160px] resize-none"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#2F2F2F] text-white font-bold py-4 rounded-xl transition-all duration-300 hover:bg-[#1a1a1a] hover:scale-[1.01] active:scale-[0.99] text-[16px]"
            >
              Göndər
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
