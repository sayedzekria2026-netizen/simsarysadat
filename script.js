const DEFAULT_PRODUCTS=[
{id:1,name:"عطر مردانه جذاب",category:"عطر و ادکلن",price:"۲۴۰۰ افغانی",oldPrice:"۲۸۰۰",rating:"4.8",icon:"🧴",desc:"رایحه شیک و ماندگار برای استفاده روزانه."},
{id:2,name:"کرم مرطوب‌کننده پوست",category:"مراقبت پوست",price:"۲۸۰۰ افغانی",oldPrice:"۳۲۰۰",rating:"4.7",icon:"🫙",desc:"مراقبت روزانه برای پوست نرم و شاداب."},
{id:3,name:"رژ لب حرفه‌ای",category:"آرایشی و زیبایی",price:"۱۸۰۰ افغانی",oldPrice:"۲۰۰۰",rating:"4.9",icon:"💄",desc:"رنگ زیبا با ظاهر حرفه‌ای و ماندگار."},
{id:4,name:"شامپو تقویت مو",category:"مراقبت مو",price:"۱۶۰۰ افغانی",oldPrice:"۱۸۰۰",rating:"4.6",icon:"🧴",desc:"برای مراقبت و شادابی روزانه مو."}
];
const KEY="simsarysadat_products_v2";
function getProducts(){try{return JSON.parse(localStorage.getItem(KEY))||DEFAULT_PRODUCTS}catch(e){return DEFAULT_PRODUCTS}}
function saveProducts(p){localStorage.setItem(KEY,JSON.stringify(p))}
function renderProducts(filter="همه"){
 const grid=document.getElementById("productGrid"); if(!grid)return;
 const ps=getProducts().filter(p=>filter==="همه"||p.category===filter);
 grid.innerHTML=ps.length?ps.map(p=>`<article class="product-card">
 <div class="product-img">${p.image?`<img src="${p.image}" alt="${p.name}">`:`${p.icon||"✦"}`}</div>
 <div class="product-info"><span class="tag">${p.category||"محصول"}</span><h3>${p.name}</h3><p>${p.desc||""}</p>
 <div class="stars">★★★★★ <span>(${p.rating||"5.0"})</span></div><div class="price">${p.price}</div>
 <button class="order-btn" onclick="orderProduct('${String(p.name).replaceAll("'","\\'")}')">🛒 سفارش آنلاین</button></div></article>`).join(""):`<div class="empty">محصولی در این دسته موجود نیست.</div>`;
}
function orderProduct(name){const phone="93780018250";const msg=encodeURIComponent(`سلام، از وبسایت سیمساری برای سفارش «${name}» تماس گرفتم.`);window.location.href=`https://wa.me/${phone}?text=${msg}`}
document.addEventListener("DOMContentLoaded",()=>{
 renderProducts();
 const menu=document.getElementById("mobileMenu"),btn=document.getElementById("menuBtn");btn?.addEventListener("click",()=>menu.classList.toggle("open"));
 const lb=document.getElementById("langBtn"),lm=document.getElementById("langMenu");lb?.addEventListener("click",()=>lm.classList.toggle("open"));
 document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
 document.querySelectorAll(".category-grid a").forEach(a=>a.addEventListener("click",()=>{const f=a.dataset.cat;setTimeout(()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===f));renderProducts(f)},50)}));
 const form=document.getElementById("complaintForm");form?.addEventListener("submit",e=>{
  e.preventDefault();const n=document.getElementById("customerName").value,p=document.getElementById("customerPhone").value,t=document.getElementById("messageType").value,m=document.getElementById("messageText").value;
  const text=encodeURIComponent(`پیام جدید از سایت سیمساری%0Aنام: ${n}%0Aشماره: ${p}%0Aنوع: ${t}%0Aپیام: ${m}`);
  document.getElementById("formStatus").textContent="پیام آماده ارسال است؛ برای ارسال مستقیم روی WhatsApp کلیک کنید.";
  const a=document.createElement("a");a.href=`https://wa.me/93780018250?text=${text}`;a.target="_blank";a.className="btn primary";a.textContent="ارسال در WhatsApp";form.appendChild(a);
 });
});
