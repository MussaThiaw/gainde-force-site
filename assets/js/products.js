/* ═══════════════════════════════════════════════════
   GAÏNDÉ FORCE v2 — Products Data
   IMAGES : déposer les photos dans assets/images/products/[categorie]/
   Format recommandé : .jpg ou .webp, 800×800px minimum
═══════════════════════════════════════════════════ */

const GF_PRODUCTS = [
  /* ══ HALTÈRES ══════════════════════════════════ */
  {
    id:'HLT-001', cat:'halteres', badge:'Bestseller',
    name:'Haltères Fonte 5kg (la paire)',
    desc:'Fonte solide revêtement antidérapant texturé. Idéal pour débutants et remise en forme. Construction robuste garantie.',
    oldPrice:10000, price:5000, discount:29, inStock:true, isNew:false, featured:true,
    // ↓ Remplacer par les vrais noms de fichiers photos
    img1:'assets/images/products/halteres/haltere-6kg-2.jpeg',
    img2:'assets/images/products/halteres/haltere-6kg-4.jpeg',
    icon:'🏋️'
  },
  {
    id:'HLT-007', cat:'halteres', badge:'Bestseller',
    name:'Haltères Fonte 6kg (la paire)',
    desc:'Fonte solide revêtement antidérapant texturé. Idéal pour débutants et remise en forme. Construction robuste garantie.',
    oldPrice:10000, price:5000, discount:29, inStock:true, isNew:false, featured:true,
    // ↓ Remplacer par les vrais noms de fichiers photos
    img1:'assets/images/products/halteres/haltere-6kg-1.jpeg',
    img2:'assets/images/products/halteres/haltere-6kg-4.jpeg',
    icon:'🏋️'
  },
  {
    id:'HLT-002', cat:'halteres', badge:'Promo',
    name:'Haltères Fonte 10kg (la paire)',
    desc:'Fonte certifiée qualité pro, grip ergonomique crantée. Parfait pour entraînements intermédiaires. Finition anti-oxydation.',
    oldPrice:20000, price:7000, discount:27, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/halteres/haltere-10kg-1.jpeg',
    img2:'assets/images/products/halteres/haltere-10kg-2.jpeg',
    
    
  },
  {
    id:'HLT-003', cat:'halteres', badge:'Promo',
    name:'Haltères Fonte 12kg (la paire)',
    desc:'Fonte qualité supérieure, revêtement antirouille garanti 2 ans. Pour progresser vers les niveaux avancés en sécurité.',
    oldPrice:20000, price:7000, discount:29, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/halteres/haltere-12kg-1.jpeg',
    img2:'assets/images/products/halteres/haltere-15kg-2.jpeg',
    icon:'🏋️'
  },
  {
    id:'HLT-004', cat:'halteres', badge:null,
    name:'Haltères Hexagonaux 15kg (paire)',
    desc:'Design hexagonal anti-roulement pour sol protégé. Finition noire mate premium. Idéal pour exercices intenses.',
    oldPrice:28000, price:10000, discount:24, inStock:true, isNew:true, featured:true,
    img1:'assets/images/products/halteres/haltere-15kg-1.jpeg',
    img2:'assets/images/products/halteres/haltere-15kg-2.jpeg',
    icon:'🏋️'
  },
  {
    id:'HLT-005', cat:'halteres', badge:null,
    name:'Haltères Fonte 8kg (paire)',
    desc:'Revêtement Fonte complet pour protéger vos sols. Grip optimal en toutes conditions. Silencieux et durables.',
    oldPrice:10000, price:5000, discount:25, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/halteres/haltere-8kg-1.jpeg',
    img2:'assets/images/products/halteres/haltere-6kg-4.jpeg',
    icon:'🏋️'
  },
  {
    id:'HLT-006', cat:'halteres', badge:'Nouveau',
    name:'Haltères Fonte  20kg',
    desc:'Revêtement Fonte complet pour protéger vos sols. Grip optimal en toutes conditions. Silencieux et durables.',
    oldPrice:30000, price:12000, discount:24, inStock:true, isNew:true, featured:true,
    img1:'assets/images/products/halteres/haltere-15kg-2.jpeg',
    img2:'assets/images/products/halteres/haltere-6kg-2.jpeg',
    icon:'🏋️'
  },
  /* ══ BARRES ════════════════════════════════════ */
  {
    id:'BAR-001', cat:'barres', badge:'Nouveau',
    name:'Barre Biceps 20kg et 15kg',
    desc:'Hex bar pour soulevé de terre, shrugs et farmer walk. Poignées neutres pour meilleure posture lombaire.',
    oldPrice:35000, price:13000, discount:27, inStock:true, isNew:true, featured:false,
    img1:'assets/images/products/barres/barre-5.jpeg',
    
    icon:'🔱'
    
  },
  {
    id:'BAR-002', cat:'barres', badge:'Promo',
    name:'Barre Multifonctions Abdos/Traction',
    desc:'Traction + abdominaux + dips en un équipement. Installation sans perçage. Charge max 120kg. Multi-prises.',
    oldPrice:35000, price:23000, discount:29, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/barres/barre-1.jpeg',
    img2:'assets/images/products/barres/barre-2.jpeg',
    icon:'🔱'
  },
  {
    id:'BAR-003', cat:'barres', badge:null,
    name:'Barre Multifonctions',
    desc:'Barre courbée spéciale curl biceps et triceps. Prises ergonomiques crantées pour moins de stress articulaire.',
    oldPrice:28000, price:23000, discount:32, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/barres/barre-4.jpeg',
    img2:'assets/images/products/barres/barre-3.jpeg',
    icon:'🔱'
  },
  {
    id:'BAR-004', cat:'barres', badge:'Bestseller',
    name:'Banc de Couchage',
    desc:'Acier haute résistance certifié. Charge max 300kg. Rotation lisse sur roulements. Standard olympique international.',
    oldPrice:75000, price:55000, discount:27, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/barres/barre-6.jpeg',
    
    icon:'🔱'
  },
  /*{
    id:'BAR-005', cat:'barres', badge:null,
    name:'Disques Fonte 5kg × 4 (lot)',
    desc:'Lot de 4 disques 5kg en fonte solide. Compatible toutes barres standards 30mm et olympiques.',
    oldPrice:32000, price:24000, discount:25, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/barres/disques-fonte-1.jpg',
    img2:'assets/images/products/barres/disques-fonte-2.jpg',
    icon:'⚙️'
  }, */
  /* ══ ACCESSOIRES ═══════════════════════════════ */
  /* {
    id:'ACC-001', cat:'accessoires', badge:'Promo',
    name:'Gants Musculation Pro',
    desc:'Gants rembourrés avec attache-poignet. Cuir synthétique respirant perforé. Tailles S à XXL disponibles.',
    oldPrice:9500, price:6500, discount:32, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/accessoires/gants-pro-1.jpg',
    img2:'assets/images/products/accessoires/gants-pro-2.jpg',
    icon:'🧤'
  },
  {
    id:'ACC-002', cat:'accessoires', badge:null,
    name:'Tapis de Sport Premium 6mm',
    desc:'Tapis antidérapant 180×60cm en mousse haute densité. Surface texturée pour grip parfait.',
    oldPrice:15000, price:10500, discount:30, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/accessoires/tapis-sport-1.jpg',
    img2:'assets/images/products/accessoires/tapis-sport-2.jpg',
    icon:'🧘'
  },
  {
    id:'ACC-003', cat:'accessoires', badge:'Bestseller',
    name:'Corde à Sauter Pro Speed',
    desc:'Câble acier gainé ultra-léger, roulements à billes doubles, poignées ergonomiques. Idéal HIIT.',
    oldPrice:8000, price:5500, discount:31, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/accessoires/corde-sauter-1.jpg',
    img2:'assets/images/products/accessoires/corde-sauter-2.jpg',
    icon:'🪢'
  },
  {
    id:'ACC-004', cat:'accessoires', badge:null,
    name:'Bandes de Résistance Set 5',
    desc:'Set complet 5 niveaux (5 à 40kg). Latex naturel premium. Idéal rééducation et musculation légère.',
    oldPrice:14000, price:9000, discount:36, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/accessoires/bandes-resistance-1.jpg',
    img2:'assets/images/products/accessoires/bandes-resistance-2.jpg',
    icon:'🎯'
  },
  {
    id:'ACC-005', cat:'accessoires', badge:'Nouveau',
    name:'Ceinture Lombaire Musculation',
    desc:'Ceinture 10cm large pour protection lombaire optimale. Cuir synthétique premium, double fermeture velcro.',
    oldPrice:18000, price:12500, discount:31, inStock:true, isNew:true, featured:false,
    img1:'assets/images/products/accessoires/ceinture-lombaire-1.jpg',
    img2:'assets/images/products/accessoires/ceinture-lombaire-2.jpg',
    icon:'📏'
  },
  {
    id:'ACC-006', cat:'accessoires', badge:null,
    name:'Straps de Poignet (la paire)',
    desc:'Sangles coton renforcé 60cm. Pour soulevés lourds : deadlift, rowing. Grip maximal.',
    oldPrice:6000, price:4000, discount:33, inStock:true, isNew:false, featured:false,
    img1:'assets/images/products/accessoires/straps-1.jpg',
    img2:'assets/images/products/accessoires/straps-2.jpg',
    icon:'🔗'
  }, */ 
  /* ══ PACKS ═════════════════════════════════════ */
  /*{
    id:'PCK-001', cat:'packs', badge:'PACK',
    name:'Pack Débutant Complet',
    desc:'Haltères 5kg + tapis 6mm + gants pro + corde à sauter + guide PDF offert.',
    oldPrice:48000, price:33000, discount:31, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/packs/pack-debutant-1.jpg',
    img2:'assets/images/products/packs/pack-debutant-2.jpg',
    icon:'📦'
  },
  {
    id:'PCK-002', cat:'packs', badge:'PACK',
    name:'Pack Home Gym Intermédiaire',
    desc:'Haltères 10kg + barre EZ + disques 10kg + gants + straps. La gym complète à la maison.',
    oldPrice:95000, price:67000, discount:30, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/packs/pack-home-gym-1.jpg',
    img2:'assets/images/products/packs/pack-home-gym-2.jpg',
    icon:'📦'
  },
  {
    id:'PCK-003', cat:'packs', badge:'BEST PACK',
    name:'Pack Pro Compétition',
    desc:'Barre olympique + disques 50kg + barre EZ + haltères 15kg + ceinture + gants pro.',
    oldPrice:220000, price:155000, discount:30, inStock:true, isNew:false, featured:true,
    img1:'assets/images/products/packs/pack-pro-1.jpg',
    img2:'assets/images/products/packs/pack-pro-2.jpg',
    icon:'📦'
  },
  {
    id:'PCK-004', cat:'packs', badge:'NOUVEAU',
    name:'Pack Cardio & Fitness',
    desc:'Corde à sauter pro + tapis 8mm + set 5 bandes résistance + gants légers.',
    oldPrice:42000, price:28000, discount:33, inStock:true, isNew:true, featured:false,
    img1:'assets/images/products/packs/pack-cardio-1.jpg',
    img2:'assets/images/products/packs/pack-cardio-2.jpg',
    icon:'📦'
  }, */
];

/* ── Helpers ──────────────────────────────────────── */
function getProductById(id){ return GF_PRODUCTS.find(p=>p.id===id)||null; }
function getProductsByCategory(cat){ return(!cat||cat==='all')?GF_PRODUCTS:GF_PRODUCTS.filter(p=>p.cat===cat); }
function getFeaturedProducts(){ return GF_PRODUCTS.filter(p=>p.featured); }
function searchProducts(q){ const s=q.toLowerCase(); return GF_PRODUCTS.filter(p=>p.name.toLowerCase().includes(s)||p.desc.toLowerCase().includes(s)||getCatLabel(p.cat).toLowerCase().includes(s)); }
function formatPrice(n){ return n.toLocaleString('fr-FR')+' FCFA'; }
function getCatLabel(c){ return{halteres:'Haltères',barres:'Barres',accessoires:'Accessoires',packs:'Packs Fitness'}[c]||c; }

/* ── Image helper : retourne vrai <img> OU placeholder ─ */
function productImgHTML(p, cls=''){
  // On tente d'afficher img1. Si elle n'existe pas → placeholder visible
  return `
    <img src="${p.img1}" alt="${p.name}"
         class="pimg-main${cls?' '+cls:''}"
         onerror="this.style.display='none';this.nextElementSibling.style.display='none';this.parentElement.querySelector('.pimg-placeholder').style.display='flex'">
    <img src="${p.img2}" alt="${p.name} - vue 2"
         class="pimg-hover"
         onerror="this.style.display='none'">
    <div class="pimg-placeholder" style="display:none">
      <span class="ph-icon">${p.icon}</span>
      <span class="ph-label">${p.name}</span>
      <span class="ph-upload-hint">📂 Ajouter la photo ici</span>
    </div>`;
}

/* ── Constructeur de carte produit ────────────────── */
function buildProductCard(p){
  const packs=['PACK','BEST PACK','NOUVEAU'];
  const badgeHtml = p.badge
    ? `<span class="${packs.includes(p.badge)?'badge-new':'badge-sale'}">${p.badge}</span>`
    : `<span class="badge-sale">-${p.discount}%</span>`;
  const newBadge = (p.isNew&&!['Nouveau','NOUVEAU'].includes(p.badge))
    ? '<span class="badge-new" style="margin-top:.25rem">Nouveau</span>':''
  const outOfStock = !p.inStock
    ? `<div style="position:absolute;inset:0;background:rgba(13,13,20,.7);display:flex;align-items:center;justify-content:center;z-index:3;border-radius:var(--r-lg) var(--r-lg) 0 0"><span style="font-family:var(--font-cond);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.45);font-size:.78rem">Rupture de stock</span></div>`:''

  return `
<article class="product-card reveal" data-id="${p.id}" data-cat="${p.cat}">
  <div class="product-card-img">
    <div class="badges">${badgeHtml}${newBadge}</div>
    <div class="quick-actions">
      <button class="btn-icon" onclick="event.stopPropagation();GFWhatsApp.quickOrder('${p.id}')" title="Commander via WhatsApp">
        <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/><path d="M12 0C5.374 0 0 5.373 0 12c0 2.049.536 3.965 1.475 5.634L0 24l6.583-1.455A11.927 11.927 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.848 0-3.583-.502-5.073-1.382l-.361-.215-3.763.83.862-3.659-.236-.374A9.808 9.808 0 012.182 12C2.182 6.477 6.477 2.182 12 2.182S21.818 6.477 21.818 12 17.523 21.818 12 21.818z"/></svg>
      </button>
    </div>
    <a href="produit.html?id=${p.id}" style="display:flex;align-items:stretch;width:100%;height:100%;position:absolute;inset:0">
      ${productImgHTML(p)}
    </a>
    <div class="img-overlay"></div>
    ${outOfStock}
  </div>
  <div class="product-card-body">
    <p class="product-cat">${getCatLabel(p.cat)}</p>
    <a href="produit.html?id=${p.id}" style="text-decoration:none">
      <h3 class="product-name">${p.name}</h3>
    </a>
    <div class="product-prices">
      <span class="price-old">${formatPrice(p.oldPrice)}</span>
      <span class="price-new">${formatPrice(p.price)}</span>
    </div>
  </div>
  <div class="product-card-footer">
    <button class="btn btn-gold btn-sm" onclick="GFCart.add('${p.id}')" ${!p.inStock?'disabled':''}>
      <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
      Ajouter
    </button>
    <button class="btn btn-whatsapp btn-sm" onclick="GFWhatsApp.quickOrder('${p.id}')">
      <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/><path d="M12 0C5.374 0 0 5.373 0 12c0 2.049.536 3.965 1.475 5.634L0 24l6.583-1.455A11.927 11.927 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.848 0-3.583-.502-5.073-1.382l-.361-.215-3.763.83.862-3.659-.236-.374A9.808 9.808 0 012.182 12C2.182 6.477 6.477 2.182 12 2.182S21.818 6.477 21.818 12 17.523 21.818 12 21.818z"/></svg>
      WhatsApp
    </button>
  </div>
</article>`;
}
