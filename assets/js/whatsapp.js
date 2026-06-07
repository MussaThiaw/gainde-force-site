/* GAÏNDÉ FORCE v2 — WhatsApp System */
window.GFWhatsApp=(function(){
  const PHONE='221775097828'; // ← Remplacer par votre numéro réel
  function _msg(items,total){
    let m='🦁 *Bonjour Gaïndé Force !*\n\n';
    m+='Je souhaite commander :\n\n';
    items.forEach(i=>m+=`• *${i.name}* × ${i.qty} = ${formatPrice(i.price*i.qty)}\n`);
    m+=`\n💰 *Total estimé : ${formatPrice(total)}*\n\n`;
    m+='Merci de confirmer disponibilité, livraison et paiement. 🙏';
    return m;
  }
  function orderFromCart(){
    const items=window.GFCart.getItems();
    if(!items.length){window.GFToast&&GFToast.show('⚠️ Panier vide !','error');return;}
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(_msg(items,GFCart.getTotal()))}`, '_blank');
  }
  function quickOrder(id,qty=1){
    const p=getProductById(id);
    if(!p)return;
    if(!p.inStock){window.GFToast&&GFToast.show('⚠️ Rupture de stock','error');return;}
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(_msg([{...p,qty}],p.price*qty))}`, '_blank');
  }
  function openOrder(items,total){
    if(!items.length){window.GFToast&&GFToast.show('⚠️ Aucun article','error');return;}
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(_msg(items,total))}`, '_blank');
  }
  return{orderFromCart,quickOrder,openOrder};
})();
