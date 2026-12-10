import { useState } from 'react';
import { FileText, X, Check } from 'lucide-react';
import { OilProduct, ProductDocument } from '../data/products';

export type ProductTabId = 'info' | 'specs' | 'usage' | 'docs';

interface ProductDetailsTabsProps {
  product: OilProduct;
  activeTab: ProductTabId;
  onTabChange: (tab: ProductTabId) => void;
}

const TABS: { id: ProductTabId; label: string }[] = [
  { id: 'info', label: 'Thông tin sản phẩm' },
  { id: 'specs', label: 'Thông số chi tiết' },
  { id: 'usage', label: 'Hướng dẫn sử dụng' },
  { id: 'docs', label: 'Tài liệu' },
];

export function ProductDetailsTabs({
  product,
  activeTab,
  onTabChange,
}: ProductDetailsTabsProps) {
  const [selectedDoc, setSelectedDoc] = useState<ProductDocument | null>(null);

  return (
    <section id="san-pham" className="py-16 lg:py-20 border-b border-[#E4E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Segmented Tab Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E4E1D8]">
          <div>
            <p className="text-xs font-medium text-[#556159] mb-1.5">
              Hồ sơ sản phẩm · {product.sku}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#17201B]">
              Chi tiết {product.name}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Thông tin chi tiết sản phẩm"
            className="flex items-center gap-1.5 p-1 bg-[#F2EFE7] rounded-xl overflow-x-auto max-w-full"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A14] ${
                    isActive
                      ? 'bg-white text-[#17201B] shadow-sm'
                      : 'text-[#4A554E] hover:text-[#17201B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Thông tin sản phẩm */}
        {activeTab === 'info' && (
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F2EFE7]/80 border border-[#E4E1D8]">
                <p className="text-xs font-medium text-[#B4770E] mb-3">
                  Tổng quan dinh dưỡng
                </p>
                <div className="space-y-4 text-base leading-relaxed text-[#2C3530]">
                  {product.introParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E4E1D8]">
                <p className="text-sm font-semibold text-[#17201B] mb-4">
                  Cam kết an toàn tại DABACO OIL
                </p>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4E1D8]">
                    <dt className="text-[#556159]">Tiêu chuẩn chất lượng</dt>
                    <dd className="font-mono font-medium text-[#17201B] tabular-nums">
                      {product.standard}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4E1D8]">
                    <dt className="text-[#556159]">Hạn sử dụng</dt>
                    <dd className="font-medium text-[#17201B] tabular-nums">
                      {product.shelfLife}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#556159]">Khuyên dùng sau mở nắp</dt>
                    <dd className="font-medium text-[#17201B] tabular-nums">
                      Trong vòng 30 ngày
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E4E1D8]">
              {product.editorialSections.map((section) => (
                <article key={section.index} className="py-7 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-mono text-sm font-medium text-[#B4770E] tabular-nums">
                      {section.index}.
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#17201B]">
                      {section.title}
                    </h3>
                  </div>

                  {section.paragraphs && (
                    <div className="space-y-3 text-[15px] sm:text-base leading-relaxed text-[#3F4A43] mb-4">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="space-y-2.5 text-[15px] sm:text-base text-[#3F4A43]">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <Check
                            className="w-4 h-4 text-[#1B3B2B] shrink-0 mt-1.5"
                            aria-hidden="true"
                          />
                          <span>
                            {bullet.label && (
                              <strong className="font-semibold text-[#17201B]">
                                {bullet.label}:{' '}
                              </strong>
                            )}
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Thông số chi tiết */}
        {activeTab === 'specs' && (
          <div className="pt-10 max-w-4xl">
            <p className="text-sm text-[#556159] mb-6">
              Bảng thông số kỹ thuật, thành phần dinh dưỡng và chỉ tiêu an toàn thực phẩm áp dụng cho {product.name}.
            </p>
            <div className="rounded-2xl border border-[#E4E1D8] bg-white overflow-hidden">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-[#E4E1D8]">
                  {product.specifications.map((row) => (
                    <tr
                      key={row.label}
                      className="hover:bg-[#FAF9F6] transition-colors"
                    >
                      <th
                        scope="row"
                        className="py-4 px-5 sm:px-6 text-sm font-semibold text-[#17201B] w-2/5 align-top bg-[#FAF9F6]/60"
                      >
                        {row.label}
                      </th>
                      <td className="py-4 px-5 sm:px-6 text-sm text-[#3F4A43] tabular-nums leading-relaxed">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Hướng dẫn sử dụng */}
        {activeTab === 'usage' && (
          <div className="pt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.usageSteps.map((step, index) => (
                <div
                  key={step.method}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E4E1D8] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="font-mono text-xs font-medium text-[#B4770E] tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-mono text-[#556159] tabular-nums">
                        {step.temperature}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#17201B] mb-2.5">
                      {step.method}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3F4A43]">
                      {step.guidance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Tài liệu */}
        {activeTab === 'docs' && (
          <div className="pt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {product.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-6 rounded-2xl bg-white border border-[#E4E1D8] flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#556159] mb-3">
                      <span className="font-mono tabular-nums">{doc.code}</span>
                      <span>{doc.format}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#17201B] mb-2">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-[#3F4A43] leading-relaxed">
                      {doc.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDoc(doc)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1B3B2B] bg-[#F2EFE7] hover:bg-[#E7E2D4] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Xem nội dung tài liệu</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Document Preview Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#FAF9F6] border border-[#E4E1D8] p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4E1D8]">
              <div>
                <p className="font-mono text-xs text-[#556159] tabular-nums mb-1">
                  {selectedDoc.code} · {selectedDoc.format}
                </p>
                <h3
                  id="doc-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#17201B]"
                >
                  {selectedDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                aria-label="Đóng tài liệu"
                className="p-2 rounded-lg text-[#556159] hover:text-[#17201B] hover:bg-[#F2EFE7] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4">
              <p className="text-sm sm:text-base text-[#3F4A43] leading-relaxed">
                {selectedDoc.summary}
              </p>
              <div className="p-4 rounded-xl bg-white border border-[#E4E1D8]">
                <p className="text-xs font-semibold text-[#17201B] mb-2.5">
                  Nội dung trọng tâm
                </p>
                <ul className="space-y-2 text-sm text-[#3F4A43]">
                  {selectedDoc.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#1B3B2B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E1D8] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors cursor-pointer"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
