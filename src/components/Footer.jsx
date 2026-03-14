export default function Footer() {
  return (
    <footer className="bg-[#2F2F2F] text-white pt-20 pb-10 relative overflow-hidden">
      {/* Background Illustration (Flame Towers) */}
      <div className="absolute left-0 bottom-0 pointer-events-none opacity-40 h-[300px] w-auto">
        <img 
          src="/banner.svg" 
          alt="" 
          className="h-full w-auto object-contain object-left-bottom"
        />
      </div>

      <div className="px-6 md:px-16 mx-auto relative z-10">
        <div 
          data-aos="fade-up"
          className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Logo & Social Section */}
          <div className="md:col-span-4 flex flex-col items-start">
            <img src="/logo-white.svg" alt="Nexus Logo" className="h-[50px] md:h-[60px] w-auto mb-4" />
            <h3 className="text-[18px] md:text-[20px] font-semibold mb-6">Nexus</h3>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src="/LinkedIn.svg" alt="LinkedIn" className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src="/Instagram.svg" alt="Instagram" className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src="/tiktok.svg" alt="TikTok" className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-4 flex flex-col items-start md:items-center">
            <div className="flex flex-col items-start">
              <h4 className="text-[16px] md:text-[18px] font-bold mb-6 md:mb-8">Səhifələr</h4>
              <ul className="space-y-3 md:space-y-4">
                <li><a href="#hero" className="text-[#D1D5DB] hover:text-white transition-colors text-[15px] md:text-[16px]">Ana Səhifələr</a></li>
                <li><a href="#whyus" className="text-[#D1D5DB] hover:text-white transition-colors text-[15px] md:text-[16px]">Niyə Biz</a></li>
                <li><a href="#services" className="text-[#D1D5DB] hover:text-white transition-colors text-[15px] md:text-[16px]">Xidmətlərimiz</a></li>
                <li><a href="#contact" className="text-[#D1D5DB] hover:text-white transition-colors text-[15px] md:text-[16px]">Əlaqə</a></li>
              </ul>
            </div>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-4 flex flex-col items-start md:items-center">
             <div className="flex flex-col items-start">
              <h4 className="text-[16px] md:text-[18px] font-bold mb-6 md:mb-8 text-nowrap">Bizimlə əlaqə</h4>
              <ul className="space-y-4 md:space-y-6">
                <li className="flex items-center gap-3">
                  <img src="/Email.svg" alt="" className="w-5 h-5" />
                  <span className="text-[#D1D5DB] text-[15px] md:text-[16px]">nexsus@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <img src="/Mark.svg" alt="" className="w-5 h-5" />
                  <span className="text-[#D1D5DB] text-[15px] md:text-[16px]">Baku, Azerbaijan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white border-opacity-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[13px] md:text-[14px]">
          <p className="text-gray-400">
            Copyright © 2025 Nexus
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-gray-400">
            <span>All Rights Reserved | </span>
            <a href="#" className="text-[#318EDA] hover:underline">Terms and Conditions</a>
            <span> | </span>
            <a href="#" className="text-[#318EDA] hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
