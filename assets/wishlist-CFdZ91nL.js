import"./api-Dsup6L-r.js";import{o as e,s as t,u as n}from"./store-BNPsV6bS.js";import"./main-Bwmu5L2Y.js";document.addEventListener(`DOMContentLoaded`,()=>{let r=document.getElementById(`wishlistGrid`),i=document.getElementById(`wishlistEmpty`);window.removeWishlist=t=>{let r=e.wishlist.find(e=>e.id===t);r&&n(r)};let a=()=>{let{wishlist:t}=e;if(t.length===0){r.style.display=`none`,i.classList.remove(`hidden`),i.classList.add(`flex`);return}r.style.display=`grid`,i.classList.add(`hidden`),i.classList.remove(`flex`);let n=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e);r.innerHTML=t.map((e,t)=>{let r=e.salePrice?`<div class="flex flex-col"><span class="text-xl font-bold text-primary">${n(e.salePrice)}</span><span class="text-sm text-textMuted line-through">${n(e.price)}</span></div>`:`<div class="flex flex-col"><span class="text-xl font-bold text-primary">${n(e.price)}</span></div>`,i=encodeURIComponent(JSON.stringify(e));return`
                <div class="card flex flex-col relative group h-full animate-[fadeIn_0.5s_ease-out_forwards] opacity-0" style="animation-delay: ${t*50}ms">
                  <button class="absolute top-4 right-4 z-20 w-10 h-10 bg-surfaceSolid border border-border rounded-full flex items-center justify-center text-danger hover:bg-danger hover:text-white transition" onclick="window.removeWishlist('${e.id}')">
                    <iconify-icon icon="lucide:trash-2"></iconify-icon>
                  </button>
                  <a href="/product-detail.html?slug=${e.slug}" class="relative w-full aspect-square bg-white flex items-center justify-center p-6 overflow-hidden">
                    <img src="${e.images[0]}" alt="${e.name}" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500">
                  </a>
                  <div class="p-6 flex flex-col flex-grow">
                    <span class="text-xs text-textMuted uppercase font-bold tracking-widest mb-2">${e.brand}</span>
                    <a href="/product-detail.html?slug=${e.slug}" class="block mb-4">
                      <h3 class="text-lg font-bold text-white hover:text-primary transition-colors line-clamp-2">${e.name}</h3>
                    </a>
                    <div class="flex justify-between items-end mt-auto pt-4 border-t border-border">
                      ${r}
                       <button class="w-12 h-12 rounded-full bg-surfaceSolid border border-border text-white flex items-center justify-center text-xl hover:bg-primary hover:border-primary hover:text-background hover:shadow-glow transition-all duration-300" onclick="window.addToCartGlobal('${i}')">
                        <iconify-icon icon="lucide:shopping-cart"></iconify-icon>
                      </button>
                    </div>
                  </div>
                </div>
              `}).join(``)};a(),t(e=>{e===`wishlist`&&a()})});