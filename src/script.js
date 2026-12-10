/**
 * FORME — Modern Luxury E-commerce
 * Senior Frontend Architecture & Interactive Engine
 * Pure Vanilla JavaScript (ES6+)
 */

'use strict';

/* ==========================================================================
   1. PRODUCT CATALOG DATA (16+ Curated Editorial Luxury Items)
   ========================================================================== */
const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'Áo Blazer Single-Breasted Len Ý',
    category: 'outerwear',
    gender: 'men',
    price: 3450000,
    originalPrice: 4200000,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1471&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1480&auto=format&fit=crop'
    ],
    description: 'Chiếc áo blazer một hàng cúc được cắt may từ 100% len thượng hạng nhập khẩu Biella Ý. Phom dáng thoải mái nhưng sắc nét, lớp lót lụa Cupro mềm mại tạo cảm giác nhẹ nhàng suốt ngày dài.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#171717', '#343837', '#938474'],
    isFeatured: true,
    material: '100% Wool Biella'
  },
  {
    id: 2,
    name: 'Đầm Lụa Tơ Tằm Dáng Suông Phối Dây',
    category: 'dresses',
    gender: 'women',
    price: 2850000,
    originalPrice: 3500000,
    badge: 'SALE',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1546&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?q=80&w=1319&auto=format&fit=crop'
    ],
    description: 'Thiết kế đầm dài chấm gót may từ lụa tơ tằm Mulberry 100% dệt tay. Chi tiết hở lưng tinh tế cùng đường cắt chéo tôn trọn đường cong tự nhiên và sự uyển chuyển khi di chuyển.',
    sizes: ['S', 'M', 'L'],
    colors: ['#D8C9B5', '#171717', '#9A7B4F'],
    isFeatured: true,
    material: '100% Mulberry Silk'
  },
  {
    id: 3,
    name: 'Áo Sơ Mi Lụa Cổ Cuba Minimalist',
    category: 'tops',
    gender: 'men',
    price: 1650000,
    originalPrice: null,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Áo sơ mi cổ Cuba với phom dáng rũ mềm mại đặc trưng. Chất liệu lụa pha tơ nhân tạo hạn chế nhăn tối đa, khuy vỏ ốc tự nhiên được khắc laser chìm tên thương hiệu FORME.',
    sizes: ['M', 'L', 'XL'],
    colors: ['#F5F1EA', '#171717', '#505b63'],
    isFeatured: false,
    material: 'Silk Blend'
  },
  {
    id: 4,
    name: 'Quần Tây Ống Rộng Xếp Ly Đôi Nam',
    category: 'pants',
    gender: 'men',
    price: 1950000,
    originalPrice: 2400000,
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1374&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Quần âu hai ly phía trước mang cảm hứng cổ điển pha lẫn tinh thần đương đại. Cạp cao ôm sát hông, ống suông rũ tự nhiên che khuyết điểm hoàn hảo, kết hợp khóa kéo YKK kim loại cao cấp.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#2F3131', '#C2AF96', '#171717'],
    isFeatured: true,
    material: 'Twill Wool & Viscose'
  },
  {
    id: 5,
    name: 'Áo Khoác Trench Coat Dáng Dài Khuy Đôi',
    category: 'outerwear',
    gender: 'women',
    price: 4200000,
    originalPrice: 4800000,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1620&auto=format&fit=crop'
    ],
    description: 'Thiết kế Trench Coat mang tính biểu tượng của FORME. Vải gabardine chống thấm nước nhẹ, đai thắt eo may thủ công nhấn gọn vóc dáng, ve áo lớn tạo điểm nhấn quyền lực.',
    sizes: ['S', 'M', 'L'],
    colors: ['#D8C9B5', '#171717'],
    isFeatured: true,
    material: 'Water-repellent Gabardine'
  },
  {
    id: 6,
    name: 'Chân Váy Xếp Ly Maxi Dập Nổi Tinh Tế',
    category: 'dresses',
    gender: 'women',
    price: 1850000,
    originalPrice: 2200000,
    badge: 'SALE',
    images: [
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1528&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1376&auto=format&fit=crop'
    ],
    description: 'Chân váy xếp ly nhỏ tỉ mỉ với độ xòe nhẹ thanh tao. Lưng thun co giãn ẩn bên trong phối vải lụa crepe tạo chuyển động nhịp nhàng theo từng bước đi.',
    sizes: ['S', 'M', 'L'],
    colors: ['#FAF8F5', '#171717', '#887B6C'],
    isFeatured: false,
    material: 'Crepe Silk Pleated'
  },
  {
    id: 7,
    name: 'Túi Xách Da Bò Thủ Công The Arc Bag',
    category: 'accessories',
    gender: 'women',
    price: 3890000,
    originalPrice: null,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1469&auto=format&fit=crop'
    ],
    description: 'Được chế tác từ da bê nguyên miếng thuộc thảo mộc tự nhiên tại Tuscany Ý. Phom dáng hình học tối giản, phụ kiện khóa kim loại mạ vàng mờ chải xước độc quyền.',
    sizes: ['One Size'],
    colors: ['#171717', '#8A583A', '#D8C9B5'],
    isFeatured: true,
    material: 'Tuscan Full Grain Leather'
  },
  {
    id: 8,
    name: 'Áo Len Cổ Lọ Dệt Kim Cashmere Nguyên Chất',
    category: 'tops',
    gender: 'women',
    price: 2650000,
    originalPrice: 3200000,
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1528&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1410&auto=format&fit=crop'
    ],
    description: 'Chất liệu len Cashmere khai thác từ cao nguyên Mông Cổ mang đến sự êm ái và giữ ấm tuyệt hảo mà không hề nặng nề. Cổ lọ dệt ribbed ôm vừa vặn, giữ ấm tối ưu trong mùa lạnh.',
    sizes: ['S', 'M', 'L'],
    colors: ['#F5F1EA', '#8E857B', '#171717'],
    isFeatured: false,
    material: '100% Cashmere'
  },
  {
    id: 9,
    name: 'Quần Culottes Linen Tự Nhiên Thắt Đai',
    category: 'pants',
    gender: 'women',
    price: 1450000,
    originalPrice: 1800000,
    badge: 'SALE',
    images: [
      'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=1374&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Làm từ 100% sợi lanh dệt hữu cơ từ vùng Normandy Pháp. Sợi vải thoáng khí mát lạnh, đai thắt vải cùng tông tạo điểm nhấn nhẹ nhàng cho phong cách Parisian Chic phóng khoáng.',
    sizes: ['S', 'M', 'L'],
    colors: ['#EAEAEA', '#D8C9B5', '#171717'],
    isFeatured: false,
    material: '100% French Linen'
  },
  {
    id: 10,
    name: 'Áo Sơ Mi Poplin Cotton Dáng Rộng Cổ Điển',
    category: 'tops',
    gender: 'women',
    price: 1350000,
    originalPrice: null,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=1374&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Chiếc sơ mi trắng kinh điển không thể thiếu trong tủ đồ con nhộng (Capsule Wardrobe). Sợi cotton sợi dài Ai Cập 120s tạo bề mặt đanh mịn, cổ áo đứng giữ phom chỉn chu.',
    sizes: ['S', 'M', 'L'],
    colors: ['#FFFFFF', '#D8C9B5', '#9ab7d3'],
    isFeatured: true,
    material: '100% Egyptian Giza Cotton'
  },
  {
    id: 11,
    name: 'Áo Khoác Bomber Da Lộn Nâu Cognac',
    category: 'outerwear',
    gender: 'men',
    price: 4950000,
    originalPrice: 5600000,
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1495&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Chiếc bomber da lộn dê thượng hạng bề mặt mềm như nhung, màu nâu hổ phách ấm áp. Bo dệt kim len co giãn ở gấu áo và cổ tay cản gió hiệu quả, phong cách nam tính bụi bặm nhưng sang trọng.',
    sizes: ['M', 'L', 'XL'],
    colors: ['#694228', '#2B2B2B'],
    isFeatured: true,
    material: 'Genuine Goat Suede'
  },
  {
    id: 12,
    name: 'Đầm Dệt Kim Len Gân Dáng Dài Ôm Sát',
    category: 'dresses',
    gender: 'women',
    price: 2250000,
    originalPrice: 2800000,
    badge: 'SALE',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1374&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1620&auto=format&fit=crop'
    ],
    description: 'Đầm len gân dệt kim dày dặn định hình vóc dáng tôn dáng nhưng vẫn thoải mái. Thiết kế xẻ tà một bên gối tạo nét quyến rũ ngầm khi sải bước.',
    sizes: ['S', 'M', 'L'],
    colors: ['#171717', '#BFA588', '#545B52'],
    isFeatured: false,
    material: 'Merino Wool & Stretch Yarn'
  },
  {
    id: 13,
    name: 'Thắt Lưng Da Bò Ý Mặt Khóa Đồng Xước',
    category: 'accessories',
    gender: 'men',
    price: 890000,
    originalPrice: 1100000,
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Dây thắt lưng bản 3.2cm làm từ da bò thuộc thảo mộc nguyên khối, cạnh da sơn thủ công 4 lớp. Mặt khóa kim loại đồng thau đúc đặc xử lý chải xước phong hóa tinh tế.',
    sizes: ['90cm', '95cm', '100cm', '105cm'],
    colors: ['#171717', '#4A2E1B'],
    isFeatured: false,
    material: 'Bridle Cowhide Leather'
  },
  {
    id: 14,
    name: 'Kính Râm Acetate Cắt Vát Góc Cạnh FORME',
    category: 'accessories',
    gender: 'women',
    price: 1890000,
    originalPrice: null,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1480&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1470&auto=format&fit=crop'
    ],
    description: 'Gọng kính chế tác thủ công từ vật liệu Cellulose Acetate nguồn gốc thực vật của Mazzucchelli Ý. Tròng kính chống tia UV400 chuẩn quang học bảo vệ mắt tối đa.',
    sizes: ['One Size'],
    colors: ['#171717', '#735843'],
    isFeatured: false,
    material: 'Mazzucchelli Bio-Acetate'
  },
  {
    id: 15,
    name: 'Quần Chino Vải Cotton Nhật Dáng Thon',
    category: 'pants',
    gender: 'men',
    price: 1550000,
    originalPrice: 1900000,
    badge: 'SALE',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1397&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1374&auto=format&fit=crop'
    ],
    description: 'Chất liệu vải Chino dệt chéo Kurabo Nhật Bản nổi tiếng bền bỉ và giữ phom tốt sau nhiều lần giặt. Dáng quần thon gọn nhẹ (Slim Tapered) tôn chiều cao và dễ phối giày.',
    sizes: ['29', '30', '31', '32', '34'],
    colors: ['#D8C9B5', '#242B35', '#404436'],
    isFeatured: false,
    material: 'Kurabo Japanese Chino'
  },
  {
    id: 16,
    name: 'Khăn Choàng Cổ Lụa Họa Tiết Trừu Tượng',
    category: 'accessories',
    gender: 'women',
    price: 990000,
    originalPrice: null,
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1470&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1470&auto=format&fit=crop'
    ],
    description: 'Khăn lụa vuông 90x90cm in kỹ thuật số họa tiết hình học trừu tượng độc quyền của studio FORME. Mép khăn được cuộn tròn và khâu tay hoàn toàn bởi các nghệ nhân lành nghề.',
    sizes: ['90x90cm'],
    colors: ['#C2AF96', '#171717'],
    isFeatured: true,
    material: '100% Silk Twill'
  }
];

/* ==========================================================================
   2. APPLICATION STATE MANAGEMENT
   ========================================================================== */
const AppState = {
  products: [...PRODUCTS_DATA],
  filteredProducts: [...PRODUCTS_DATA],
  currentCategory: 'all',
  currentPriceRange: 'all',
  currentSort: 'default',
  searchQuery: '',
  cart: JSON.parse(localStorage.getItem('FORME_CART')) || [],
  wishlist: JSON.parse(localStorage.getItem('FORME_WISHLIST')) || [],
  orders: JSON.parse(localStorage.getItem('FORME_ORDERS')) || [],
  accountProfile: JSON.parse(localStorage.getItem('FORME_PROFILE')) || {
    fullname: 'Khách hàng FORME',
    phone: '',
    email: '',
    address: ''
  },
  selectedProductForModal: null,
  FREE_SHIPPING_THRESHOLD: 1500000
};

const FALLBACK_IMAGE_DATA_URI =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">' +
      '<rect width="600" height="800" fill="#F5F1EA"/>' +
      '<rect x="24" y="24" width="552" height="752" fill="none" stroke="#D8C9B5" stroke-width="2"/>' +
      '<text x="300" y="395" text-anchor="middle" font-family="Georgia, serif" font-size="42" letter-spacing="10" fill="#171717">FORME</text>' +
      '<text x="300" y="435" text-anchor="middle" font-family="sans-serif" font-size="14" letter-spacing="4" fill="#828282">ATELIER EDITORIAL</text>' +
    '</svg>'
  );

function attachImageFallbacks(root = document) {
  root.querySelectorAll('img').forEach(img => {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = '1';
    img.addEventListener('error', () => {
      if (img.src !== FALLBACK_IMAGE_DATA_URI) {
        img.src = FALLBACK_IMAGE_DATA_URI;
      }
    });
  });
}

/* ==========================================================================
   3. DOM ELEMENT REFERENCES
   ========================================================================== */
const DOM = {
  pageLoader: document.getElementById('page-loader'),
  header: document.getElementById('main-header'),
  navToggle: document.getElementById('nav-toggle'),
  navClose: document.getElementById('nav-close'),
  mainNav: document.getElementById('main-nav'),
  
  // Search
  searchTrigger: document.getElementById('search-trigger'),
  searchModal: document.getElementById('search-modal'),
  searchBackdrop: document.getElementById('search-backdrop'),
  searchClose: document.getElementById('search-close'),
  searchInput: document.getElementById('search-input'),
  searchLiveResults: document.getElementById('search-live-results'),
  quickTags: document.querySelectorAll('.quick-tag'),
  
  // Products & Filter
  productsGrid: document.getElementById('products-grid'),
  emptyState: document.getElementById('empty-state'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  categoryFilters: document.getElementById('category-filters'),
  priceFilter: document.getElementById('price-filter'),
  sortSelect: document.getElementById('sort-select'),
  resultsCountText: document.getElementById('results-count-text'),
  resetFilterBtn: document.getElementById('reset-filter-btn'),
  countAll: document.getElementById('count-all'),
  
  // Cart Drawer
  cartTrigger: document.getElementById('cart-trigger'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartBackdrop: document.getElementById('cart-backdrop'),
  cartClose: document.getElementById('cart-close'),
  cartCountBadge: document.getElementById('cart-count'),
  drawerTotalCount: document.getElementById('drawer-total-count'),
  cartItemsContainer: document.getElementById('cart-items-container'),
  cartEmptyState: document.getElementById('cart-empty-state'),
  cartFooter: document.getElementById('cart-footer'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartShippingFee: document.getElementById('cart-shipping-fee'),
  cartTotalPrice: document.getElementById('cart-total-price'),
  shippingProgressBar: document.getElementById('shipping-progress-bar'),
  shippingText: document.getElementById('shipping-text'),
  shippingRemaining: document.getElementById('shipping-remaining'),
  proceedCheckoutBtn: document.getElementById('proceed-checkout-btn'),
  clearCartBtn: document.getElementById('clear-cart-btn'),
  
  // Product Detail Modal
  productModal: document.getElementById('product-modal'),
  modalBackdrop: document.getElementById('modal-backdrop'),
  modalClose: document.getElementById('modal-close'),
  modalProductContent: document.getElementById('modal-product-content'),
  
  // Checkout Modal
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutBackdrop: document.getElementById('checkout-backdrop'),
  checkoutClose: document.getElementById('checkout-close'),
  checkoutForm: document.getElementById('checkout-form'),
  checkoutOrderItems: document.getElementById('checkout-order-items'),
  checkoutSubtotal: document.getElementById('checkout-subtotal'),
  checkoutShipping: document.getElementById('checkout-shipping'),
  checkoutFinalTotal: document.getElementById('checkout-final-total'),
  submitOrderBtn: document.getElementById('submit-order-btn'),
  
  // Order Success Modal
  orderSuccessModal: document.getElementById('order-success-modal'),
  successBackdrop: document.getElementById('success-backdrop'),
  successContinueBtn: document.getElementById('success-continue-btn'),
  receiptOrderId: document.getElementById('receipt-order-id'),
  receiptName: document.getElementById('receipt-name'),
  receiptPhone: document.getElementById('receipt-phone'),
  receiptAddress: document.getElementById('receipt-address'),
  receiptTotal: document.getElementById('receipt-total'),
  receiptPayment: document.getElementById('receipt-payment'),
  
  // Wishlist
  wishlistTrigger: document.getElementById('wishlist-trigger'),
  wishlistModal: document.getElementById('wishlist-modal'),
  wishlistBackdrop: document.getElementById('wishlist-backdrop'),
  wishlistClose: document.getElementById('wishlist-close'),
  wishlistCount: document.getElementById('wishlist-count'),
  wishlistItemsContainer: document.getElementById('wishlist-items-container'),
  wishlistEmpty: document.getElementById('wishlist-empty'),
  
  // Toast
  toastContainer: document.getElementById('toast-container'),
  
  // Newsletter
  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterFeedback: document.getElementById('newsletter-feedback'),
  
  // Back to Top & Hero
  backToTopBtn: document.getElementById('back-to-top'),
  heroSection: document.querySelector('.hero-section'),
  heroImg: document.getElementById('hero-img')
};

/* ==========================================================================
   4. UTILITY HELPERS
   ========================================================================== */
function formatVND(amount) {
  if (typeof amount !== 'number') return '0₫';
  return amount.toLocaleString('vi-VN') + '₫';
}

function showToast(message, type = 'info', icon = 'fa-solid fa-check') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'success-toast' : ''}`;
  toast.innerHTML = `
    <i class="${icon} toast-icon"></i>
    <span class="toast-msg">${message}</span>
  `;
  DOM.toastContainer.appendChild(toast);
  
  // Trigger entry animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3200);
}

function saveCartToStorage() {
  localStorage.setItem('FORME_CART', JSON.stringify(AppState.cart));
}

function saveWishlistToStorage() {
  localStorage.setItem('FORME_WISHLIST', JSON.stringify(AppState.wishlist));
}

/* ==========================================================================
   5. RENDER FUNCTIONS
   ========================================================================== */
function renderProducts(productsList) {
  DOM.productsGrid.innerHTML = '';
  
  if (productsList.length === 0) {
    DOM.emptyState.classList.remove('hidden');
    DOM.resultsCountText.textContent = `Không tìm thấy sản phẩm nào`;
    return;
  }
  
  DOM.emptyState.classList.add('hidden');
  DOM.resultsCountText.textContent = `Hiển thị ${productsList.length} thiết kế cao cấp`;

  productsList.forEach((product, index) => {
    const isWishlisted = AppState.wishlist.includes(product.id);
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.id = product.id;
    card.style.transitionDelay = `${(index % 8) * 0.08}s`;

    const badgeHTML = product.badge 
      ? `<span class="badge-tag badge-${product.badge.toLowerCase()}">${product.badge}</span>` 
      : '';

    const originalPriceHTML = product.originalPrice 
      ? `<span class="original-price">${formatVND(product.originalPrice)}</span>` 
      : '';

    card.innerHTML = `
      <div class="product-media">
        <div class="product-badges">
          ${badgeHTML}
        </div>
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="Lưu sản phẩm yêu thích">
          <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <img src="${product.images[0]}" alt="${product.name}" class="product-img img-primary" loading="lazy">
        <img src="${product.images[1] || product.images[0]}" alt="${product.name} góc khác" class="product-img img-hover" loading="lazy">
        <div class="card-quick-actions">
          <button class="btn-quick-add" data-id="${product.id}">
            <i class="fa-solid fa-bag-shopping"></i> Thêm Nhanh
          </button>
          <button class="btn-quick-view" data-id="${product.id}" aria-label="Xem chi tiết">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name" data-id="${product.id}">${product.name}</h3>
        <div class="product-price-box">
          <span class="current-price">${formatVND(product.price)}</span>
          ${originalPriceHTML}
        </div>
      </div>
    `;

    DOM.productsGrid.appendChild(card);
    attachImageFallbacks(card);
    
    // Intersection observer trigger for staggered entry
    requestAnimationFrame(() => {
      card.classList.add('card-revealed');
    });
  });
}

function updateCartUI() {
  const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Header Cart Badge
  DOM.cartCountBadge.textContent = totalItems;
  DOM.drawerTotalCount.textContent = totalItems;
  DOM.cartCountBadge.classList.add('bounce');
  setTimeout(() => DOM.cartCountBadge.classList.remove('bounce'), 500);

  // Render items list
  DOM.cartItemsContainer.innerHTML = '';
  
  if (AppState.cart.length === 0) {
    DOM.cartEmptyState.classList.remove('hidden');
    DOM.cartFooter.classList.add('hidden');
  } else {
    DOM.cartEmptyState.classList.add('hidden');
    DOM.cartFooter.classList.remove('hidden');

    AppState.cart.forEach((item) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.name}</h4>
          <span class="cart-item-meta">Size: ${item.size} • Màu: ${item.color}</span>
          <span class="cart-item-price">${formatVND(item.price)}</span>
          <div class="cart-item-actions">
            <button class="item-qty-btn qty-decrease" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">-</button>
            <span class="item-qty-count">${item.quantity}</span>
            <button class="item-qty-btn qty-increase" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}" aria-label="Xóa sản phẩm">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      `;
      DOM.cartItemsContainer.appendChild(itemEl);
    });
  }

  // Calculate Shipping progress
  const shippingFee = subtotal >= AppState.FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 40000;
  const totalPrice = subtotal + shippingFee;

  DOM.cartSubtotal.textContent = formatVND(subtotal);
  DOM.cartShippingFee.textContent = shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee);
  DOM.cartTotalPrice.textContent = formatVND(totalPrice);

  if (subtotal >= AppState.FREE_SHIPPING_THRESHOLD) {
    DOM.shippingText.innerHTML = `<span>🎉 Đơn hàng của bạn đã đủ điều kiện <strong>MIỄN PHÍ VẬN CHUYỂN</strong></span>`;
    DOM.shippingProgressBar.style.width = '100%';
    DOM.shippingProgressBar.style.backgroundColor = 'var(--color-success)';
  } else {
    const remaining = AppState.FREE_SHIPPING_THRESHOLD - subtotal;
    const progressPercent = Math.min(100, Math.round((subtotal / AppState.FREE_SHIPPING_THRESHOLD) * 100));
    DOM.shippingText.innerHTML = `Thêm <strong>${formatVND(remaining)}</strong> để được <strong>MIỄN PHÍ GIAO HÀNG</strong>`;
    DOM.shippingProgressBar.style.width = `${progressPercent}%`;
    DOM.shippingProgressBar.style.backgroundColor = 'var(--color-black)';
  }
}

function updateWishlistUI() {
  DOM.wishlistCount.textContent = AppState.wishlist.length;
  DOM.wishlistItemsContainer.innerHTML = '';

  if (AppState.wishlist.length === 0) {
    DOM.wishlistEmpty.classList.remove('hidden');
    return;
  }
  
  DOM.wishlistEmpty.classList.add('hidden');

  AppState.wishlist.forEach(id => {
    const prod = PRODUCTS_DATA.find(p => p.id === id);
    if (!prod) return;
    const item = document.createElement('div');
    item.className = 'wishlist-item';
    item.innerHTML = `
      <img src="${prod.images[0]}" alt="${prod.name}">
      <div>
        <h4 style="font-size: 0.9rem; font-weight: 600;">${prod.name}</h4>
        <span style="font-size: 0.85rem; color: var(--color-accent); font-weight: 600;">${formatVND(prod.price)}</span>
      </div>
      <button class="btn btn-primary btn-sm add-from-wishlist" data-id="${prod.id}" style="padding: 0.5rem 0.9rem; font-size: 0.72rem;">
        Xem
      </button>
    `;
    DOM.wishlistItemsContainer.appendChild(item);
  });
}

function openProductModal(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === parseInt(productId));
  if (!product) return;
  AppState.selectedProductForModal = product;

  let selectedSize = product.sizes.length === 1 ? product.sizes[0] : null;
  let selectedColor = product.colors[0];
  let qty = 1;

  // Filter 3 related products
  const relatedProducts = PRODUCTS_DATA
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const originalPriceHTML = product.originalPrice 
    ? `<span class="original">${formatVND(product.originalPrice)}</span>` 
    : '';

  const sizeButtonsHTML = product.sizes.map((s) => `
    <button type="button" class="size-btn ${selectedSize === s ? 'active' : ''}" data-size="${s}">${s}</button>
  `).join('');

  const colorSwatchesHTML = product.colors.map((c, idx) => `
    <button type="button" class="color-swatch ${idx === 0 ? 'active' : ''}" data-color="${c}" style="background-color: ${c};" aria-label="Màu sắc"></button>
  `).join('');

  const thumbnailsHTML = product.images.map((img, idx) => `
    <img src="${img}" class="modal-thumb ${idx === 0 ? 'active' : ''}" data-img="${img}" alt="Thumbnail ${idx}">
  `).join('');

  const relatedHTML = relatedProducts.length > 0 ? `
    <div class="modal-related-section">
      <h5>SẢN PHẨM CÙNG BỘ SƯU TẬP</h5>
      <div class="related-items-row">
        ${relatedProducts.map(rel => `
          <div class="related-item-mini" data-id="${rel.id}">
            <img src="${rel.images[0]}" alt="${rel.name}">
            <div>
              <span>${rel.name}</span>
              <strong style="display:block; font-size: 0.75rem; color: var(--color-accent);">${formatVND(rel.price)}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  DOM.modalProductContent.innerHTML = `
    <div class="modal-product-grid">
      <div class="modal-product-gallery">
        <img src="${product.images[0]}" alt="${product.name}" class="modal-main-img" id="modal-main-img">
        <div class="modal-thumbnails">
          ${thumbnailsHTML}
        </div>
      </div>
      <div class="modal-product-details">
        <span class="modal-product-tag">${product.material || product.category}</span>
        <h2 class="modal-product-name">${product.name}</h2>
        <div class="modal-product-price">
          <span class="current">${formatVND(product.price)}</span>
          ${originalPriceHTML}
        </div>
        <p class="modal-product-desc">${product.description}</p>

        <div class="option-group">
          <div class="option-header">
            <span class="option-title">Chọn Kích Thước: <strong id="selected-size-label">${selectedSize || 'Vui lòng chọn'}</strong></span>
            <a href="#" class="size-guide-link" id="size-guide-btn">Bảng size</a>
          </div>
          <div class="size-selector" id="modal-size-selector">
            ${sizeButtonsHTML}
          </div>
          <div class="size-guide-panel hidden" id="size-guide-panel">
            <table class="size-guide-table">
              <thead>
                <tr><th>Size</th><th>Chiều cao (cm)</th><th>Cân nặng (kg)</th><th>Ngực / Eo (cm)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>S</strong></td><td>155 – 165</td><td>46 – 55</td><td>84 / 68</td></tr>
                <tr><td><strong>M</strong></td><td>165 – 173</td><td>56 – 65</td><td>90 / 74</td></tr>
                <tr><td><strong>L</strong></td><td>173 – 180</td><td>66 – 75</td><td>96 / 80</td></tr>
                <tr><td><strong>XL</strong></td><td>180 – 188</td><td>76 – 86</td><td>102 / 86</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="option-group">
          <div class="option-header">
            <span class="option-title">Chọn Tông Màu</span>
          </div>
          <div class="color-selector" id="modal-color-selector">
            ${colorSwatchesHTML}
          </div>
        </div>

        <div class="modal-actions-row">
          <div class="quantity-control">
            <button type="button" class="qty-btn" id="modal-qty-minus">-</button>
            <input type="text" class="qty-input" id="modal-qty-input" value="1" readonly>
            <button type="button" class="qty-btn" id="modal-qty-plus">+</button>
          </div>
          <button type="button" class="btn btn-primary" id="modal-add-to-cart-btn">
            <i class="fa-solid fa-bag-shopping"></i>
            <span>THÊM VÀO GIỎ HÀNG</span>
          </button>
        </div>

        ${relatedHTML}
      </div>
    </div>
  `;

  // Bind events within modal
  const mainImg = document.getElementById('modal-main-img');
  const thumbs = DOM.modalProductContent.querySelectorAll('.modal-thumb');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.src = thumb.dataset.img;
    });
  });

  const sizeBtns = DOM.modalProductContent.querySelectorAll('.size-btn');
  const sizeLabel = document.getElementById('selected-size-label');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      sizeLabel.textContent = selectedSize;
    });
  });

  const colorSwatches = DOM.modalProductContent.querySelectorAll('.color-swatch');
  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      colorSwatches.forEach(c => c.classList.remove('active'));
      swatch.classList.add('active');
      selectedColor = swatch.dataset.color;
    });
  });

  const qtyInput = document.getElementById('modal-qty-input');
  document.getElementById('modal-qty-minus').addEventListener('click', () => {
    if (qty > 1) {
      qty--;
      qtyInput.value = qty;
    }
  });

  document.getElementById('modal-qty-plus').addEventListener('click', () => {
    qty++;
    qtyInput.value = qty;
  });

  // Size guide toggle
  const sizeGuideBtn = document.getElementById('size-guide-btn');
  const sizeGuidePanel = document.getElementById('size-guide-panel');
  if (sizeGuideBtn && sizeGuidePanel) {
    sizeGuideBtn.addEventListener('click', (e) => {
      e.preventDefault();
      sizeGuidePanel.classList.toggle('hidden');
    });
  }

  // Add to cart from modal
  document.getElementById('modal-add-to-cart-btn').addEventListener('click', () => {
    if (!selectedSize) {
      const sizeSelector = document.getElementById('modal-size-selector');
      if (sizeSelector) {
        sizeSelector.classList.remove('size-error-shake');
        void sizeSelector.offsetWidth;
        sizeSelector.classList.add('size-error-shake');
      }
      showToast('Vui lòng chọn kích thước sản phẩm trước!', 'error', 'fa-solid fa-triangle-exclamation');
      return;
    }

    addToCart(product, selectedSize, selectedColor, qty);
    DOM.productModal.classList.remove('active');
    openCartDrawer();
  });

  attachImageFallbacks(DOM.modalProductContent);

  // Switch to related product
  const relatedCards = DOM.modalProductContent.querySelectorAll('.related-item-mini');
  relatedCards.forEach(card => {
    card.addEventListener('click', () => {
      openProductModal(card.dataset.id);
    });
  });

  DOM.productModal.classList.add('active');
}

/* ==========================================================================
   6. CART ACTIONS & LOGIC
   ========================================================================= */
function addToCart(product, size = 'M', color = 'Standard', quantity = 1) {
  const existingItemIndex = AppState.cart.findIndex(
    item => item.id === product.id && item.size === size && item.color === color
  );

  if (existingItemIndex > -1) {
    AppState.cart[existingItemIndex].quantity += quantity;
  } else {
    AppState.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: size,
      color: color,
      quantity: quantity
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`Đã thêm "${product.name}" vào giỏ hàng`, 'success', 'fa-solid fa-bag-shopping');
}

function updateItemQuantity(id, size, color, delta) {
  const itemIndex = AppState.cart.findIndex(
    item => item.id === parseInt(id) && item.size === size && item.color === color
  );

  if (itemIndex > -1) {
    AppState.cart[itemIndex].quantity += delta;
    if (AppState.cart[itemIndex].quantity <= 0) {
      AppState.cart.splice(itemIndex, 1);
      showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info', 'fa-solid fa-trash-can');
    }
    saveCartToStorage();
    updateCartUI();
  }
}

function removeItemFromCart(id, size, color) {
  AppState.cart = AppState.cart.filter(
    item => !(item.id === parseInt(id) && item.size === size && item.color === color)
  );
  saveCartToStorage();
  updateCartUI();
  showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info', 'fa-solid fa-trash-can');
}

function clearEntireCart() {
  if (confirm('Bạn có chắc chắn muốn xóa tất cả sản phẩm trong giỏ hàng?')) {
    AppState.cart = [];
    saveCartToStorage();
    updateCartUI();
    showToast('Giỏ hàng đã được làm trống', 'info', 'fa-solid fa-trash-can');
  }
}

function openCartDrawer() {
  DOM.cartDrawer.classList.add('active');
}

function closeCartDrawer() {
  DOM.cartDrawer.classList.remove('active');
}

/* ==========================================================================
   7. WISHLIST ACTIONS & LOGIC
   ========================================================================== */
function toggleWishlist(productId) {
  const id = parseInt(productId);
  const index = AppState.wishlist.indexOf(id);

  if (index > -1) {
    AppState.wishlist.splice(index, 1);
    showToast('Đã xóa khỏi danh sách yêu thích', 'info', 'fa-regular fa-heart');
  } else {
    AppState.wishlist.push(id);
    showToast('Đã lưu vào danh sách yêu thích', 'success', 'fa-solid fa-heart');
  }

  saveWishlistToStorage();
  updateWishlistUI();
  
  // Update heart buttons on cards
  const cardBtns = document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`);
  cardBtns.forEach(btn => {
    btn.classList.toggle('active', AppState.wishlist.includes(id));
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = AppState.wishlist.includes(id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    }
  });
}

/* ==========================================================================
   8. FILTERING, SEARCHING & SORTING ENGINE
   ========================================================================== */
function applyFiltersAndSort() {
  let result = [...AppState.products];

  // 1. Category Filter
  if (AppState.currentCategory !== 'all') {
    if (AppState.currentCategory === 'men' || AppState.currentCategory === 'women') {
      result = result.filter(p => p.gender === AppState.currentCategory);
    } else {
      result = result.filter(p => p.category === AppState.currentCategory);
    }
  }

  // 2. Price Range Filter
  if (AppState.currentPriceRange !== 'all') {
    if (AppState.currentPriceRange === 'under-1500') {
      result = result.filter(p => p.price < 1500000);
    } else if (AppState.currentPriceRange === '1500-3000') {
      result = result.filter(p => p.price >= 1500000 && p.price <= 3000000);
    } else if (AppState.currentPriceRange === 'over-3000') {
      result = result.filter(p => p.price > 3000000);
    }
  }

  // 3. Search Keyword Filter
  if (AppState.searchQuery.trim() !== '') {
    const q = AppState.searchQuery.toLowerCase().trim();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      (p.material && p.material.toLowerCase().includes(q))
    );
  }

  // 4. Sorting
  if (AppState.currentSort === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (AppState.currentSort === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (AppState.currentSort === 'name-asc') {
    result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  } else if (AppState.currentSort === 'newest') {
    result.sort((a, b) => (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0));
  }

  AppState.filteredProducts = result;
  renderProducts(result);
}

function resetAllFilters() {
  AppState.currentCategory = 'all';
  AppState.currentPriceRange = 'all';
  AppState.currentSort = 'default';
  AppState.searchQuery = '';

  DOM.priceFilter.value = 'all';
  DOM.sortSelect.value = 'default';
  DOM.searchInput.value = '';

  const catBtns = DOM.categoryFilters.querySelectorAll('.cat-btn');
  catBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === 'all');
  });

  applyFiltersAndSort();
  showToast('Đã thiết lập lại toàn bộ bộ lọc', 'info');
}

/* ==========================================================================
   9. CHECKOUT & ORDER FLOW
   ========================================================================== */
function openCheckoutModal() {
  if (AppState.cart.length === 0) {
    showToast('Giỏ hàng đang trống, hãy thêm sản phẩm trước!', 'error', 'fa-solid fa-triangle-exclamation');
    return;
  }

  closeCartDrawer();
  
  // Render order summary in checkout modal
  const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = subtotal >= AppState.FREE_SHIPPING_THRESHOLD ? 0 : 40000;
  const finalTotal = subtotal + shippingFee;

  DOM.checkoutOrderItems.innerHTML = AppState.cart.map(item => `
    <div class="checkout-item-row">
      <div class="checkout-item-title">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <small style="display:block; color: var(--color-gray);">Size: ${item.size} • SL: ${item.quantity}</small>
        </div>
      </div>
      <span>${formatVND(item.price * item.quantity)}</span>
    </div>
  `).join('');

  DOM.checkoutSubtotal.textContent = formatVND(subtotal);
  DOM.checkoutShipping.textContent = shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee);
  DOM.checkoutFinalTotal.textContent = formatVND(finalTotal);

  // Pre-fill saved profile info if fields are empty
  const nameField = document.getElementById('order-fullname');
  const phoneField = document.getElementById('order-phone');
  const emailField = document.getElementById('order-email');
  const addrField = document.getElementById('order-address');
  if (nameField && !nameField.value && AppState.accountProfile.fullname && AppState.accountProfile.fullname !== 'Khách hàng FORME') {
    nameField.value = AppState.accountProfile.fullname;
  }
  if (phoneField && !phoneField.value && AppState.accountProfile.phone) phoneField.value = AppState.accountProfile.phone;
  if (emailField && !emailField.value && AppState.accountProfile.email) emailField.value = AppState.accountProfile.email;
  if (addrField && !addrField.value && AppState.accountProfile.address) addrField.value = AppState.accountProfile.address;

  DOM.checkoutModal.classList.add('active');
}

function validateCheckoutForm() {
  let isValid = true;
  
  const nameInput = document.getElementById('order-fullname');
  const phoneInput = document.getElementById('order-phone');
  const emailInput = document.getElementById('order-email');
  const addressInput = document.getElementById('order-address');

  const errName = document.getElementById('err-fullname');
  const errPhone = document.getElementById('err-phone');
  const errEmail = document.getElementById('err-email');
  const errAddress = document.getElementById('err-address');

  // Reset errors
  [nameInput, phoneInput, emailInput, addressInput].forEach(inp => inp.classList.remove('input-error'));
  [errName, errPhone, errEmail, errAddress].forEach(el => el.textContent = '');

  // Validate Name
  if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
    errName.textContent = 'Vui lòng nhập họ và tên hợp lệ (tối thiểu 2 ký tự)';
    nameInput.classList.add('input-error');
    isValid = false;
  }

  // Validate Phone
  const phoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
  if (!phoneRegex.test(phoneInput.value.trim())) {
    errPhone.textContent = 'Số điện thoại không hợp lệ (ví dụ: 0987654321)';
    phoneInput.classList.add('input-error');
    isValid = false;
  }

  // Validate Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    errEmail.textContent = 'Địa chỉ email không đúng định dạng';
    emailInput.classList.add('input-error');
    isValid = false;
  }

  // Validate Address
  if (!addressInput.value.trim() || addressInput.value.trim().length < 6) {
    errAddress.textContent = 'Vui lòng nhập địa chỉ nhận hàng chi tiết';
    addressInput.classList.add('input-error');
    isValid = false;
  }

  return isValid;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  if (!validateCheckoutForm()) {
    showToast('Vui lòng kiểm tra lại thông tin bị lỗi!', 'error', 'fa-solid fa-triangle-exclamation');
    return;
  }

  // Simulate loading state on confirm button
  DOM.submitOrderBtn.disabled = true;
  DOM.submitOrderBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> <span>ĐANG XỬ LÝ ĐƠN HÀNG...</span>`;

  setTimeout(() => {
    // Generate order ID
    const randomId = 'FORME-' + Math.floor(100000 + Math.random() * 900000);
    const nameVal = document.getElementById('order-fullname').value.trim();
    const phoneVal = document.getElementById('order-phone').value.trim();
    const addressVal = document.getElementById('order-address').value.trim();
    const paymentVal = document.querySelector('input[name="payment-method"]:checked').value === 'cod' 
      ? 'Thanh toán khi nhận hàng (COD)' 
      : 'Chuyển khoản trực tiếp (VietQR)';
    
    const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingFee = subtotal >= AppState.FREE_SHIPPING_THRESHOLD ? 0 : 40000;
    const finalTotal = subtotal + shippingFee;

    // Populate receipt
    DOM.receiptOrderId.textContent = `#${randomId}`;
    DOM.receiptName.textContent = nameVal;
    DOM.receiptPhone.textContent = phoneVal;
    DOM.receiptAddress.textContent = addressVal;
    DOM.receiptTotal.textContent = formatVND(finalTotal);
    DOM.receiptPayment.textContent = paymentVal;

    // Save order to localStorage history
    const newOrder = {
      id: randomId,
      date: new Date().toLocaleDateString('vi-VN'),
      total: finalTotal,
      itemsCount: AppState.cart.reduce((sum, item) => sum + item.quantity, 0),
      status: 'Đang xác nhận'
    };
    AppState.orders.unshift(newOrder);
    localStorage.setItem('FORME_ORDERS', JSON.stringify(AppState.orders));

    // Reset Cart & Close Modal
    AppState.cart = [];
    saveCartToStorage();
    updateCartUI();
    DOM.checkoutForm.reset();
    DOM.checkoutModal.classList.remove('active');

    // Show Success Modal
    DOM.submitOrderBtn.disabled = false;
    DOM.submitOrderBtn.innerHTML = `<span>XÁC NHẬN ĐẶT HÀNG</span> <i class="fa-solid fa-lock"></i>`;
    DOM.orderSuccessModal.classList.add('active');

    showToast(`Đơn hàng #${randomId} đã được đặt thành công!`, 'success', 'fa-solid fa-check-double');
  }, 1200);
}

/* ==========================================================================
   10. SCROLL REVEAL & MOTION OBSERVER
   ========================================================================== */
function setupScrollObserver() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if no observer
    revealElements.forEach(el => el.classList.add('is-visible'));
  }
}

/* ==========================================================================
   11. INITIALIZATION & EVENT BINDINGS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Preloader removal
  setTimeout(() => {
    DOM.pageLoader.classList.add('loaded');
    if (DOM.heroSection) {
      DOM.heroSection.classList.add('loaded');
    }
  }, 800);

  // Initial renders
  DOM.countAll.textContent = PRODUCTS_DATA.length;
  renderProducts(AppState.products);
  updateCartUI();
  updateWishlistUI();
  setupScrollObserver();

  // 1. Sticky Header & Back to top scroll events
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > 50) {
      DOM.header.classList.add('scrolled');
    } else {
      DOM.header.classList.remove('scrolled');
    }

    if (scrollY > 600) {
      DOM.backToTopBtn.classList.add('visible');
    } else {
      DOM.backToTopBtn.classList.remove('visible');
    }

    // Parallax effect on hero background
    if (DOM.heroImg && scrollY < window.innerHeight) {
      DOM.heroImg.style.transform = `translateY(${scrollY * 0.25}px) scale(1.02)`;
    }
  }, { passive: true });

  DOM.backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 2. Mobile Navigation Toggle
  DOM.navToggle.addEventListener('click', () => {
    DOM.mainNav.classList.add('active');
  });

  DOM.navClose.addEventListener('click', () => {
    DOM.mainNav.classList.remove('active');
  });

  // Close mobile nav when clicking a nav-link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      DOM.mainNav.classList.remove('active');
    });
  });

  // Filter Nav buttons from Header & Footer
  document.querySelectorAll('.filter-nav-btn, .footer-filter-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const filter = btn.dataset.filter;
      if (filter) {
        AppState.currentCategory = filter;
        const activeTab = DOM.categoryFilters.querySelector(`[data-category="${filter}"]`);
        if (activeTab) {
          DOM.categoryFilters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
          activeTab.classList.add('active');
        }
        applyFiltersAndSort();
      }
    });
  });

  // 3. Category Filter Tabs Click
  DOM.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    DOM.categoryFilters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    AppState.currentCategory = btn.dataset.category;
    applyFiltersAndSort();
  });

  // 4. Price & Sorting Selects
  DOM.priceFilter.addEventListener('change', (e) => {
    AppState.currentPriceRange = e.target.value;
    applyFiltersAndSort();
  });

  DOM.sortSelect.addEventListener('change', (e) => {
    AppState.currentSort = e.target.value;
    applyFiltersAndSort();
  });

  DOM.resetFilterBtn.addEventListener('click', resetAllFilters);
  DOM.emptyResetBtn.addEventListener('click', resetAllFilters);

  // 5. Search Modal Events
  DOM.searchTrigger.addEventListener('click', () => {
    DOM.searchModal.classList.add('active');
    setTimeout(() => DOM.searchInput.focus(), 150);
  });

  const closeSearch = () => {
    DOM.searchModal.classList.remove('active');
    DOM.searchInput.value = '';
    DOM.searchLiveResults.innerHTML = '';
  };

  DOM.searchClose.addEventListener('click', closeSearch);
  DOM.searchBackdrop.addEventListener('click', closeSearch);

  // Live Search Input handler
  DOM.searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query === '') {
      DOM.searchLiveResults.innerHTML = '';
      return;
    }

    const matches = PRODUCTS_DATA.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.category.toLowerCase().includes(query) ||
      (p.material && p.material.toLowerCase().includes(query))
    );

    if (matches.length === 0) {
      DOM.searchLiveResults.innerHTML = `<p style="padding: 1rem; color: var(--color-gray); font-size: 0.9rem;">Không có sản phẩm nào khớp với "${query}"</p>`;
    } else {
      DOM.searchLiveResults.innerHTML = matches.slice(0, 5).map(prod => `
        <div class="search-result-item" data-id="${prod.id}">
          <img src="${prod.images[0]}" alt="${prod.name}">
          <div class="search-result-info">
            <h4>${prod.name}</h4>
            <span class="price">${formatVND(prod.price)}</span>
          </div>
        </div>
      `).join('');

      DOM.searchLiveResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          closeSearch();
          openProductModal(item.dataset.id);
        });
      });
    }
  });

  // Quick search tags click
  DOM.quickTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const text = tag.dataset.tag;
      DOM.searchInput.value = text;
      DOM.searchInput.dispatchEvent(new Event('input'));
    });
  });

  // 6. Product Card Delegated Clicks (Add to Cart, Quick View, Wishlist, Title)
  DOM.productsGrid.addEventListener('click', (e) => {
    const quickAddBtn = e.target.closest('.btn-quick-add');
    const quickViewBtn = e.target.closest('.btn-quick-view');
    const wishlistBtn = e.target.closest('.wishlist-btn');
    const nameClick = e.target.closest('.product-name');
    const cardMedia = e.target.closest('.product-media');

    if (wishlistBtn) {
      e.stopPropagation();
      toggleWishlist(wishlistBtn.dataset.id);
      return;
    }

    if (quickAddBtn) {
      e.stopPropagation();
      const product = PRODUCTS_DATA.find(p => p.id === parseInt(quickAddBtn.dataset.id));
      if (product) {
        addToCart(product, product.sizes[0], 'Standard', 1);
        openCartDrawer();
      }
      return;
    }

    if (quickViewBtn || nameClick) {
      const id = (quickViewBtn || nameClick).dataset.id;
      openProductModal(id);
      return;
    }

    // On mobile screens, clicking media card opens modal
    if (window.innerWidth <= 680 && cardMedia) {
      const card = cardMedia.closest('.product-card');
      if (card) openProductModal(card.dataset.id);
    }
  });

  // 7. Cart Drawer Open/Close & Quantity Delegation
  DOM.cartTrigger.addEventListener('click', openCartDrawer);
  DOM.cartClose.addEventListener('click', closeCartDrawer);
  DOM.cartBackdrop.addEventListener('click', closeCartDrawer);
  DOM.clearCartBtn.addEventListener('click', clearEntireCart);

  DOM.cartItemsContainer.addEventListener('click', (e) => {
    const increaseBtn = e.target.closest('.qty-increase');
    const decreaseBtn = e.target.closest('.qty-decrease');
    const removeBtn = e.target.closest('.cart-item-remove');

    if (increaseBtn) {
      updateItemQuantity(increaseBtn.dataset.id, increaseBtn.dataset.size, increaseBtn.dataset.color, 1);
    } else if (decreaseBtn) {
      updateItemQuantity(decreaseBtn.dataset.id, decreaseBtn.dataset.size, decreaseBtn.dataset.color, -1);
    } else if (removeBtn) {
      removeItemFromCart(removeBtn.dataset.id, removeBtn.dataset.size, removeBtn.dataset.color);
    }
  });

  // Close cart drawer button in empty state
  DOM.cartEmptyState.querySelector('.close-cart-btn').addEventListener('click', () => {
    closeCartDrawer();
  });

  // 8. Wishlist Modal Events
  DOM.wishlistTrigger.addEventListener('click', () => {
    DOM.wishlistModal.classList.add('active');
  });
  DOM.wishlistClose.addEventListener('click', () => DOM.wishlistModal.classList.remove('active'));
  DOM.wishlistBackdrop.addEventListener('click', () => DOM.wishlistModal.classList.remove('active'));

  DOM.wishlistItemsContainer.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-from-wishlist');
    if (addBtn) {
      DOM.wishlistModal.classList.remove('active');
      openProductModal(addBtn.dataset.id);
    }
  });

  // 9. Account Modal (FORME Private Club)
  const accountTrigger = document.getElementById('account-trigger');
  const accountModal = document.getElementById('account-modal');
  const accountClose = document.getElementById('account-close');
  const accountBackdrop = document.getElementById('account-backdrop');
  const accountProfileForm = document.getElementById('account-profile-form');
  const accountOrdersList = document.getElementById('account-orders-list');
  const accountOrdersCount = document.getElementById('account-orders-count');
  const accountDisplayName = document.getElementById('account-display-name');

  function renderAccountModalData() {
    if (!accountModal) return;
    const p = AppState.accountProfile;
    if (accountDisplayName) accountDisplayName.textContent = p.fullname || 'Khách hàng FORME';
    const accName = document.getElementById('acc-fullname');
    const accPhone = document.getElementById('acc-phone');
    const accEmail = document.getElementById('acc-email');
    const accAddress = document.getElementById('acc-address');
    if (accName) accName.value = p.fullname === 'Khách hàng FORME' ? '' : (p.fullname || '');
    if (accPhone) accPhone.value = p.phone || '';
    if (accEmail) accEmail.value = p.email || '';
    if (accAddress) accAddress.value = p.address || '';

    if (accountOrdersCount) accountOrdersCount.textContent = AppState.orders.length;
    if (accountOrdersList) {
      if (AppState.orders.length === 0) {
        accountOrdersList.innerHTML = '<p style="color: var(--color-gray); font-size: 0.88rem; text-align: center; padding: 1.5rem 0;">Bạn chưa có đơn hàng nào tại FORME.</p>';
      } else {
        accountOrdersList.innerHTML = AppState.orders.map(order => `
          <div class="account-order-card">
            <div class="account-order-top">
              <span class="account-order-id">#${order.id}</span>
              <span class="account-order-status">${order.status}</span>
            </div>
            <div class="account-order-meta">
              <span>${order.date} • ${order.itemsCount} sản phẩm</span>
              <strong>${formatVND(order.total)}</strong>
            </div>
          </div>
        `).join('');
      }
    }
  }

  if (accountTrigger && accountModal) {
    accountTrigger.addEventListener('click', () => {
      renderAccountModalData();
      accountModal.classList.add('active');
    });
    if (accountClose) accountClose.addEventListener('click', () => accountModal.classList.remove('active'));
    if (accountBackdrop) accountBackdrop.addEventListener('click', () => accountModal.classList.remove('active'));

    accountModal.querySelectorAll('.account-tab-btn').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        accountModal.querySelectorAll('.account-tab-btn').forEach(b => b.classList.remove('active'));
        accountModal.querySelectorAll('.account-tab-panel').forEach(p => p.classList.remove('active'));
        tabBtn.classList.add('active');
        const panel = document.getElementById(`acc-panel-${tabBtn.dataset.accTab}`);
        if (panel) panel.classList.add('active');
      });
    });

    if (accountProfileForm) {
      accountProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        AppState.accountProfile = {
          fullname: document.getElementById('acc-fullname').value.trim() || 'Khách hàng FORME',
          phone: document.getElementById('acc-phone').value.trim(),
          email: document.getElementById('acc-email').value.trim(),
          address: document.getElementById('acc-address').value.trim()
        };
        localStorage.setItem('FORME_PROFILE', JSON.stringify(AppState.accountProfile));
        renderAccountModalData();
        showToast('Đã lưu thông tin hội viên FORME!', 'success', 'fa-solid fa-check');
      });
    }
  }

  // 10. Product Modal Close
  DOM.modalClose.addEventListener('click', () => DOM.productModal.classList.remove('active'));
  DOM.modalBackdrop.addEventListener('click', () => DOM.productModal.classList.remove('active'));

  // 11. Checkout Modal & Submit
  DOM.proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
  DOM.checkoutClose.addEventListener('click', () => DOM.checkoutModal.classList.remove('active'));
  DOM.checkoutBackdrop.addEventListener('click', () => DOM.checkoutModal.classList.remove('active'));
  DOM.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  // Success Modal
  DOM.successContinueBtn.addEventListener('click', () => {
    DOM.orderSuccessModal.classList.remove('active');
    window.location.hash = '#products';
  });
  DOM.successBackdrop.addEventListener('click', () => DOM.orderSuccessModal.classList.remove('active'));

  // 12. Newsletter Form
  DOM.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailVal = DOM.newsletterEmail.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailVal)) {
      DOM.newsletterFeedback.className = 'form-feedback error';
      DOM.newsletterFeedback.textContent = 'Vui lòng nhập định dạng email hợp lệ (ví dụ: client@forme.vn)';
      return;
    }

    DOM.newsletterFeedback.className = 'form-feedback success';
    DOM.newsletterFeedback.innerHTML = '🎉 Cảm ơn bạn! Mã ưu đãi <strong>FORME10</strong> đã được gửi đến hộp thư.';
    DOM.newsletterEmail.value = '';
    showToast('Đăng ký nhận bản tin thành công!', 'success', 'fa-solid fa-paper-plane');
  });

  // 13. Policy links feedback
  document.querySelectorAll('.policy-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const policyType = link.dataset.policy;
      let text = 'Chính sách bảo mật và tiêu chuẩn dịch vụ khách hàng 24/7 của FORME.';
      if (policyType === 'shipping') text = 'Miễn phí giao hàng hỏa tốc toàn quốc cho đơn hàng từ 1.500.000₫.';
      if (policyType === 'returns') text = 'Chính sách đổi trả linh hoạt trong vòng 14 ngày khi sản phẩm còn nguyên tag.';
      if (policyType === 'warranty') text = 'Bảo hành đường may trọn đời & hướng dẫn giặt hấp chuyên biệt cho lụa, cashmere.';
      if (policyType === 'bespoke') text = 'Dịch vụ may đo Bespoke tại Flagship Saigon: Đặt lịch hẹn trước 48 giờ.';
      if (policyType === 'terms') text = 'Thông tin khách hàng được mã hóa và bảo mật tuyệt đối theo tiêu chuẩn FORME.';
      showToast(text, 'info', 'fa-solid fa-circle-info');
    });
  });

  // 14. Keyboard Esc key listener for modal closures
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      DOM.searchModal.classList.remove('active');
      DOM.productModal.classList.remove('active');
      DOM.cartDrawer.classList.remove('active');
      DOM.checkoutModal.classList.remove('active');
      DOM.wishlistModal.classList.remove('active');
      DOM.orderSuccessModal.classList.remove('active');
      if (accountModal) accountModal.classList.remove('active');
      DOM.mainNav.classList.remove('active');
    }
  });

  attachImageFallbacks(document);

  // 15. INITIALIZE UNSEEN STUDIO MOTION & 3D WEBGL SUITE
  initUnseenMotionSuite();
});

/* ==========================================================================
   12. LUXURY EDITORIAL MOTION & PAGE TRANSITION SUITE
   - Clean, natural, lag-free smooth navigation
   - Smooth sliding underline indicator tracking active nav item
   - Interactive 3D Product Atelier Showcase (Inspired by Prague Nhat Len)
   - Real-time 360° rotation, color customization, zoom & controls
   - Editorial Runway Hero Auto/Manual Slider
   - Lenis Smooth Scroll 60fps
   - Subtle Silk Shimmer Ambient Canvas
   ========================================================================== */
function initUnseenMotionSuite() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A. Minimalist Preloader
  initEditorialLoader(prefersReducedMotion);

  // B. Silky Smooth Page Transition Dimmer & Link Handling
  initPageTransitions(prefersReducedMotion);

  // C. Sliding Underline Indicator (Auto-tracks on Click & Scroll)
  initNavSlidingIndicator();

  // D. Interactive 3D Product Atelier Showcase
  init3DProductShowcase();

  // E. Editorial Runway Slider
  initEditorialRunwaySlider(prefersReducedMotion);

  // F. Lenis Smooth Scroll Integration (Single 60fps loop)
  if (!prefersReducedMotion) {
    initLenisSmoothScroll();
  }
}

/**
 * A. Editorial Minimalist Preloader
 */
function initEditorialLoader(prefersReducedMotion = false) {
  const percEl = document.getElementById('loader-perc');
  const barEl = document.querySelector('.loader-bar');
  if (!percEl || !barEl) return;

  if (prefersReducedMotion) {
    if (DOM.pageLoader) DOM.pageLoader.classList.add('loaded');
    if (DOM.heroSection) DOM.heroSection.classList.add('loaded');
    updateNavIndicatorPosition();
    return;
  }

  let current = 0;
  const timer = setInterval(() => {
    current += Math.floor(Math.random() * 12) + 8;
    if (current >= 100) {
      current = 100;
      clearInterval(timer);
      percEl.textContent = '100';
      barEl.style.width = '100%';
      setTimeout(() => {
        if (DOM.pageLoader) DOM.pageLoader.classList.add('loaded');
        if (DOM.heroSection) DOM.heroSection.classList.add('loaded');
        triggerHeroTextStagger();
        updateNavIndicatorPosition();
      }, 220);
    } else {
      percEl.textContent = current < 10 ? `0${current}` : `${current}`;
      barEl.style.width = `${current}%`;
    }
  }, 18);
}

function triggerHeroTextStagger() {
  if (typeof gsap !== 'undefined') {
    gsap.fromTo('.hero-title-line', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power2.out' }
    );
    gsap.fromTo('.hero-description',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.25, ease: 'power2.out' }
    );
    gsap.fromTo('.hero-cta',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.4, ease: 'power2.out' }
    );
    gsap.fromTo('.hero-floating-card',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, delay: 0.5, ease: 'power2.out' }
    );
  }
}

/**
 * B. Silky Smooth Page Transition (Fast, Natural, No Heavy Lag)
 */
function initPageTransitions() {
  const overlay = document.getElementById('page-transition');
  // Only apply overlay transition to non-nav triggers (e.g. promo links)
  const transitionTriggers = document.querySelectorAll('.transition-trigger:not(.nav-link)');

  transitionTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const targetHash = trigger.getAttribute('href');
      if (!targetHash || !targetHash.startsWith('#')) return;

      e.preventDefault();
      const targetSection = document.querySelector(targetHash);
      if (!targetSection) return;

      if (overlay) {
        overlay.classList.add('active');
        setTimeout(() => {
          if (window.formeLenis) {
            window.formeLenis.scrollTo(targetSection, { offset: -70, duration: 1.1 });
          } else {
            targetSection.scrollIntoView({ behavior: 'smooth' });
          }

          const filterVal = trigger.getAttribute('data-filter');
          if (filterVal) {
            AppState.currentCategory = filterVal;
            const activeTab = DOM.categoryFilters.querySelector(`[data-category="${filterVal}"]`);
            if (activeTab) {
              DOM.categoryFilters.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
              activeTab.classList.add('active');
            }
            applyFiltersAndSort();
          }

          setTimeout(() => {
            overlay.classList.remove('active');
          }, 200);
        }, 180);
      } else {
        if (window.formeLenis) {
          window.formeLenis.scrollTo(targetSection, { offset: -70, duration: 1.1 });
        } else {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

/**
 * C. Smooth Sliding Underline Indicator (Tracks Active Menu Item & Real-Time Smooth Scroll)
 */
let updateNavIndicatorPosition = () => {};
let onNavScrollTrack = () => {};

function initNavSlidingIndicator() {
  const navList = document.getElementById('nav-list');
  const indicator = document.getElementById('nav-indicator');
  const links = document.querySelectorAll('.nav-link');
  if (!navList || !indicator || links.length === 0) return;

  function setIndicatorToLink(link) {
    if (!link) {
      indicator.style.opacity = '0';
      return;
    }
    const navRect = navList.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    const left = linkRect.left - navRect.left;
    const width = linkRect.width;

    indicator.style.opacity = '1';
    indicator.style.width = `${width}px`;
    indicator.style.transform = `translateX(${left}px)`;
  }

  updateNavIndicatorPosition = () => {
    const activeLink = document.querySelector('.nav-link.active');
    if (activeLink && window.innerWidth > 1024) {
      setIndicatorToLink(activeLink);
    } else {
      indicator.style.opacity = '0';
    }
  };

  // Hover preview & smooth glide on click
  links.forEach(link => {
    link.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1024) setIndicatorToLink(link);
    });

    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetSection = document.querySelector(href);
        if (targetSection) {
          e.preventDefault();
          links.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          if (window.innerWidth > 1024) setIndicatorToLink(link);

          // Close mobile menu drawer if open
          if (DOM.mainNav) DOM.mainNav.classList.remove('active');

          if (window.formeLenis) {
            window.formeLenis.scrollTo(targetSection, { offset: -70, duration: 1.2 });
          } else {
            const topOffset = targetSection.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top: topOffset, behavior: 'smooth' });
          }
        }
      }
    });
  });

  navList.addEventListener('mouseleave', () => {
    updateNavIndicatorPosition();
  });

  // Track scroll position dynamically across sections with smooth sliding indicator
  const trackedSections = [
    { id: 'home', link: document.querySelector('.nav-link[href="#home"]') },
    { id: 'products', link: document.querySelector('.nav-link[href="#products"]') },
    { id: 'collection', link: document.querySelector('.nav-link[href="#collection"]') },
    { id: 'about', link: document.querySelector('.nav-link[href="#about"]') },
    { id: 'contact', link: document.querySelector('.nav-link[href="#contact"]') }
  ];

  // Cache section offsets to avoid layout thrashing on scroll
  let cachedSectionOffsets = [];
  function cacheSectionPositions() {
    cachedSectionOffsets = trackedSections.map(item => {
      const el = document.getElementById(item.id);
      return {
        id: item.id,
        top: el ? el.getBoundingClientRect().top + window.scrollY : Infinity
      };
    });
  }
  cacheSectionPositions();

  function activateNavById(id) {
    const item = trackedSections.find(s => s.id === id);
    if (item && item.link && !item.link.classList.contains('active')) {
      links.forEach(l => l.classList.remove('active'));
      item.link.classList.add('active');
      if (window.innerWidth > 1024) {
        setIndicatorToLink(item.link);
      }
    }
  }

  let scrollRafPending = false;
  onNavScrollTrack = function() {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      const scrollPos = window.scrollY || window.pageYOffset;

      if (scrollPos < 120) {
        activateNavById('home');
        return;
      }

      if ((window.innerHeight + scrollPos) >= document.documentElement.scrollHeight - 100) {
        activateNavById('contact');
        return;
      }

      const targetLine = scrollPos + 220;
      for (let i = cachedSectionOffsets.length - 1; i >= 0; i--) {
        if (targetLine >= cachedSectionOffsets[i].top) {
          activateNavById(cachedSectionOffsets[i].id);
          break;
        }
      }
    });
  };

  window.addEventListener('scroll', onNavScrollTrack, { passive: true });
  window.addEventListener('resize', () => {
    cacheSectionPositions();
    updateNavIndicatorPosition();
  }, { passive: true });

  // Re-calculate indicator when web fonts are fully loaded
  if (document.fonts) {
    document.fonts.ready.then(() => {
      setTimeout(updateNavIndicatorPosition, 80);
    });
  }
  setTimeout(updateNavIndicatorPosition, 400);
}

/**
 * D. Hero Interactive Real Product Showcase (Seamlessly replaces Capsule Card in Hero)
 * Features:
 * - Real high-resolution product photography shot from multiple angles
 * - 4 real camera angles (Front, 3/4 Editorial, Motion Profile, Detail)
 * - Colorway swatches (Camel, Noir, Olive)
 * - Angle scrubbing & dot indicator
 * - Quick Add-to-Cart with selected colorway
 */
function init3DProductShowcase() {
  const viewport = document.getElementById('hero-product-viewport');
  const mainImg = document.getElementById('hero-showcase-img');
  const anglePillText = document.getElementById('angle-pill-text');
  const angleDots = document.querySelectorAll('.angle-dot');
  const colorBtns = document.querySelectorAll('.hero-color-btn');
  const quickAddBtn = document.getElementById('btn-hero-quick-cart');
  if (!viewport || !mainImg) return;

  const REAL_HERO_PRODUCTS = {
    camel: {
      name: 'Atelier Trench Coat — Camel',
      material: '100% Organic Gabardine • Chống nước nhẹ',
      price: 4200000,
      angles: [
        'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=650&auto=format&fit=crop'
      ]
    },
    noir: {
      name: 'Atelier Trench Coat — Noir Onyx',
      material: 'Nhuộm đen thủ công 5 lớp • Lót lụa tơ tằm',
      price: 4400000,
      angles: [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=650&auto=format&fit=crop'
      ]
    },
    olive: {
      name: 'Atelier Trench Coat — Military Olive',
      material: 'Mật độ dệt 340 GSM • Khuy sừng trâu thật',
      price: 4300000,
      angles: [
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=650&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=650&auto=format&fit=crop'
      ]
    }
  };

  let currentColor = 'camel';
  let currentAngle = 0;
  let autoTimer = null;

  function setHeroAngle(idx) {
    const data = REAL_HERO_PRODUCTS[currentColor];
    currentAngle = (idx + data.angles.length) % data.angles.length;
    mainImg.src = data.angles[currentAngle];

    // Update Dots
    angleDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentAngle);
    });

    if (anglePillText) {
      anglePillText.textContent = `Góc ${currentAngle + 1} / 4 • Kéo để xoay ảnh thật`;
    }
  }

  // Auto rotation timer (gentle)
  function startAutoSpin() {
    stopAutoSpin();
    autoTimer = setInterval(() => {
      setHeroAngle(currentAngle + 1);
    }, 3200);
  }

  function stopAutoSpin() {
    if (autoTimer) clearInterval(autoTimer);
  }

  // Click Angle Dots
  angleDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'));
      setHeroAngle(idx);
      startAutoSpin();
    });
  });

  // Drag Angle Scrubbing
  let isDragging = false;
  let startX = 0;
  let dragAccumulator = 0;
  const DRAG_THRESHOLD = 32;

  viewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    dragAccumulator = 0;
    stopAutoSpin();
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      startAutoSpin();
    }
  });

  viewport.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const delta = e.clientX - startX;
    startX = e.clientX;
    dragAccumulator += delta;

    if (Math.abs(dragAccumulator) >= DRAG_THRESHOLD) {
      const dir = dragAccumulator > 0 ? 1 : -1;
      setHeroAngle(currentAngle + dir);
      dragAccumulator = 0;
    }
  });

  // Touch Support
  viewport.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX;
      dragAccumulator = 0;
      stopAutoSpin();
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    if (isDragging) {
      isDragging = false;
      startAutoSpin();
    }
  });

  viewport.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const delta = e.touches[0].clientX - startX;
    startX = e.touches[0].clientX;
    dragAccumulator += delta;

    if (Math.abs(dragAccumulator) >= DRAG_THRESHOLD) {
      const dir = dragAccumulator > 0 ? 1 : -1;
      setHeroAngle(currentAngle + dir);
      dragAccumulator = 0;
    }
  }, { passive: true });

  // Color Swatches Change
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      colorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const col = btn.getAttribute('data-color');
      if (REAL_HERO_PRODUCTS[col]) {
        currentColor = col;
        currentAngle = 0;
        const info = REAL_HERO_PRODUCTS[col];

        const titleEl = document.getElementById('hero-product-title');
        const matEl = document.getElementById('hero-product-material');
        const priceEl = document.getElementById('hero-product-price');

        if (titleEl) titleEl.textContent = info.name;
        if (matEl) matEl.textContent = info.material;
        if (priceEl) priceEl.textContent = formatVND(info.price);

        setHeroAngle(0);
        showToast(`Đã chọn: ${info.name}`, 'info', 'fa-solid fa-shirt');
      }
    });
  });

  // Quick Cart Action
  if (quickAddBtn) {
    quickAddBtn.addEventListener('click', () => {
      const info = REAL_HERO_PRODUCTS[currentColor];
      const prod = {
        id: 5,
        name: info.name,
        price: info.price,
        images: [info.angles[0]]
      };
      addToCart(prod, 'L', currentColor.toUpperCase(), 1);
      openCartDrawer();
    });
  }

  // Init
  setHeroAngle(0);
  startAutoSpin();
}

/**
 * E. Editorial Runway Slider (Smooth, Visibility-Aware, Reduced-Motion Safe)
 */
function initEditorialRunwaySlider(prefersReducedMotion = false) {
  const slides = document.querySelectorAll('.hero-slide');
  const navBtns = document.querySelectorAll('.slide-nav-btn');
  if (slides.length === 0 || navBtns.length === 0) return;

  let currentSlide = 0;
  let slideInterval = null;

  function goToSlide(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    navBtns.forEach((b, i) => {
      b.classList.toggle('active', i === index);
      const fill = b.querySelector('.nav-fill');
      if (fill) {
        fill.style.animation = 'none';
        if (i === index && !prefersReducedMotion) {
          requestAnimationFrame(() => {
            fill.style.animation = 'slideNavProgress 6s linear forwards';
          });
        }
      }
    });
    currentSlide = index;
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (prefersReducedMotion || document.hidden) return;
    slideInterval = setInterval(() => {
      const next = (currentSlide + 1) % slides.length;
      goToSlide(next);
    }, 6000);
  }

  function stopAutoPlay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      goToSlide(idx);
      startAutoPlay();
    });
  });

  goToSlide(0);
  startAutoPlay();
}

/**
 * F. Lenis Smooth Scroll Integration (Single 60fps RAF loop)
 */
function initLenisSmoothScroll() {
  if (typeof Lenis === 'undefined') return;

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false
  });

  window.formeLenis = lenis;

  lenis.on('scroll', () => {
    if (typeof onNavScrollTrack === 'function') {
      onNavScrollTrack();
    }
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.update();
    }
  });

  if (typeof gsap !== 'undefined') {
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}
