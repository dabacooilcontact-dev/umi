import { COMPANY_INFO } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="ve-chung-toi"
      className="py-16 lg:py-24 bg-[#162119] text-[#FAF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#E2B45A] mb-3">
                {COMPANY_INFO.parentGroup}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight mb-5">
                {COMPANY_INFO.division}
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#D8DED9] mb-8 max-w-xl">
                {COMPANY_INFO.tagline}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15">
              <div>
                <p className="font-mono text-xs text-[#E2B45A] tabular-nums mb-1.5">
                  01
                </p>
                <p className="text-sm font-semibold text-white mb-1">
                  Công nghệ Châu Âu
                </p>
                <p className="text-xs leading-relaxed text-[#B9C4BC]">
                  Dây chuyền trích ly và tinh luyện dầu thực vật hiện đại khép kín.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs text-[#E2B45A] tabular-nums mb-1.5">
                  02
                </p>
                <p className="text-sm font-semibold text-white mb-1">
                  Công nghệ Nano
                </p>
                <p className="text-xs leading-relaxed text-[#B9C4BC]">
                  Giữ lại tối đa hàm lượng Vitamin E và Omega 3-6-9 tự nhiên.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs text-[#E2B45A] tabular-nums mb-1.5">
                  03
                </p>
                <p className="text-sm font-semibold text-white mb-1 tabular-nums">
                  ISO 22000:2018
                </p>
                <p className="text-xs leading-relaxed text-[#B9C4BC]">
                  Tiêu chuẩn quản lý an toàn thực phẩm Quốc tế tại Bắc Ninh.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl overflow-hidden border border-white/15 bg-[#201812]">
              <ResilientImage
                src={COMPANY_INFO.featureImage}
                alt="Hai chai Dầu đậu nành tự nhiên 100% Umi trên nền gỗ cùng bát hạt đậu nành vàng"
                aspectClassName="aspect-[4/3] lg:h-[460px]"
                className="w-full h-full object-contain"
                fallbackTitle="Dầu đậu nành tự nhiên 100% Umi — DABACO OIL"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
