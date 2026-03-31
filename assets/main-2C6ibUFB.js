import{t as e}from"./api-Dsup6L-r.js";import"./main-Bwmu5L2Y.js";document.addEventListener(`DOMContentLoaded`,async()=>{let t=document.getElementById(`categoryGrid`),n=document.getElementById(`featuredGrid`),r=e=>({laptops:`lucide:laptop`,phones:`lucide:smartphone`,accessories:`lucide:mouse`,audio:`lucide:headphones`,monitors:`lucide:monitor`})[e]||`lucide:box`,i=await e.getCategories();i.success&&i.data&&(t.innerHTML=i.data.map((e,t)=>`
      <a href="/products.html?category=${e.slug}" class="card flex flex-col items-center p-8 group hover:-translate-y-2 hover:border-primary/50 text-center" data-aos="fade-up" data-aos-delay="${t*100}">
        <div class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-background transition-all duration-300">
          <iconify-icon icon="${r(e.slug)}"></iconify-icon>
        </div>
        <h3 class="text-lg font-bold text-white mb-2">${e.name}</h3>
        <p class="text-textMuted text-sm line-clamp-2">${e.description}</p>
      </a>
    `).join(``));let a=await e.getFeaturedProducts(4);if(a.success&&a.data){let e=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e);n.innerHTML=a.data.map((t,n)=>{let r=t.salePrice?`<div class="flex flex-col"><span class="text-xl font-bold text-primary">${e(t.salePrice)}</span><span class="text-sm text-textMuted line-through">${e(t.price)}</span></div>`:`<div class="flex flex-col"><span class="text-xl font-bold text-primary">${e(t.price)}</span></div>`,i=t.salePrice?`<span class="absolute top-4 left-4 bg-danger text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">SALE</span>`:``,a=encodeURIComponent(JSON.stringify(t));return`
        <div class="card flex flex-col relative group h-full" data-aos="fade-up" data-aos-delay="${n*100}">
          ${i}
          
          <!-- Quick action overlay -->
          <div class="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
             <button class="w-10 h-10 bg-surfaceSolid/80 backdrop-blur rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition" onclick="window.addToWishlistGlobal('${t.id}')" title="Thêm Yêu Thích">
                <iconify-icon icon="lucide:heart"></iconify-icon>
             </button>
             <button class="w-10 h-10 bg-surfaceSolid/80 backdrop-blur rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition" onclick="window.addToCompareGlobal('${t.id}')" title="So sánh">
                <iconify-icon icon="lucide:git-compare"></iconify-icon>
             </button>
          </div>

          <a href="/product-detail.html?slug=${t.slug}" class="relative w-full aspect-square bg-white flex items-center justify-center p-6 overflow-hidden">
            <img src="${t.images[0]}" alt="${t.name}" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" loading="lazy">
          </a>
          <div class="p-6 flex flex-col flex-grow">
            <span class="text-xs text-textMuted uppercase font-bold tracking-widest mb-2">${t.brand}</span>
            <a href="/product-detail.html?slug=${t.slug}" class="block mb-4">
              <h3 class="text-lg font-bold text-white hover:text-primary transition-colors line-clamp-2">${t.name}</h3>
            </a>
            
            <div class="flex justify-between items-end mt-auto pt-4 border-t border-border">
              ${r}
              <button class="w-12 h-12 rounded-full bg-surfaceSolid border border-border text-white flex items-center justify-center text-xl hover:bg-primary hover:border-primary hover:text-background hover:shadow-glow transition-all duration-300" onclick="window.addToCartGlobal('${a}')" title="Thêm vào giỏ">
                <iconify-icon icon="lucide:shopping-cart"></iconify-icon>
              </button>
            </div>
          </div>
        </div>
      `}).join(``)}else n.innerHTML=`<p class="col-span-full text-center text-textMuted text-lg py-12">Đã có lỗi xảy ra khi tải danh sách sản phẩm.</p>`});