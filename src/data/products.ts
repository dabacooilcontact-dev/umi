export interface VolumeOption {
  id: string;
  label: string;
  shortLabel: string;
  skuSuffix: string;
  recommendation: string;
  packingType: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductDocument {
  id: string;
  title: string;
  code: string;
  format: string;
  summary: string;
  highlights: string[];
}

export interface EditorialSection {
  index: string;
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
}

export interface RelatedProduct {
  id: string;
  brand: string;
  category: string;
  name: string;
  volumes: string[];
  summary: string;
}

export interface OilProduct {
  id: string;
  sku: string;
  brand: string;
  name: string;
  category: string;
  subCategory: string;
  shortDesc: string;
  nutritionHighlight: string;
  storageGuide: string;
  usageNote: string;
  standardNote: string;
  shelfLife: string;
  standard: string;
  technology: string;
  images: {
    url: string;
    alt: string;
    caption: string;
    fit?: 'cover' | 'contain';
    bgClass?: string;
  }[];
  volumes: VolumeOption[];
  introParagraphs: string[];
  editorialSections: EditorialSection[];
  specifications: ProductSpecRow[];
  usageSteps: {
    method: string;
    temperature: string;
    guidance: string;
  }[];
  documents: ProductDocument[];
}

export const COMPANY_INFO = {
  brand: 'DABACO OIL',
  division: 'DABACO FOOD – DABACO OIL',
  legalName: 'Công ty TNHH dầu thực vật DABACO',
  parentGroup: 'Thuộc Tập đoàn DABACO Việt Nam',
  logoUrl: '/assets/aistudio/image_14de4673.png',
  tagline:
    'Tiên phong ứng dụng công nghệ trích ly & tinh luyện dầu thực vật chuẩn Châu Âu, mang lại nguồn dinh dưỡng tinh khiết và an tâm trọn vẹn cho mọi gia đình.',
  headquarters: 'Cụm công nghiệp Tân Chi, xã Tân Chi, Thành phố Bắc Ninh',
  hotline: '0222.222.1888',
  hotlineTel: 'tel:02222221888',
  email: 'info@dabacooil.com.vn',
  zaloUrl: 'https://zalo.me',
  sourceUrl: 'https://dabacooil.com.vn/san-pham/dau-dau-nanh-umi',
  featureImage: '/assets/aistudio/image_3e5578a7.png',
};

export const UMI_PRODUCT: OilProduct = {
  id: 'umi',
  sku: 'SP00002',
  brand: 'DABACO',
  name: 'Dầu đậu nành Umi',
  category: 'Dầu đậu nành',
  subCategory: 'Dầu ăn tiêu dùng',
  shortDesc:
    'Dầu đậu nành 100% nguyên chất, giàu Vitamin A, E và Omega 3-6-9, không cholesterol, không chất bảo quản.',
  nutritionHighlight:
    'Hầu hết đều giàu Vitamin E, chứa Omega 3-6-9 và được bổ sung thêm Vitamin A (Vitamin A Palmitate) tốt cho tim mạch và thị lực.',
  storageGuide: 'Bảo quản nơi khô ráo và thoáng mát, tránh ánh nắng trực tiếp.',
  usageNote:
    'Đóng nắp kín sau khi sử dụng; nên dùng hết trong vòng 30 ngày sau khi mở nắp.',
  standardNote: 'Đạt chuẩn chất lượng quốc tế ISO 22000:2018.',
  shelfLife: '2 năm kể từ ngày sản xuất',
  standard: 'ISO 22000:2018',
  technology: 'Công nghệ Nano hiện đại & Tinh luyện chuẩn Châu Âu',
  images: [
    {
      url: '/assets/aistudio/image_537cfd8f.png',
      alt: 'Các chai Dầu đậu nành tự nhiên 100% Umi xếp cùng hạt đậu nành hình trái tim biểu trưng cho trái tim khỏe cho mọi nhà',
      caption: 'Tự nhiên 100% · Trái tim khỏe cho mọi nhà',
      fit: 'cover',
      bgClass: 'bg-[#EFECE4]',
    },
    {
      url: '/assets/aistudio/image_3e5578a7.png',
      alt: 'Hai chai Dầu đậu nành Umi 900ml và 1,8 lít đặt trên thớt gỗ cùng bát hạt đậu nành vàng',
      caption: 'Dầu đậu nành Umi Công nghệ Nano · 900ml & 1,8 lít',
      fit: 'contain',
      bgClass: 'bg-[#201812]',
    },
    {
      url: '/assets/aistudio/image_9252fada.png',
      alt: 'Rót Dầu đậu nành Umi vào chảo chế biến món ăn hằng ngày trong gian bếp gia đình',
      caption: 'Linh hoạt chiên, xào, trộn salad & nấu món chay',
      fit: 'cover',
      bgClass: 'bg-[#EFECE4]',
    },
  ],
  volumes: [
    {
      id: '900ml',
      label: 'Chai 900ml',
      shortLabel: '900ml',
      skuSuffix: 'SP00002-900',
      recommendation:
        'Phù hợp với nhu cầu sử dụng dầu ăn hằng ngày của gia đình.',
      packingType: 'Chai PET trong suốt nắp xanh dương kín khí',
    },
    {
      id: '1.8l',
      label: 'Chai 1,8 Lít',
      shortLabel: '1,8 Lít',
      skuSuffix: 'SP00002-1.8L',
      recommendation:
        'Đáp ứng nhu cầu nấu nướng thường xuyên của các gia đình Việt.',
      packingType: 'Chai PET 1,8 Lít dập nổi logo UMI, dễ cầm nắm',
    },
    {
      id: '4.5l',
      label: 'Chai 4,5 Lít',
      shortLabel: '4,5 Lít',
      skuSuffix: 'SP00002-4.5L',
      recommendation:
        'Phù hợp với gia đình có nhu cầu sử dụng nhiều hoặc cần dung tích lớn.',
      packingType: 'Can 4,5 Lít quai xách chịu lực, nắp khóa an toàn',
    },
  ],
  introParagraphs: [
    'Dầu đậu nành cao cấp UMI là sản phẩm dầu ăn có thành phần 100% dầu đậu nành tự nhiên, phù hợp với nhu cầu chế biến món ăn hằng ngày của các gia đình. Sản phẩm cung cấp vitamin E, Omega 3-6-9 và được bổ sung vitamin A Palmitate, góp phần đa dạng hóa nguồn dưỡng chất trong khẩu phần ăn.',
    'Với khả năng ứng dụng linh hoạt trong nhiều phương pháp chế biến như chiên, xào, trộn salad và nấu các món chay, dầu đậu nành UMI là lựa chọn tiện lợi cho người nội trợ, giúp chuẩn bị những bữa ăn phong phú cho cả gia đình.',
  ],
  editorialSections: [
    {
      index: '01',
      title: 'Thông tin sản phẩm dầu đậu nành UMI',
      bullets: [
        { label: 'Tên sản phẩm', text: 'Dầu đậu nành cao cấp UMI.' },
        { label: 'Thành phần', text: '100% dầu đậu nành tự nhiên.' },
        {
          label: 'Thành phần dinh dưỡng',
          text: 'Vitamin E, Omega 3-6-9 và bổ sung vitamin A Palmitate.',
        },
        {
          label: 'Quy cách đóng gói',
          text: 'Chai 900 ml, 1,8 lít và 4,5 lít.',
        },
        { label: 'Hạn sử dụng', text: '2 năm kể từ ngày sản xuất.' },
        {
          label: 'Đối tượng sử dụng',
          text: 'Phù hợp với nhu cầu chế biến món ăn của các gia đình.',
        },
      ],
    },
    {
      index: '02',
      title: 'Giá trị nổi bật của dầu đậu nành UMI',
      bullets: [
        { text: 'Dầu đậu nành tự nhiên 100%.' },
        {
          text: 'Giàu hàm lượng Omega 3-6-9, giàu vitamin E, tốt cho hệ tim mạch.',
        },
        {
          text: 'Sản phẩm không chứa Cholesterol, không Axit béo cấu hình Trans, không chất bảo quản, không chất tạo màu, không hương liệu tạo mùi.',
        },
        {
          text: 'Công nghệ Nano hiện đại giúp giữ lại tối đa hàm lượng dinh dưỡng.',
        },
        {
          text: 'Tiêu chuẩn cao: ISO 22000 - 2018 tiêu chuẩn quản lý an toàn thực phẩm Quốc tế.',
        },
      ],
    },
    {
      index: '03',
      title: 'Đối tượng sử dụng dầu đậu nành UMI',
      paragraphs: [
        'Dầu đậu nành cao cấp UMI phù hợp với các gia đình có nhu cầu sử dụng dầu ăn thường xuyên và mong muốn đa dạng hóa nguồn chất béo trong khẩu phần ăn. Sản phẩm có thể sử dụng trong nhiều công thức nấu nướng, từ các món chiên, xào đến salad và món chay.',
        'Để duy trì chế độ dinh dưỡng cân bằng, người dùng nên sử dụng dầu ăn với lượng hợp lý, kết hợp đa dạng thực phẩm và lựa chọn phương pháp chế biến phù hợp.',
      ],
    },
    {
      index: '04',
      title: 'Quy cách đóng gói tiện lợi',
      paragraphs: [
        'Dầu đậu nành UMI được cung cấp với ba quy cách đóng gói, đáp ứng nhu cầu sử dụng đa dạng:',
        'Các lựa chọn dung tích giúp người tiêu dùng linh hoạt lựa chọn theo nhu cầu sử dụng và điều kiện bảo quản.',
      ],
      bullets: [
        {
          label: 'Chai 900 ml',
          text: 'Phù hợp với nhu cầu sử dụng dầu ăn hằng ngày của gia đình.',
        },
        {
          label: 'Chai 1,8 lít',
          text: 'Đáp ứng nhu cầu nấu nướng thường xuyên.',
        },
        {
          label: 'Chai 4,5 lít',
          text: 'Phù hợp với gia đình có nhu cầu sử dụng nhiều hoặc cần dung tích lớn.',
        },
      ],
    },
    {
      index: '05',
      title: 'Hướng dẫn bảo quản và sử dụng',
      paragraphs: [
        'Để duy trì chất lượng dầu đậu nành UMI, người dùng nên bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và nguồn nhiệt cao. Sau khi sử dụng, cần đậy kín nắp chai để hạn chế tiếp xúc với không khí.',
        'Khi chế biến, nên sử dụng dầu với lượng phù hợp, tránh đun nóng quá mức và không tái sử dụng dầu chiên rán nhiều lần. Người dùng nên kiểm tra hạn sử dụng và hướng dẫn trên nhãn bao bì trước khi sử dụng.',
      ],
    },
    {
      index: '06',
      title: 'Dầu đậu nành cao cấp UMI – Lựa chọn cho bữa ăn gia đình',
      paragraphs: [
        'Với thành phần dầu đậu nành tự nhiên 100%, thông tin dinh dưỡng được giới thiệu và nhiều quy cách đóng gói tiện lợi, dầu đậu nành cao cấp UMI là lựa chọn đáng cân nhắc cho nhu cầu nấu nướng hằng ngày.',
        'Sản phẩm có thể sử dụng trong nhiều món ăn khác nhau, giúp người nội trợ linh hoạt hơn khi chuẩn bị thực đơn cho gia đình. Kết hợp dầu ăn với chế độ dinh dưỡng đa dạng, khẩu phần hợp lý và phương pháp chế biến phù hợp sẽ góp phần xây dựng thói quen ăn uống khoa học.',
        'Dầu đậu nành cao cấp UMI – Đồng hành cùng những bữa ăn thơm ngon, trọn vị cho mọi nhà.',
      ],
    },
  ],
  specifications: [
    { label: 'Mã sản phẩm', value: 'SP00002' },
    { label: 'Nhãn hiệu', value: 'Umi — DABACO OIL' },
    { label: 'Nhóm sản phẩm', value: 'Dầu đậu nành · Dầu ăn tiêu dùng' },
    { label: 'Thành phần chính', value: '100% dầu đậu nành tự nhiên' },
    {
      label: 'Vi chất dinh dưỡng',
      value: 'Vitamin E, Omega 3-6-9 và Vitamin A Palmitate bổ sung',
    },
    {
      label: 'Chỉ tiêu an toàn',
      value: 'Không Cholesterol · Không Axit béo Trans · Không chất bảo quản',
    },
    {
      label: 'Phụ gia tạo màu / mùi',
      value: 'Không chất tạo màu · Không hương liệu tạo mùi',
    },
    {
      label: 'Công nghệ sản xuất',
      value: 'Công nghệ trích ly & tinh luyện chuẩn Châu Âu, công nghệ Nano',
    },
    {
      label: 'Tiêu chuẩn chất lượng',
      value: 'ISO 22000:2018 (Quản lý an toàn thực phẩm Quốc tế)',
    },
    { label: 'Quy cách đóng gói', value: 'Chai 900ml · 1,8 Lít · 4,5 Lít' },
    { label: 'Hạn sử dụng', value: '2 năm kể từ ngày sản xuất' },
    { label: 'Khuyến nghị sau mở nắp', value: 'Dùng hết trong vòng 30 ngày' },
  ],
  usageSteps: [
    {
      method: 'Chiên, xào món ăn hằng ngày',
      temperature: '150°C – 180°C',
      guidance:
        'Sử dụng lượng dầu vừa đủ, tránh đun nóng quá mức và không tái sử dụng dầu chiên rán nhiều lần để giữ trọn chất lượng dinh dưỡng.',
    },
    {
      method: 'Trộn salad & các món nguội',
      temperature: 'Nhiệt độ phòng',
      guidance:
        'Nhờ 100% dầu đậu nành tự nhiên không hương liệu tạo mùi, dễ kết hợp linh hoạt trong món trộn salad và nước sốt.',
    },
    {
      method: 'Nấu các món chay thanh đạm',
      temperature: '140°C – 170°C',
      guidance:
        'Phù hợp cho thực đơn chay hằng ngày, bổ sung nguồn chất béo thực vật giàu Omega 3-6-9, Vitamin E và Vitamin A.',
    },
    {
      method: 'Bảo quản & kiểm tra bao bì',
      temperature: 'Khô ráo, thoáng mát',
      guidance:
        'Tránh ánh nắng trực tiếp và nguồn nhiệt cao; đậy nắp kín ngay sau khi rót, kiểm tra hạn sử dụng và dùng hết trong vòng 30 ngày sau khi mở nắp.',
    },
  ],
  documents: [
    {
      id: 'doc-spec',
      title: 'Hồ sơ thông tin Dầu đậu nành cao cấp UMI (SP00002)',
      code: 'DABACO-UMI-SP00002',
      format: 'Thông số sản phẩm',
      summary:
        'Tổng hợp thành phần 100% dầu đậu nành tự nhiên, Vitamin E, Omega 3-6-9, Vitamin A Palmitate và quy cách 900ml / 1,8 Lít / 4,5 Lít.',
      highlights: [
        'Mã sản phẩm: SP00002',
        'Không Cholesterol · Không Axit béo Trans · Không chất bảo quản',
        'Hạn sử dụng: 2 năm kể từ ngày sản xuất',
      ],
    },
    {
      id: 'doc-iso',
      title: 'Tiêu chuẩn An toàn thực phẩm Quốc tế ISO 22000:2018',
      code: 'ISO-22000-2018-DABACO',
      format: 'Tiêu chuẩn chất lượng',
      summary:
        'Dây chuyền trích ly và tinh luyện dầu thực vật chuẩn Châu Âu kết hợp công nghệ Nano tại Công ty TNHH dầu thực vật DABACO.',
      highlights: [
        'Công nghệ Nano hiện đại giữ lại tối đa hàm lượng dinh dưỡng',
        'Kiểm soát khép kín từ nguyên liệu đầu vào tới đóng chai thành phẩm',
        'Sản xuất tại Cụm công nghiệp Tân Chi, xã Tân Chi, TP. Bắc Ninh',
      ],
    },
    {
      id: 'doc-storage',
      title: 'Hướng dẫn chọn dung tích & bảo quản 30 ngày',
      code: 'DABACO-UMI-GUIDE',
      format: 'Hướng dẫn sử dụng',
      summary:
        'Khuyến nghị lựa chọn chai 900ml, 1,8 Lít, 4,5 Lít theo nhu cầu nấu ăn và quy tắc đậy kín nắp, không tái sử dụng dầu chiên rán nhiều lần.',
      highlights: [
        'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp',
        'Đóng nắp kín ngay sau khi sử dụng; tránh đun nóng quá mức',
        'Nên dùng hết trong vòng 30 ngày sau khi mở nắp',
      ],
    },
  ],
};

export const RELATED_PRODUCTS: RelatedProduct[] = [
  {
    id: 'coba',
    brand: 'Dabaco',
    category: 'Dầu đậu nành',
    name: 'Dầu đậu nành Coba',
    volumes: ['Chai 400ml', '1L', '2L', '5L'],
    summary:
      'Dầu đậu nành tự nhiên 100% giàu Omega 3-6-9, Vitamin E và Vitamin A Palmitate, công nghệ Nano chuẩn Châu Âu.',
  },
  {
    id: 'green-ace',
    brand: 'Dabaco',
    category: 'Dầu đậu nành',
    name: 'Dầu đậu nành tự nhiên Green ACE',
    volumes: ['Chai 400ml', '1L', '2L', '5L'],
    summary:
      'Dầu đậu nành tiêu dùng tinh luyện khép kín theo tiêu chuẩn ISO 22000:2018, phục vụ bữa ăn cân bằng dinh dưỡng.',
  },
];
