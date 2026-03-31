import{t as e}from"./api-Dsup6L-r.js";import{t}from"./store-BNPsV6bS.js";import"./main-Bwmu5L2Y.js";document.addEventListener(`DOMContentLoaded`,async()=>{let n=document.getElementById(`mainContent`),r=new URLSearchParams(window.location.search).get(`slug`);if(!r){n.innerHTML=`<div class="py-20 text-center"><h2 class="text-3xl font-bold mb-4">Sản phẩm không hợp lệ</h2><a href="/products.html" class="btn btn-outline">Quay lại cửa hàng</a></div>`;return}let i=await e.getProduct(r);if(!i.success||!i.data){n.innerHTML=`<div class="py-20 text-center"><h2 class="text-3xl font-bold mb-4">Không tìm thấy sản phẩm</h2><p class="text-textMuted mb-6">Sản phẩm này có thể đã bị xoá hoặc đường dẫn bị sai.</p><a href="/products.html" class="btn btn-outline">Quay lại cửa hàng</a></div>`;return}let a=i.data;document.title=`${a.name} | TechZone`;let o=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),s=a.salePrice?`<span class="text-4xl font-black text-primary">${o(a.salePrice)}</span><span class="text-xl text-textMuted line-through ml-4">${o(a.price)}</span>`:`<span class="text-4xl font-black text-primary">${o(a.price)}</span>`,c=``;a.specs&&(c=Object.keys(a.specs).map(e=>`
      <tr class="border-b border-border hover:bg-white/5 transition-colors">
        <th class="py-4 px-2 text-left text-textMuted font-medium w-2/5">${e}</th>
        <td class="py-4 px-2 font-medium">${a.specs[e]}</td>
      </tr>
    `).join(``));let l=a.stock>0?`<div class="inline-flex items-center gap-2 bg-success/10 text-success px-3 py-1 rounded-full text-sm font-bold"><iconify-icon icon="lucide:check-circle-2"></iconify-icon> Còn hàng (${a.stock})</div>`:`<div class="inline-flex items-center gap-2 bg-danger/10 text-danger px-3 py-1 rounded-full text-sm font-bold"><iconify-icon icon="lucide:x-circle"></iconify-icon> Hết hàng</div>`;encodeURIComponent(JSON.stringify(a)),n.innerHTML=`
    <!-- Top Product Container -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
      
      <!-- Left: Image Gallery (Sticky) -->
      <div class="relative" data-aos="fade-right">
        <div class="sticky top-28 bg-white rounded-3xl p-8 aspect-square flex items-center justify-center border border-border shadow-glow-accent group overflow-hidden">
           <!-- Sale Badge -->
           ${a.salePrice?`<div class="absolute top-6 left-6 z-10 bg-danger text-white px-4 py-1 rounded-full font-black text-sm uppercase tracking-widest shadow-lg">Sale 15%</div>`:``}
           
           <img src="${a.images[0]}" alt="${a.name}" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" id="mainProdImage">
        </div>
      </div>
      
      <!-- Right: Product Information -->
      <div class="flex flex-col gap-6" data-aos="fade-left">
        <div>
           <span class="text-primary bg-primary/10 tracking-widest uppercase font-bold text-xs px-3 py-1.5 rounded-full">${a.brand||`TECHZONE`}</span>
           <h1 class="text-4xl md:text-5xl font-black mt-4 mb-2 leading-tight">${a.name}</h1>
           <div class="flex items-center gap-4 text-amber-400 font-bold">
              <span class="flex items-center gap-1"><iconify-icon icon="lucide:star" class="fill-amber-400"></iconify-icon> ${a.rating||`4.5`}</span>
              <span class="text-sm text-textMuted font-normal border-l border-border pl-4">${a.reviews||0} Đánh giá thực tế</span>
           </div>
        </div>
        
        <div class="py-6 border-y border-border flex items-center">
          ${s}
        </div>
        
        <p class="text-lg text-textMuted leading-relaxed">${a.shortDescription||a.description}</p>
        
        <div>${l}</div>

        <!-- Add to Cart Actions -->
        <div class="bg-surfaceSolid border border-border p-6 rounded-2xl mt-4">
           <div class="flex flex-wrap gap-4 items-center">
              <div class="flex items-center bg-background border border-border rounded-xl h-14 w-32">
                <button class="w-10 h-full flex items-center justify-center text-textMuted hover:text-white transition-colors text-xl" id="btnMinusQty">-</button>
                <input type="number" class="w-12 h-full bg-transparent text-center font-bold text-lg focus:outline-none appearance-none" id="inputQty" value="1" min="1" max="${a.stock||10}" readonly>
                <button class="w-10 h-full flex items-center justify-center text-textMuted hover:text-white transition-colors text-xl" id="btnPlusQty">+</button>
              </div>
              
              <button class="btn btn-primary flex-grow h-14 text-lg gap-2 shadow-glow shadow-primary/30" id="btnAddToCart" ${a.stock<=0?`disabled`:``}>
                <iconify-icon icon="lucide:shopping-cart" class="text-2xl"></iconify-icon> THÊM VÀO GIỎ
              </button>
           </div>
           
           <!-- Secondary Actions -->
           <div class="flex gap-4 mt-6 pt-6 border-t border-border/50">
              <button class="flex items-center gap-2 text-textMuted hover:text-danger font-medium transition-colors" onclick="window.addToWishlistGlobal('${a.id}')">
                 <iconify-icon icon="lucide:heart"></iconify-icon> Yêu thích
              </button>
              <button class="flex items-center gap-2 text-textMuted hover:text-primary font-medium transition-colors" onclick="window.addToCompareGlobal('${a.id}')">
                 <iconify-icon icon="lucide:git-compare"></iconify-icon> So sánh
              </button>
           </div>
        </div>
        
        <!-- Quick Policies -->
        <div class="grid grid-cols-2 gap-4 mt-4 text-sm text-textMuted font-medium">
           <div class="flex items-center gap-3 bg-surfaceSolid p-3 rounded-lg"><iconify-icon icon="lucide:shield-check" class="text-xl text-primary"></iconify-icon> Đổi trả miễn phí 30 ngày</div>
           <div class="flex items-center gap-3 bg-surfaceSolid p-3 rounded-lg"><iconify-icon icon="lucide:truck" class="text-xl text-primary"></iconify-icon> Giao hoả tốc 2 giờ</div>
        </div>
      </div>
    </div>
    
    <!-- Long Description & Specs Table -->
    <div class="mt-24 pt-16 border-t border-border grid grid-cols-1 lg:grid-cols-3 gap-16" data-aos="fade-up">
       
       <div class="lg:col-span-2">
          <h2 class="text-3xl font-extrabold mb-8 inline-block relative">
             Lý do bạn nên sở hữu
             <span class="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full"></span>
          </h2>
          <div class="prose prose-invert prose-lg max-w-none text-textMuted">
             <p class="mb-6 leading-relaxed">${a.description}</p>
             <h3 class="text-white text-xl font-bold mb-4 mt-8">Công nghệ dẫn đầu xu hướng</h3>
             <p class="mb-8 leading-relaxed">Sản phẩm này được sản xuất với tiêu chuẩn thiết kế khắt khe nhất, mang lại trải nghiệm đột phá và độ bền biểu tượng của dòng sản phẩm cao cấp.</p>
             <img src="${a.images[0]}" class="w-full bg-white rounded-3xl p-10 mt-10 hover:scale-[1.02] transition-transform duration-500" />
          </div>
       </div>

       <div>
          <div class="bg-surfaceSolid border border-border p-8 rounded-2xl sticky top-28">
             <h3 class="text-xl font-bold mb-6 flex items-center gap-3 border-b border-border pb-4">
                <iconify-icon icon="lucide:cpu" class="text-primary text-2xl"></iconify-icon> Thông số kỹ thuật
             </h3>
             <table class="w-full text-sm">
                <tbody>
                  ${c||`<tr><td class="text-textMuted py-4">Đang cập nhật...</td></tr>`}
                </tbody>
             </table>
          </div>
       </div>

    </div>
  `;let u=document.getElementById(`btnMinusQty`),d=document.getElementById(`btnPlusQty`),f=document.getElementById(`inputQty`),p=document.getElementById(`btnAddToCart`);u&&d&&f&&p&&(u.addEventListener(`click`,()=>{let e=parseInt(f.value);e>1&&(f.value=e-1)}),d.addEventListener(`click`,()=>{let e=parseInt(f.value);e<(a.stock||10)&&(f.value=e+1)}),p.addEventListener(`click`,()=>{t(a,parseInt(f.value))}))});