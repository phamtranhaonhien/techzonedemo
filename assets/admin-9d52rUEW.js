import{t as e}from"./api-Dsup6L-r.js";document.addEventListener(`DOMContentLoaded`,()=>{let t=document.getElementById(`adminLoginForm`),n=document.getElementById(`adminLoginScreen`),r=document.getElementById(`adminDashboard`),i=document.getElementById(`adminProductTable`),a=document.getElementById(`statProductCount`);localStorage.getItem(`adminToken`)===`fake-jwt-token-admin`&&(n.style.display=`none`,r.style.display=`flex`,c());let o=document.querySelector(`#adminLoginForm button`);t&&o&&o.addEventListener(`click`,async t=>{t.preventDefault();let i=document.getElementById(`loginEmail`).value,a=document.getElementById(`loginPass`).value;o.innerHTML=`<iconify-icon icon="lucide:loader-2" class="animate-spin text-xl"></iconify-icon>`,o.disabled=!0;let s=await e.login(i,a);s.success&&s.user.role===`admin`?(localStorage.setItem(`adminToken`,s.token),n.style.display=`none`,r.style.display=`flex`,c()):(alert(`Đăng nhập thất bại. Kiểm tra lại thông tin.`),o.innerHTML=`Xác thực quyền quản trị`,o.disabled=!1)});let s=document.getElementById(`btnLogout`);s&&s.addEventListener(`click`,()=>{localStorage.removeItem(`adminToken`),r.style.display=`none`,n.style.display=`flex`});async function c(){let t=await e.getProducts();if(t.success){a&&(a.textContent=t.count);let e=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e);i.innerHTML=t.data.map(t=>`
        <tr class="hover:bg-white/5 transition-colors group">
          <td class="px-6 py-4 font-mono text-xs">${t.id}</td>
          <td class="px-6 py-4 font-bold text-white group-hover:text-primary transition-colors flex items-center gap-2 max-w-sm truncate" title="${t.name}">
             ${t.name}
          </td>
          <td class="px-6 py-4">
             <div class="w-12 h-12 bg-white rounded flex items-center justify-center p-1"><img src="${t.images[0]}" class="max-h-full object-contain"></div>
          </td>
          <td class="px-6 py-4 text-right font-bold text-primary">${e(t.salePrice||t.price)}</td>
          <td class="px-6 py-4 text-center">
             <span class="${t.stock>0?`bg-success/20 text-success`:`bg-danger/20 text-danger`} px-3 py-1 rounded-full text-xs font-bold leading-tight">
                ${t.stock>0?t.stock:`Hết hàng`}
             </span>
          </td>
          <td class="px-6 py-4 text-center">
            <button class="w-8 h-8 rounded bg-background border border-border text-textMuted inline-flex items-center justify-center hover:bg-primary hover:text-white transition-colors" title="Sửa"><iconify-icon icon="lucide:pencil"></iconify-icon></button>
            <button class="w-8 h-8 rounded bg-background border border-border text-danger inline-flex items-center justify-center hover:bg-danger hover:text-white transition-colors ml-2" title="Xoá"><iconify-icon icon="lucide:trash-2"></iconify-icon></button>
          </td>
        </tr>
      `).join(``)}else i.innerHTML=`<tr><td colspan="6" class="px-6 py-10 text-center text-danger font-bold"><iconify-icon icon="lucide:alert-circle" class="text-4xl mb-4 block"></iconify-icon> Không tải được dữ liệu bảng</td></tr>`}let l=document.getElementById(`btnNewProduct`);l&&l.addEventListener(`click`,()=>{alert(`Tính năng thêm sản phẩm yêu cầu Form Modals. Hiện tại dữ liệu đang đọc từ API mock thành công.`)})});