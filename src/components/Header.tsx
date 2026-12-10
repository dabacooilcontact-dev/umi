import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'trang-chu', label: 'Giới thiệu' },
  { id: 'san-pham', label: 'Thông tin chi tiết' },
  { id: 've-chung-toi', label: 'Công nghệ DABACO' },
  { id: 'lien-he', label: 'Liên hệ' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E1D8]">
      <a
        href="#noi-dung-chinh"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1B3B2B] focus:text-white focus:rounded-md focus:text-sm focus:font-medium"
      >
        Bỏ qua tới nội dung chính
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Official DABACO FOOD - DABACO OIL Logo */}
        <a
          href="#trang-chu"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('trang-chu');
          }}
          aria-label="DABACO FOOD - DABACO OIL"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A14]"
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="DABACO FOOD - DABACO OIL"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Focused single-product nav links */}
        <nav
          aria-label="Điều hướng trang sản phẩm Dầu đậu nành Umi"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F4A43]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="relative py-1 hover:text-[#17201B] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#1B7A3D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A14]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('lien-he')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A14]"
          >
            Liên hệ tư vấn
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E4E1D8] text-[#17201B] hover:bg-[#F2F0EA] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E1D8] bg-white px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="block py-2.5 px-3 text-base font-medium text-[#17201B] hover:bg-[#F2F0EA] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('lien-he')}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors cursor-pointer"
            >
              Liên hệ tư vấn
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
