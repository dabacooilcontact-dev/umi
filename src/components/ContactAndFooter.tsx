import { FormEvent, useEffect, useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, OilProduct } from '../data/products';

interface ContactAndFooterProps {
  product: OilProduct;
  selectedVolumeId: string;
  onNavigate: (sectionId: string) => void;
}

export function ContactAndFooter({
  product,
  selectedVolumeId,
  onNavigate,
}: ContactAndFooterProps) {
  const [fullName, setFullName] = useState('');
  const [contactPhoneOrEmail, setContactPhoneOrEmail] = useState('');
  const [volumeChoice, setVolumeChoice] = useState(selectedVolumeId);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const matched = product.volumes.find((v) => v.id === selectedVolumeId);
    if (matched) {
      setVolumeChoice(matched.label);
    }
  }, [product, selectedVolumeId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Vui lòng nhập họ tên hoặc tên đơn vị của bạn.');
      return;
    }

    const contactVal = contactPhoneOrEmail.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const isPhone = /^[0-9.\s+\-()]{8,16}$/.test(contactVal);

    if (!contactVal || (!isEmail && !isPhone)) {
      setErrorMsg('Vui lòng nhập đúng số điện thoại hoặc địa chỉ email liên hệ.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName('');
    setContactPhoneOrEmail('');
    setMessage('');
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <>
      <section id="lien-he" className="py-16 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#556159] mb-1.5">
                  Kết nối với DABACO OIL
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#17201B] mb-3">
                  Liên hệ tư vấn {product.name}
                </h2>
                <p className="text-sm sm:text-base text-[#4A554E] leading-relaxed">
                  Đội ngũ {COMPANY_INFO.legalName} sẵn sàng cung cấp thông tin chi tiết và chính sách phân phối sản phẩm {product.name} ({product.sku}).
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E4E1D8]">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#556159]">
                      Trụ sở chính
                    </p>
                    <p className="text-sm font-medium text-[#17201B] mt-0.5 leading-relaxed">
                      {COMPANY_INFO.headquarters}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#556159]">
                      Hotline
                    </p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-base font-semibold text-[#17201B] tabular-nums">
                        {COMPANY_INFO.hotline}
                      </span>
                      <a
                        href={COMPANY_INFO.hotlineTel}
                        className="text-xs font-semibold text-[#B4770E] hover:underline"
                      >
                        Gọi ngay
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#556159]">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-medium text-[#17201B] hover:text-[#B4770E] transition-colors mt-0.5 inline-block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#1B3B2B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#556159]">
                      Kết nối với DABACO
                    </p>
                    <a
                      href={COMPANY_INFO.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#1B3B2B] hover:text-[#B4770E] transition-colors mt-0.5 inline-block"
                    >
                      Zalo DABACO OIL
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E4E1D8]">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#17201B]">
                      Đã tiếp nhận thông tin tư vấn
                    </h3>
                    <p className="text-sm text-[#4A554E] max-w-md mx-auto leading-relaxed">
                      Cảm ơn <strong>{fullName}</strong> đã quan tâm tới{' '}
                      <strong>{product.name}</strong> ({volumeChoice}). Bộ phận kinh doanh DABACO OIL sẽ liên hệ qua{' '}
                      <span className="font-medium text-[#17201B]">
                        {contactPhoneOrEmail}
                      </span>{' '}
                      trong thời gian sớm nhất.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-2 px-5 py-2.5 text-sm font-medium text-[#17201B] bg-[#F2EFE7] hover:bg-[#E7E2D4] rounded-lg transition-colors cursor-pointer"
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#17201B] mb-1.5"
                        >
                          Họ và tên / Đơn vị
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ví dụ: Nguyễn Minh Anh"
                          className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#D9D5CA] rounded-lg text-[#17201B] placeholder:text-[#88928B] focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-info"
                          className="block text-sm font-medium text-[#17201B] mb-1.5"
                        >
                          Số điện thoại hoặc Email
                        </label>
                        <input
                          id="contact-info"
                          type="text"
                          value={contactPhoneOrEmail}
                          onChange={(e) => setContactPhoneOrEmail(e.target.value)}
                          placeholder="09xx xxx xxx hoặc email@domain.vn"
                          className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#D9D5CA] rounded-lg text-[#17201B] placeholder:text-[#88928B] focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-product"
                          className="block text-sm font-medium text-[#17201B] mb-1.5"
                        >
                          Sản phẩm
                        </label>
                        <input
                          id="contact-product"
                          type="text"
                          readOnly
                          value={`${product.name} (${product.sku})`}
                          className="w-full px-4 py-2.5 text-sm bg-[#F2EFE7] border border-[#D9D5CA] rounded-lg text-[#17201B] font-medium"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-volume"
                          className="block text-sm font-medium text-[#17201B] mb-1.5"
                        >
                          Quy cách đóng gói
                        </label>
                        <select
                          id="contact-volume"
                          value={volumeChoice}
                          onChange={(e) => setVolumeChoice(e.target.value)}
                          className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#D9D5CA] rounded-lg text-[#17201B] focus:outline-none focus:border-[#1B3B2B]"
                        >
                          {product.volumes.map((v) => (
                            <option key={v.id} value={v.label}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#17201B] mb-1.5"
                      >
                        Nội dung yêu cầu
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Nhu cầu tư vấn phân phối, báo giá hoặc thông tin về ${product.name}...`}
                        className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#D9D5CA] rounded-lg text-[#17201B] placeholder:text-[#88928B] focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="text-sm font-medium text-[#9B2C2C]"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-[#556159]">
                        Hoặc gọi trực tiếp Hotline{' '}
                        <a
                          href={COMPANY_INFO.hotlineTel}
                          className="font-medium text-[#17201B] tabular-nums hover:underline"
                        >
                          {COMPANY_INFO.hotline}
                        </a>
                      </p>

                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-semibold text-white bg-[#1B3B2B] hover:bg-[#142C20] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Gửi yêu cầu tư vấn
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focused Footer with Official Logo */}
      <footer className="bg-[#162119] text-[#D8DED9] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="DABACO FOOD - DABACO OIL"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm leading-relaxed text-[#B9C4BC] max-w-md">
                {COMPANY_INFO.parentGroup} - {COMPANY_INFO.tagline}
              </p>
              <div className="pt-1 text-xs text-[#B9C4BC]">
                <span className="font-semibold text-white mr-2">
                  KẾT NỐI VỚI DABACO:
                </span>
                <a
                  href={COMPANY_INFO.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E2B45A] hover:underline"
                >
                  Zalo
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-sm font-semibold text-white">Nội dung trang</p>
              <ul className="space-y-2.5 text-sm text-[#B9C4BC]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('trang-chu')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('san-pham')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Thông tin & Thông số
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('ve-chung-toi')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Công nghệ DABACO OIL
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('lien-he')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Liên hệ
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-sm font-semibold text-white">Liên hệ</p>
              <div className="space-y-2.5 text-sm text-[#B9C4BC]">
                <p>
                  <span className="text-white font-medium">Trụ sở chính: </span>
                  {COMPANY_INFO.headquarters}
                </p>
                <p>
                  <span className="text-white font-medium">Hotline: </span>
                  <span className="tabular-nums">{COMPANY_INFO.hotline}</span>{' '}
                  ·{' '}
                  <a
                    href={COMPANY_INFO.hotlineTel}
                    className="text-[#E2B45A] hover:underline"
                  >
                    Gọi ngay
                  </a>
                </p>
                <p>
                  <span className="text-white font-medium">Email: </span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9AA89E]">
            <p>
              © 2026 DABACO OIL · Thiết kế bởi{' '}
              <a
                href={COMPANY_INFO.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D8DED9] hover:underline"
                title="Mở trong tab mới"
              >
                DOFATECH
              </a>
            </p>
            <p>{COMPANY_INFO.legalName}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
