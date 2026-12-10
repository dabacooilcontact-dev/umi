import { useState } from 'react';
import { ArrowRight, Check, Phone, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, OilProduct } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductShowcaseProps {
  product: OilProduct;
  selectedVolumeId: string;
  onSelectVolume: (volumeId: string) => void;
  onJumpToDetails: (tabId: 'info' | 'specs' | 'usage' | 'docs') => void;
  onJumpToContact: () => void;
}

export function ProductShowcase({
  product,
  selectedVolumeId,
  onSelectVolume,
  onJumpToDetails,
  onJumpToContact,
}: ProductShowcaseProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const safeImageIndex =
    activeImageIndex < product.images.length ? activeImageIndex : 0;
  const activeImage = product.images[safeImageIndex];

  const activeVolume =
    product.volumes.find((v) => v.id === selectedVolumeId) ||
    product.volumes[1] ||
    product.volumes[0];

  return (
    <section
      id="trang-chu"
      className="pt-6 pb-16 lg:pt-8 lg:pb-20 border-b border-[#E4E1D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Contact & Category Line */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 mb-8 border-b border-[#E4E1D8] text-xs sm:text-sm text-[#556159]">
          <div className="flex flex-wrap items-center gap-2">
            <span>{product.category}</span>
            <span aria-hidden="true" className="text-[#C7C2B5]">
              /
            </span>
            <span>{product.subCategory}</span>
            <span aria-hidden="true" className="text-[#C7C2B5]">
              /
            </span>
            <span className="font-medium text-[#17201B]">{product.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
            <a
              href={COMPANY_INFO.hotlineTel}
              className="inline-flex items-center gap-1.5 font-medium text-[#1B3B2B] hover:text-[#C88A14] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hotline: {COMPANY_INFO.hotline}</span>
            </a>
            <span aria-hidden="true" className="text-[#C7C2B5]">
              ·
            </span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-[#556159] hover:text-[#17201B] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* 2-Column Balanced Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Authentic Coba Product Gallery */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div
              className={`relative flex-1 rounded-2xl overflow-hidden border border-[#E4E1D8] ${
                activeImage.bgClass || 'bg-[#EFECE4]'
              }`}
            >
              <ResilientImage
                key={activeImage.url}
                src={activeImage.url}
                alt={activeImage.alt}
                aspectClassName="aspect-[4/3] lg:h-full"
                className={`w-full h-full ${
                  activeImage.fit === 'contain' ? 'object-contain' : 'object-cover'
                } transition-transform duration-500`}
                fallbackTitle={product.name}
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img, index) => {
                const isSelected = index === safeImageIndex;
                return (
                  <button
                    key={img.url + index}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`group text-left rounded-xl overflow-hidden border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A14] ${
                      isSelected
                        ? 'border-[#1B3B2B] ring-1 ring-[#1B3B2B] bg-white'
                        : 'border-[#E4E1D8] bg-white/70 hover:border-[#B6B1A4]'
                    }`}
                  >
                    <div className="p-2 space-y-2">
                      <div
                        className={`w-full aspect-[4/3] rounded-lg overflow-hidden ${
                          img.bgClass || 'bg-[#F2EFE7]'
                        }`}
                      >
                        <ResilientImage
                          src={img.url}
                          alt={img.alt}
                          aspectClassName="w-full h-full"
                          className={`w-full h-full ${
                            img.fit === 'contain' ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </div>
                      <span className="block text-[11px] sm:text-xs font-medium text-[#3F4A43] group-hover:text-[#17201B] line-clamp-2 leading-snug">
                        {img.caption}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contiguous Product Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-xs sm:text-sm font-medium text-[#1B3B2B]">
                  {COMPANY_INFO.division}
                </span>
                <span className="font-mono text-xs sm:text-sm tabular-nums text-[#556159]">
                  Mã sản phẩm: {product.sku}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#17201B] leading-[1.15] mb-4">
                {product.name}
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#3F4A43] mb-6 max-w-2xl">
                {product.shortDesc}
              </p>

              {/* Interactive Volume Selector */}
              <div className="mb-6 pb-6 border-b border-[#E4E1D8]">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="text-sm font-semibold text-[#17201B]">
                    Quy cách đóng gói
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#556159]">
                    {activeVolume.skuSuffix}
                  </span>
                </div>

                <div
                  className="flex flex-wrap gap-2.5 mb-3"
                  role="group"
                  aria-label="Chọn dung tích sản phẩm Umi"
                >
                  {product.volumes.map((vol) => {
                    const isSelected = vol.id === activeVolume.id;
                    return (
                      <button
                        key={vol.id}
                        type="button"
                        onClick={() => onSelectVolume(vol.id)}
                        aria-pressed={isSelected}
                        className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A14] ${
                          isSelected
                            ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                            : 'bg-white text-[#17201B] border-[#D9D5CA] hover:border-[#1B3B2B]'
                        }`}
                      >
                        {vol.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-sm text-[#4A554E] leading-relaxed">
                  {activeVolume.recommendation}
                </p>
              </div>

              {/* Nutrition, Storage & Usage Notes */}
              <dl className="space-y-4 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-3 text-sm font-semibold text-[#17201B]">
                    Dinh dưỡng
                  </dt>
                  <dd className="sm:col-span-9 text-sm text-[#3F4A43] leading-relaxed">
                    {product.nutritionHighlight}
                  </dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-3 text-sm font-semibold text-[#17201B]">
                    Bảo quản
                  </dt>
                  <dd className="sm:col-span-9 text-sm text-[#3F4A43] leading-relaxed">
                    {product.storageGuide}
                  </dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-3 text-sm font-semibold text-[#17201B]">
                    Lưu ý
                  </dt>
                  <dd className="sm:col-span-9 text-sm text-[#3F4A43] leading-relaxed">
                    {product.usageNote}
                  </dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-3 text-sm font-semibold text-[#17201B]">
                    Tiêu chuẩn
                  </dt>
                  <dd className="sm:col-span-9 text-sm text-[#3F4A43] leading-relaxed tabular-nums">
                    {product.standardNote}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Action Cluster */}
            <div className="pt-4 border-t border-[#E4E1D8] flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B4770E] hover:bg-[#996309] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B2B]"
              >
                <span>Liên hệ đặt hàng & Tư vấn</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onJumpToDetails('specs')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#17201B] bg-white hover:bg-[#F2F0EA] border border-[#D9D5CA] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A14]"
              >
                <span>Xem thông số chi tiết</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 pt-8 border-t border-[#E4E1D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <Check className="w-4 h-4 text-[#B4770E] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#17201B]">
                100% Dầu đậu nành tự nhiên
              </p>
              <p className="text-xs text-[#556159] mt-0.5">
                Không chất bảo quản, không hương liệu tạo mùi
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Check className="w-4 h-4 text-[#B4770E] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#17201B]">
                Không Cholesterol & Trans Fat
              </p>
              <p className="text-xs text-[#556159] mt-0.5">
                Giàu Omega 3-6-9 và Vitamin E cho tim mạch
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Check className="w-4 h-4 text-[#B4770E] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#17201B]">
                Bổ sung Vitamin A Palmitate
              </p>
              <p className="text-xs text-[#556159] mt-0.5">
                Theo khuyến nghị Bộ Y tế, tốt cho thị lực
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck
              className="w-4 h-4 text-[#1B3B2B] shrink-0 mt-1"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#17201B] tabular-nums">
                Tiêu chuẩn {product.standard}
              </p>
              <p className="text-xs text-[#556159] mt-0.5">
                Công nghệ Nano & Tinh luyện chuẩn Châu Âu
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
