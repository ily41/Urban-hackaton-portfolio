import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function SubBanner() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="bg-[#2F2F2F] relative overflow-hidden flex items-center min-h-[500px] md:min-h-[600px] py-16 md:py-24">
      {/* Top Right Mask (Dots) */}
      <img
        src="/bg-mask.svg"
        alt=""
        className="hidden md:block absolute top-0 right-0 h-full w-auto object-cover opacity-100 pointer-events-none z-0"
      />

      <div className="container mx-auto md:mx-0 px-6 md:px-0 relative z-10 w-full flex flex-col md:flex-row ">

        {/* Left Illustration (banner.svg) - absolute bottom left */}
        <img
          src="/subBannerRevert.svg"
          alt="City Illustration"
          className="block absolute left-0 top-0 !opacity-40 h-[500px]    object-contain object-bottom pointer-events-none z-10"
          data-aos="fade-right"
        />

        {/* Center Content */}
        <div className="w-full md:ml-20 text-center md:text-left z-20 flex flex-col items-center md:items-start   " data-aos="fade-up">
          <h2 className="text-[32px] md:text-[48px] lg:text-[46px] font-bold text-white mb-6 leading-[1.1] tracking-tight">
            Daha <span className="text-[#318EDA]">Ağıllı</span> Marşrutlar. Daha <br className="hidden md:block" />
            <span className="text-[#318EDA]">Yaxşı</span> Şəhərlər.
          </h2>
          <p className="text-gray-400 text-[16px] md:text-[18px] leading-relaxed mb-10 max-w-[500px] font-medium text-center md:text-left mx-auto md:mx-0">
            AI və məlumat əsaslı həllərlə tıxacları azaltmaq və şəhər infrastrukturunu
            yaxşılaşdırmaq üçün platformamıza qoşulun.
          </p>

          {/* Store Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a href="#" className="transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-block group">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-[52px] md:h-[64px] w-auto shadow-xl rounded-xl bg-black"
              />
            </a>
            <a href="#" className="transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-block group">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="Download on the App Store"
                className="h-[52px] md:h-[64px] w-auto border border-white/10 rounded-xl shadow-xl bg-black"
              />
            </a>
          </div>
        </div>

        {/* Right Illustration (subBanner.svg) - absolute bottom right */}
        <img
          src="/subBanner.svg"
          alt="Nexus App Interfaces"
          className="hidden md:block absolute right-0 top-[-12%] w-[600px] xl:w-[700px] h-auto object-contain pointer-events-none z-10"
 data-aos="fade-left"
        />

      </div>

      {/* Background Subtle Gradient for Depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent pointer-events-none"></div>
    </section>
  );
}
