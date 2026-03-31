import{t as e}from"./api-Dsup6L-r.js";import{a as t,c as n,d as r,i,l as a,o,r as s,s as c,t as l,u}from"./store-BNPsV6bS.js";var d=()=>{let e=document.getElementById(`header-placeholder`);e&&(e.innerHTML=`
    <header class="bg-surface/80 backdrop-blur-md border-b border-border sticky top-0 z-50 py-4 transition-all" id="mainHeader">
      <div class="container mx-auto px-4 lg:px-8 flex justify-between items-center">
        <a href="/" class="text-2xl font-extrabold tracking-tight">
          Tech<span class="text-primary">Zone</span>
        </a>
        
        <nav class="hidden md:flex gap-8">
          <a href="/" class="font-medium hover:text-primary transition-colors">Trang chủ</a>
          <a href="/products.html" class="font-medium hover:text-primary transition-colors">Sản phẩm</a>
          <a href="/products.html?category=laptops" class="font-medium hover:text-primary transition-colors">Laptop</a>
          <a href="/products.html?category=accessories" class="font-medium border-b-2 border-transparent hover:border-primary transition-colors">Phụ kiện</a>
        </nav>
        
        <div class="flex items-center gap-4">
          <!-- Search -->
          <div class="hidden md:flex relative group">
            <input type="text" id="searchInput" placeholder="Tìm tên SP..." class="bg-surfaceSolid border border-border rounded-full py-1.5 px-4 text-sm focus:border-primary focus:outline-none w-48 transition-all duration-300" />
            <button class="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted group-hover:text-primary"><iconify-icon icon="lucide:search"></iconify-icon></button>
          </div>
          
          <!-- Actions -->
          <a href="/compare.html" class="relative text-xl hover:text-primary hover:scale-110 transition-transform"><iconify-icon icon="lucide:split-square-horizontal"></iconify-icon></a>
          <a href="/wishlist.html" class="relative text-xl hover:text-primary hover:scale-110 transition-transform"><iconify-icon icon="lucide:heart"></iconify-icon></a>
          
          <button class="relative text-xl hover:text-primary hover:scale-110 transition-transform" id="cartToggleBtn">
            <iconify-icon icon="lucide:shopping-cart"></iconify-icon>
            <span class="absolute -top-2 -right-2 bg-danger text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold" id="cartBadge">0</span>
          </button>
          
          <!-- Profile Dropdown mock -->
          <a href="/profile.html" class="text-xl hover:text-primary hover:scale-110"><iconify-icon icon="lucide:user"></iconify-icon></a>
          
          <button class="md:hidden text-2xl" id="mobileMenuBtn"><iconify-icon icon="lucide:menu"></iconify-icon></button>
        </div>
      </div>
      
      <!-- Mobile Menu -->
      <nav id="mobileNav" class="hidden flex-col gap-4 bg-surfaceSolid p-4 border-b border-border absolute w-full left-0 top-full">
         <a href="/">Trang chủ</a>
         <a href="/products.html">Sản phẩm</a>
         <a href="/wishlist.html">Yêu thích</a>
      </nav>
    </header>
  `),window.addEventListener(`scroll`,()=>{let e=document.getElementById(`mainHeader`);window.scrollY>20?(e.classList.add(`shadow-glow`,`py-2`),e.classList.remove(`py-4`)):(e.classList.remove(`shadow-glow`,`py-2`),e.classList.add(`py-4`))}),document.getElementById(`mobileMenuBtn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`mobileNav`);e.classList.toggle(`hidden`),e.classList.toggle(`flex`)});let t=document.getElementById(`searchInput`);t&&t.addEventListener(`keypress`,e=>{if(e.key===`Enter`){let e=t.value.trim();e&&(window.location.href=`/products.html?search=${encodeURIComponent(e)}`)}});let r=document.getElementById(`cartToggleBtn`);r&&r.addEventListener(`click`,()=>n(!0));let i=document.getElementById(`cartBadge`),a=()=>{if(i){let e=s();i.textContent=e,i.classList.remove(`animate-bounce`),i.offsetWidth,e>0&&i.classList.add(`animate-bounce`)}};a(),c(e=>{e===`cart`&&a()});let o=window.location.pathname;document.querySelectorAll(`nav a`).forEach(e=>{(e.getAttribute(`href`)===o||o===`/`&&e.getAttribute(`href`)===`/index.html`)&&e.classList.add(`text-primary`)})},f=()=>{let e=document.getElementById(`footer-placeholder`);e&&(e.innerHTML=`
    <footer class="bg-surfaceSolid pt-16 mt-auto border-t border-border">
      <div class="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        
        <div>
          <h3 class="text-2xl font-extrabold mb-4">Tech<span class="text-primary">Zone</span></h3>
          <p class="text-textMuted text-sm leading-relaxed mb-6">Trải nghiệm đỉnh cao phần cứng công nghệ tương lai. Nhà phân phối chính thức từ các siêu thương hiệu toàn cầu.</p>
          <div class="flex gap-4 text-xl">
            <a href="#" class="hover:text-primary transition-colors"><iconify-icon icon="lucide:facebook"></iconify-icon></a>
            <a href="#" class="hover:text-primary transition-colors"><iconify-icon icon="lucide:twitter"></iconify-icon></a>
            <a href="#" class="hover:text-primary transition-colors"><iconify-icon icon="lucide:instagram"></iconify-icon></a>
          </div>
        </div>

        <div>
          <h4 class="text-lg font-semibold mb-4 text-white">Khám phá</h4>
          <ul class="space-y-2 text-textMuted">
            <li><a href="/products.html" class="hover:text-primary transition-colors">Tất cả sản phẩm</a></li>
            <li><a href="/products.html?category=laptops" class="hover:text-primary transition-colors">Laptop Gaming/Workstation</a></li>
            <li><a href="/products.html?category=accessories" class="hover:text-primary transition-colors">Gear Cơ học</a></li>
            <li><a href="/blog.html" class="hover:text-primary transition-colors">Tech Blog</a></li>
          </ul>
        </div>

        <div>
           <h4 class="text-lg font-semibold mb-4 text-white">Chăm sóc</h4>
           <ul class="space-y-2 text-textMuted">
             <li><a href="/faq.html" class="hover:text-primary">Câu hỏi thường gặp FAQ</a></li>
             <li><a href="/profile.html" class="hover:text-primary">Tra cứu đơn hàng</a></li>
             <li><a href="#" class="hover:text-primary">Chính sách bảo hành</a></li>
             <li><a href="#" class="hover:text-primary">Giao hàng & Hoàn trả</a></li>
           </ul>
        </div>

        <div>
          <h4 class="text-lg font-semibold mb-4 text-white">Newsletter</h4>
          <p class="text-textMuted text-sm mb-4">Nhận cập nhật về các đợt Pre-order đặc biệt dành cho đồ chơi siêu cao cấp.</p>
          <div class="flex">
            <input type="email" placeholder="Nhập email..." class="bg-background border border-border rounded-l-md px-3 py-2 w-full focus:outline-none focus:border-primary" />
            <button class="bg-primary hover:bg-primaryHover px-4 rounded-r-md text-background font-bold transition-colors">GỬI</button>
          </div>
        </div>

      </div>
      
      <div class="bg-black/40 py-4 text-center text-textMuted text-sm">
        <p>&copy; 2026 TechZone E-commerce Platform. Powered by Vanilla JS + Tailwind.</p>
      </div>
    </footer>
  `)},p=()=>{let e=document.getElementById(`cart-drawer-placeholder`);e&&(e.innerHTML=`
    <!-- Overlay -->
    <div id="cartOverlay" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] transition-opacity duration-300 pointer-events-none opacity-0"></div>
    
    <!-- Drawer -->
    <div id="cartDrawer" class="fixed top-0 right-0 w-full max-w-sm h-full bg-surfaceSolid border-l border-border z-[110] shadow-glow flex flex-col transform transition-transform duration-300 translate-x-full">
      
      <!-- Header -->
      <div class="p-6 border-b border-border flex justify-between items-center bg-surface w-full">
        <h3 class="text-xl font-bold flex items-center gap-2">
          <iconify-icon icon="lucide:shopping-bag"></iconify-icon> Giỏ hàng
          <span class="bg-primary/20 text-primary text-sm px-2 py-0.5 rounded-full" id="cartDrawerCount">0</span>
        </h3>
        <button id="cartCloseBtn" class="text-textMuted hover:text-white transition-colors text-2xl leading-none">
          <iconify-icon icon="lucide:x"></iconify-icon>
        </button>
      </div>
      
      <!-- Body -->
      <div class="flex-grow overflow-y-auto p-6 flex flex-col gap-6" id="cartItemsList">
        <!-- Render Items -->
      </div>
      
      <!-- Footer -->
      <div class="p-6 border-t border-border bg-surface w-full">
        <div class="flex justify-between items-end mb-6">
           <span class="text-textMuted text-sm uppercase tracking-wider font-semibold">Tổng tạm tính</span>
           <span class="text-3xl font-extrabold text-primary" id="cartDrawerTotal">$0.00</span>
        </div>
        <a href="/checkout.html" class="btn btn-primary w-full text-lg py-3 flex gap-2 items-center justify-center">
            <iconify-icon icon="lucide:credit-card"></iconify-icon> TIẾN HÀNH THANH TOÁN
        </a>
      </div>
    </div>
  `);let a=document.getElementById(`cartOverlay`),l=document.getElementById(`cartDrawer`),u=document.getElementById(`cartCloseBtn`),d=document.getElementById(`cartItemsList`),f=document.getElementById(`cartDrawerCount`),p=document.getElementById(`cartDrawerTotal`),m=()=>n(!1);a&&a.addEventListener(`click`,m),u&&u.addEventListener(`click`,m),window.handleQtyUpdate=(e,t)=>r(e,t),window.handleRemoveCart=e=>t(e);let h=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),g=()=>{let{cart:e}=o;if(f&&(f.textContent=s()),p&&(p.textContent=h(i())),d){if(e.length===0){d.innerHTML=`
        <div class="flex flex-col items-center justify-center h-full text-textMuted gap-4 opacity-50">
          <iconify-icon icon="lucide:shopping-cart" class="text-6xl"></iconify-icon>
          <p class="text-lg">Trống trơn...</p>
          <button class="btn btn-outline mt-4" onclick="document.getElementById('cartCloseBtn').click()">Tiếp tục mua sắm</button>
        </div>
      `;return}d.innerHTML=e.map((e,t)=>`
      <div class="relative bg-black/20 p-4 border border-border rounded-xl flex gap-4 overflow-hidden group hover:border-primary/50 transition-colors animate-[fadeIn_0.5s_ease-out_forwards]" style="animation-delay: ${t*50}ms">
        <img src="${e.images[0]}" class="w-20 h-20 object-contain bg-white rounded-lg p-2" alt="${e.name}">
        <div class="flex-grow flex flex-col justify-between">
          <div>
            <span class="block text-sm font-semibold leading-tight pr-6">${e.name}</span>
            <span class="text-primary font-bold mt-1 block">${h(e.salePrice||e.price)}</span>
          </div>
          <div class="flex items-center gap-3 mt-3">
             <button class="w-7 h-7 bg-background border border-border rounded flex items-center justify-center hover:text-primary transition-colors" onclick="handleQtyUpdate('${e.id}', ${e.quantity-1})">-</button>
             <span class="font-bold w-4 text-center">${e.quantity}</span>
             <button class="w-7 h-7 bg-background border border-border rounded flex items-center justify-center hover:text-primary transition-colors" onclick="handleQtyUpdate('${e.id}', ${e.quantity+1})">+</button>
          </div>
        </div>
        <button class="absolute top-2 right-2 w-8 h-8 rounded-full bg-danger/10 text-danger flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-danger hover:text-white" onclick="handleRemoveCart('${e.id}')">
          <iconify-icon icon="lucide:trash-2"></iconify-icon>
        </button>
      </div>
    `).join(``)}};c((e,t)=>{e===`isDrawerOpen`&&a&&l&&(t?(a.classList.remove(`opacity-0`,`pointer-events-none`),a.classList.add(`opacity-100`,`pointer-events-auto`),l.classList.remove(`translate-x-full`)):(a.classList.remove(`opacity-100`,`pointer-events-auto`),a.classList.add(`opacity-0`,`pointer-events-none`),l.classList.add(`translate-x-full`))),e===`cart`&&g()}),g()};document.addEventListener(`DOMContentLoaded`,()=>{d(),f(),p(),window.addToCartGlobal=e=>{try{l(JSON.parse(decodeURIComponent(e)),1)}catch(e){console.error(`Failed to add to cart`,e)}},window.addToWishlistGlobal=async t=>{let n=o.cart.find(e=>e.id===t);if(!n){let r=await e.getProduct(t);r.success&&(n=r.data)}n&&u(n)},window.addToCompareGlobal=async t=>{let n=o.cart.find(e=>e.id===t);if(!n){let r=await e.getProduct(t);r.success&&(n=r.data)}n&&a(n)}});