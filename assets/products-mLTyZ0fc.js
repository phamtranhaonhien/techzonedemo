import{t as e}from"./api-Dsup6L-r.js";import"./main-Bwmu5L2Y.js";document.addEventListener(`DOMContentLoaded`,async()=>{let t=document.getElementById(`productGrid`),n=document.getElementById(`categoryFilterList`),r=document.getElementById(`totalResults`),i=document.getElementById(`sortSelect`),a=new URLSearchParams(window.location.search).get(`category`)||`all`,o=new URLSearchParams(window.location.search).get(`search`)||``,s=``;document.querySelector(`label[name="category-all-label"]`);let c=document.querySelector(`#categoryFilterList span`);a!==`all`&&c?(c.classList.remove(`text-white`,`font-bold`),c.classList.add(`text-textMuted`)):c&&c.classList.add(`text-white`,`font-bold`);let l=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),u=async()=>{let t=await e.getCategories();if(t.success){let e=t.data.map(e=>`
        <label class="flex items-center gap-3 cursor-pointer group mb-1">
           <input type="radio" name="category" value="${e.slug}" ${a===e.slug?`checked`:``} class="accent-primary w-4 h-4">
           <span class="text-textMuted group-hover:text-primary transition-colors ${a===e.slug?`!text-white font-bold`:``}">${e.name}</span>
        </label>
      `).join(``);n.insertAdjacentHTML(`beforeend`,e),document.querySelectorAll(`input[name="category"]`).forEach(e=>{e.addEventListener(`change`,e=>{a=e.target.value;let t=new URL(window.location);t.searchParams.set(`category`,a),window.history.pushState({},``,t),d()})})}},d=async()=>{t.innerHTML=`<div class="card skeleton h-[420px]"></div><div class="card skeleton h-[420px]"></div><div class="card skeleton h-[420px]"></div><div class="card skeleton h-[420px]"></div>`;let n=await e.getProducts({category:a,search:o,sort:s});if(n.success){if(r.innerHTML=`Hiển thị <strong class="text-white">${n.count}</strong> kết quả phù hợp`,n.data.length===0){t.innerHTML=`<div class="col-span-full py-20 text-center"><iconify-icon icon="lucide:search-x" class="text-6xl text-textMuted mb-4"></iconify-icon><h3 class="text-2xl font-bold">Không tìm thấy sản phẩm</h3><p class="text-textMuted">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p></div>`;return}t.innerHTML=n.data.map((e,t)=>{let n=e.salePrice?`<div class="flex flex-col"><span class="text-xl font-bold text-primary">${l(e.salePrice)}</span><span class="text-sm text-textMuted line-through">${l(e.price)}</span></div>`:`<div class="flex flex-col"><span class="text-xl font-bold text-primary">${l(e.price)}</span></div>`,r=e.salePrice?`<span class="absolute top-4 left-4 bg-danger text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">SALE</span>`:``,i=encodeURIComponent(JSON.stringify(e));return`
          <div class="card flex flex-col relative group h-full animate-[fadeIn_0.5s_ease-out_forwards] opacity-0" style="animation-delay: ${t*50}ms">
            ${r}
            <div class="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
               <button class="w-10 h-10 bg-surfaceSolid/80 backdrop-blur rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition" onclick="window.addToWishlistGlobal('${e.id}')" title="Thêm Yêu Thích">
                  <iconify-icon icon="lucide:heart"></iconify-icon>
               </button>
               <button class="w-10 h-10 bg-surfaceSolid/80 backdrop-blur rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition" onclick="window.addToCompareGlobal('${e.id}')" title="So sánh">
                  <iconify-icon icon="lucide:git-compare"></iconify-icon>
               </button>
            </div>
            <a href="/product-detail.html?slug=${e.slug}" class="relative w-full aspect-square bg-white flex items-center justify-center p-6 overflow-hidden">
              <img src="${e.images[0]}" alt="${e.name}" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" loading="lazy">
            </a>
            <div class="p-6 flex flex-col flex-grow">
              <span class="text-xs text-textMuted uppercase font-bold tracking-widest mb-2">${e.brand}</span>
              <a href="/product-detail.html?slug=${e.slug}" class="block mb-4">
                <h3 class="text-lg font-bold text-white hover:text-primary transition-colors line-clamp-2">${e.name}</h3>
              </a>
              <div class="flex justify-between items-end mt-auto pt-4 border-t border-border">
                ${n}
                 <button class="w-12 h-12 rounded-full bg-surfaceSolid border border-border text-white flex items-center justify-center text-xl hover:bg-primary hover:border-primary hover:text-background hover:shadow-glow transition-all duration-300" onclick="window.addToCartGlobal('${i}')" title="Thêm vào giỏ">
                  <iconify-icon icon="lucide:shopping-cart"></iconify-icon>
                </button>
              </div>
            </div>
          </div>
        `}).join(``)}else r.textContent=`Lỗi tải dữ liệu`,t.innerHTML=`<p class="col-span-full py-10 text-center text-danger">Lỗi kết nối máy chủ.</p>`};i.addEventListener(`change`,e=>{s=e.target.value,d()}),await u(),d()});