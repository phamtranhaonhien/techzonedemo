import"./api-Dsup6L-r.js";import{l as e,o as t,s as n}from"./store-BNPsV6bS.js";import"./main-Bwmu5L2Y.js";document.addEventListener(`DOMContentLoaded`,()=>{let r=document.getElementById(`compareDataContainer`),i=document.getElementById(`compareEmpty`),a=document.getElementById(`compareThead`),o=document.getElementById(`compareTbody`);window.removeCompare=n=>{let r=t.compare.find(e=>e.id===n);r&&e(r)};let s=()=>{let{compare:e}=t;if(e.length===0){r.style.display=`none`,i.classList.remove(`hidden`),i.classList.add(`flex`);return}r.style.display=`block`,i.classList.add(`hidden`),i.classList.remove(`flex`);let n=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),s=`<th class="p-6 border border-border bg-surfaceSolid w-1/4 text-left font-bold text-textMuted text-lg align-top">Thông số chi tiết</th>`;s+=e.map(e=>`
              <th class="p-6 border border-border bg-surface relative align-top w-[25%]">
                 <button class="absolute top-2 right-2 w-8 h-8 rounded-full bg-danger/10 text-danger flex items-center justify-center hover:bg-danger hover:text-white transition" onclick="window.removeCompare('${e.id}')">
                    <iconify-icon icon="lucide:x"></iconify-icon>
                 </button>
                 <div class="h-40 bg-white p-4 rounded-xl flex items-center justify-center mb-4"><img src="${e.images[0]}" class="max-h-full max-w-full object-contain"></div>
                 <h3 class="text-lg font-bold line-clamp-2 hover:text-primary transition-colors cursor-pointer"><a href="/product-detail.html?slug=${e.slug}">${e.name}</a></h3>
                 <div class="my-4 text-xl font-bold text-primary">${n(e.salePrice||e.price)}</div>
                 <button class="btn btn-outline w-full gap-2 text-sm" onclick="window.addToCartGlobal('${encodeURIComponent(JSON.stringify(e))}')">Thêm vào giỏ</button>
              </th>
           `).join(``),a.innerHTML=`<tr>${s}</tr>`;let c=new Set;e.forEach(e=>{e.specs&&Object.keys(e.specs).forEach(e=>c.add(e))});let l=`
              <tr>
                 <td class="p-4 border border-border font-bold text-textMuted bg-surfaceSolid/50">Thương hiệu</td>
                 ${e.map(e=>`<td class="p-4 border border-border text-center font-medium">${e.brand||`-`}</td>`).join(``)}
              </tr>
              <tr>
                 <td class="p-4 border border-border font-bold text-textMuted bg-surfaceSolid/50">Đánh giá</td>
                 ${e.map(e=>`<td class="p-4 border border-border text-center"><span class="text-amber-400">★ ${e.rating}</span> <span class="text-sm text-textMuted">(${e.reviews} vote)</span></td>`).join(``)}
              </tr>
           `;c.forEach(t=>{l+=`<tr><td class="p-4 border border-border font-bold text-textMuted bg-surfaceSolid/50">${t}</td>`,e.forEach(e=>{l+=`<td class="p-4 border border-border text-center">${e.specs&&e.specs[t]?e.specs[t]:`-`}</td>`}),l+=`</tr>`}),o.innerHTML=l};s(),n(e=>{e===`compare`&&s()})});