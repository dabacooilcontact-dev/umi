import { ArrowRight } from 'lucide-react';
import { RELATED_PRODUCTS } from '../data/products';

interface RelatedProductsSectionProps {
  onJumpToContact: () => void;
}

export function RelatedProductsSection({
  onJumpToContact,
}: RelatedProductsSectionProps) {
  return (
    <section className="py-14 lg:py-16 bg-[#F2EFE7]/60 border-b border-[#E4E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#556159] mb-1.5">
              Danh mục dầu đậu nành DABACO OIL
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#17201B]">
              Sản phẩm cùng nhóm
            </h2>
          </div>

          <button
            type="button"
            onClick={onJumpToContact}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] hover:text-[#B4770E] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Liên hệ tư vấn danh mục</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RELATED_PRODUCTS.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E4E1D8] flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#556159] mb-3">
                  <span className="font-semibold uppercase tracking-wider text-[#1B3B2B]">
                    {item.brand}
                  </span>
                  <span>{item.category}</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#17201B] mb-2.5">
                  {item.name}
                </h3>

                <p className="text-sm text-[#3F4A43] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E1D8] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-[#556159]">
                  <span className="font-medium text-[#17201B] mr-2">
                    Quy cách:
                  </span>
                  <span className="font-mono tabular-nums">
                    {item.volumes.join(' · ')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onJumpToContact}
                  className="text-xs sm:text-sm font-semibold text-[#B4770E] hover:underline cursor-pointer"
                >
                  Nhận báo giá
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
