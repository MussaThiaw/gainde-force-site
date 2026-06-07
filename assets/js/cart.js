/* GAÏNDÉ FORCE v2 — Cart System */
window.GFCart=(function(){
  const KEY='gf_cart_v2';
  let cart=_load();
  function _load(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch{return[];}}
  function _save(){localStorage.setItem(KEY,JSON.stringify(cart));_badge();}
  function _badge(){
    const c=cart.reduce((s,i)=>s+i.qty,0);
    document.querySelectorAll('.cart-count').forEach(el=>{
      el.textContent=c;el.style.display=c>0?'flex':'none';
      if(c>0){el.classList.add('bounce');setTimeout(()=>el.classList.remove('bounce'),400);}
    });
  }
  function add(id){
    const p=getProductById(id);
    if(!p||!p.inStock)return;
    const ex=cart.find(i=>i.id===id);
    if(ex)ex.qty++;else cart.push({id,qty:1});
    _save();
    window.GFToast&&GFToast.show('✅ '+p.name.substring(0,28)+'... ajouté!','success');
    openDrawer();
  }
  function remove(id){cart=cart.filter(i=>i.id!==id);_save();_render();}
  function setQty(id,qty){
    if(qty<=0){remove(id);return;}
    const it=cart.find(i=>i.id===id);
    if(it){it.qty=qty;_save();_render();}
  }
  function clear(){cart=[];_save();_render();}
  function getTotal(){return cart.reduce((s,i)=>{const p=getProductById(i.id);return s+(p?p.price*i.qty:0);},0);}
  function getCount(){return cart.reduce((s,i)=>s+i.qty,0);}
  function getItems(){return cart.map(i=>{const p=getProductById(i.id);return p?{...p,qty:i.qty}:null;}).filter(Boolean);}
  function _imgHtml(p){
    return `<img src="${p.img1}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="cart-item-img-placeholder" style="display:none">${p.icon}</div>`
  }
  function _render(){
    const box=document.getElementById('cart-items');
    const tot=document.getElementById('cart-total-amount');
    const emp=document.getElementById('cart-empty');
    const ftr=document.getElementById('cart-footer');
    if(!box)return;
    const items=getItems();
    if(items.length===0){
      box.innerHTML='';
      if(emp)emp.style.display='flex';
      if(ftr)ftr.style.display='none';
    }else{
      if(emp)emp.style.display='none';
      if(ftr)ftr.style.display='block';
      box.innerHTML=items.map(it=>`
        <div class="cart-item">
          <div class="cart-item-img">${_imgHtml(it)}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${it.name}</div>
            <div class="cart-item-price">${formatPrice(it.price)}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="GFCart.setQty('${it.id}',${it.qty-1})">−</button>
              <span class="qty-display">${it.qty}</span>
              <button class="qty-btn" onclick="GFCart.setQty('${it.id}',${it.qty+1})">+</button>
              <button class="cart-item-remove" onclick="GFCart.remove('${it.id}')">✕</button>
            </div>
          </div>
          <div style="font-family:var(--font-display);color:var(--primary);font-size:.95rem;white-space:nowrap;flex-shrink:0">${formatPrice(it.price*it.qty)}</div>
        </div>`).join('');
    }
    if(tot)tot.textContent=formatPrice(getTotal());
  }
  function openDrawer(){_render();document.getElementById('cart-drawer')?.classList.add('open');document.getElementById('cart-overlay')?.classList.add('open');document.body.style.overflow='hidden';}
  function closeDrawer(){document.getElementById('cart-drawer')?.classList.remove('open');document.getElementById('cart-overlay')?.classList.remove('open');document.body.style.overflow='';}
  _badge();
  return{add,remove,setQty,clear,getTotal,getCount,getItems,openDrawer,closeDrawer};
})();
