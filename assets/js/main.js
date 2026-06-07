/* GAÏNDÉ FORCE v2 — Main JS */

/* Toast */
window.GFToast=(function(){
  function show(msg,type='success'){
    let c=document.getElementById('gf-toasts');
    if(!c){c=document.createElement('div');c.id='gf-toasts';c.className='toast-container';document.body.appendChild(c);}
    const t=document.createElement('div');t.className=`toast ${type}`;t.innerHTML=msg;c.appendChild(t);
    setTimeout(()=>{t.style.animation='toastOut .4s ease forwards';setTimeout(()=>t.remove(),400);},3000);
  }
  return{show};
})();

/* Loader */
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('page-loader')?.classList.add('hidden'),900));

/* Navbar scroll */
const nav=document.querySelector('.navbar');
if(nav){const fn=()=>nav.classList.toggle('scrolled',window.scrollY>40);fn();window.addEventListener('scroll',fn,{passive:true});}

/* Hamburger */
const ham=document.querySelector('.hamburger');
const mob=document.getElementById('mobile-menu');
const ov=document.getElementById('menu-overlay');
function toggleMenu(o){ham?.classList.toggle('open',o);mob?.classList.toggle('open',o);ov?.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';}
ham?.addEventListener('click',()=>toggleMenu(!ham.classList.contains('open')));
ov?.addEventListener('click',()=>toggleMenu(false));
mob?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));

/* Cart drawer */
document.querySelector('.cart-icon-wrap')?.addEventListener('click',()=>GFCart.openDrawer());
document.getElementById('cart-close')?.addEventListener('click',()=>GFCart.closeDrawer());
document.getElementById('cart-overlay')?.addEventListener('click',()=>GFCart.closeDrawer());

/* Scroll reveal */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.stagger,.gold-underline').forEach(el=>obs.observe(el));

/* Active nav */
(function(){
  const page=window.location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a,.mobile-menu a').forEach(a=>{
    if(a.getAttribute('href')?.split('?')[0]===page)a.classList.add('active');
  });
})();

/* Search */
const searchInput=document.getElementById('search-input');
if(searchInput){
  let deb;
  searchInput.addEventListener('input',()=>{
    clearTimeout(deb);
    deb=setTimeout(()=>{
      const q=searchInput.value.trim();
      const cat=window._activeFilter||'all';
      const res=q?searchProducts(q):getProductsByCategory(cat);
      renderGrid(res,document.getElementById('product-grid'));
      _updCount(res.length);
    },280);
  });
}

/* Filter tabs */
document.querySelectorAll('.filter-tab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.filter-tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    window._activeFilter=tab.dataset.cat||'all';
    if(searchInput)searchInput.value='';
    const res=getProductsByCategory(window._activeFilter);
    renderGrid(res,document.getElementById('product-grid'));
    _updCount(res.length);
  });
});

function _updCount(n){const el=document.getElementById('results-count');if(el)el.textContent=n+' produit'+(n!==1?'s':'');}

/* Render grid */
function renderGrid(products,container){
  if(!container)return;
  if(!products||products.length===0){
    container.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:5rem 2rem;color:var(--text-3)">
      <div style="font-size:3rem;margin-bottom:1rem;opacity:.3">🔍</div>
      <p style="font-family:var(--font-cond);font-size:1.1rem">Aucun produit trouvé</p>
      <button onclick="location.reload()" class="btn btn-outline" style="margin-top:1rem">Réinitialiser</button>
    </div>`;
    return;
  }
  container.innerHTML=products.map(p=>buildProductCard(p)).join('');
  container.querySelectorAll('.reveal').forEach(el=>setTimeout(()=>el.classList.add('visible'),30));
}
window.renderGrid=renderGrid;
