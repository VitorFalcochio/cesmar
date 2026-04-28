/* ================================================================
   CESMAR — script.js
   Cart, Products, Modals, Checkout, WhatsApp
================================================================ */

/* ---- PRODUCT DATA ------------------------------------------- */
const products = [
    {
        id: 1,
        name: 'Cesta Econômica',
        price: 89.90,
        originalPrice: 109.90,
        category: 'economica',
        badge: 'Mais vendida',
        badgeClass: 'badge--popular',
        rating: 4.8,
        reviews: 342,
        colorBg: 'linear-gradient(145deg, #fdf8ed 0%, #faecc8 100%)',
        colorAccent: '#d4a017',
        shortItems: '8 itens · Arroz, Feijão, Açúcar, Óleo + mais',
        description: 'Nossa cesta mais acessível, com todos os itens essenciais para o dia a dia. Qualidade garantida com o melhor custo-benefício do mercado.',
        items: [
            { qty: '5kg',   name: 'Arroz Agulhinha Tipo 1' },
            { qty: '1kg',   name: 'Feijão Carioca' },
            { qty: '1kg',   name: 'Açúcar Cristal' },
            { qty: '900ml', name: 'Óleo de Soja' },
            { qty: '500g',  name: 'Macarrão Espaguete' },
            { qty: '1kg',   name: 'Sal Refinado' },
            { qty: '1kg',   name: 'Farinha de Trigo' },
            { qty: '200g',  name: 'Café Solúvel' }
        ]
    },
    {
        id: 2,
        name: 'Cesta Essencial',
        price: 149.90,
        originalPrice: 179.90,
        category: 'essencial',
        badge: 'Popular',
        badgeClass: 'badge--new',
        rating: 4.9,
        reviews: 523,
        colorBg: 'linear-gradient(145deg, #fdf6e3 0%, #f5e09a 100%)',
        colorAccent: '#b8890f',
        shortItems: '13 itens · Completa para a semana toda',
        description: 'A Cesta Essencial vai além do básico, com mais variedade para a família. Itens para café da manhã, almoço e jantar.',
        items: [
            { qty: '5kg',   name: 'Arroz Agulhinha Tipo 1' },
            { qty: '1kg',   name: 'Feijão Carioca' },
            { qty: '2kg',   name: 'Açúcar Cristal' },
            { qty: '900ml', name: 'Óleo de Soja' },
            { qty: '500g×2',name: 'Macarrão Espaguete' },
            { qty: '1kg',   name: 'Sal Refinado' },
            { qty: '1kg',   name: 'Farinha de Trigo' },
            { qty: '500g',  name: 'Café em Pó' },
            { qty: '340g×2',name: 'Extrato de Tomate' },
            { qty: '750ml', name: 'Vinagre' },
            { qty: '12un',  name: 'Caldo de Galinha' },
            { qty: '400g',  name: 'Leite em Pó' },
            { qty: '2un',   name: 'Biscoito Recheado' }
        ]
    },
    {
        id: 3,
        name: 'Cesta Família',
        price: 219.90,
        originalPrice: 259.90,
        category: 'familia',
        badge: 'Mais completa',
        badgeClass: 'badge--highlight',
        rating: 4.9,
        reviews: 289,
        colorBg: 'linear-gradient(145deg, #f4fbf6 0%, #c8e6d0 100%)',
        colorAccent: '#1a4d2e',
        shortItems: '18 itens · Quantidade para famílias maiores',
        description: 'Pensada para famílias maiores que precisam de quantidade e variedade. 18 itens para uma semana completa de refeições.',
        items: [
            { qty: '5kg×2', name: 'Arroz Agulhinha Tipo 1' },
            { qty: '2kg',   name: 'Feijão Carioca' },
            { qty: '2kg',   name: 'Açúcar Cristal' },
            { qty: '900ml×2',name:'Óleo de Soja' },
            { qty: '500g×2',name: 'Macarrão Espaguete' },
            { qty: '1kg',   name: 'Sal Refinado' },
            { qty: '1kg',   name: 'Farinha de Trigo' },
            { qty: '500g',  name: 'Café em Pó Premium' },
            { qty: '340g×4',name: 'Molho de Tomate' },
            { qty: '750ml', name: 'Vinagre' },
            { qty: '12un',  name: 'Caldo de Galinha/Carne' },
            { qty: '400g×2',name: 'Leite em Pó' },
            { qty: '2un',   name: 'Biscoito Cream Cracker' },
            { qty: '2un',   name: 'Biscoito Recheado' },
            { qty: '2un',   name: 'Sardinha em Lata' },
            { qty: '500g',  name: 'Amido de Milho' },
            { qty: '200g×2',name: 'Achocolatado em Pó' },
            { qty: '1L',    name: 'Suco em Caixinha (mix)' }
        ]
    },
    {
        id: 4,
        name: 'Cesta Premium',
        price: 349.90,
        originalPrice: 399.90,
        category: 'premium',
        badge: 'Premium',
        badgeClass: 'badge--premium',
        rating: 5.0,
        reviews: 156,
        colorBg: 'linear-gradient(145deg, #fafaf8 0%, #e8dfc8 100%)',
        colorAccent: '#7a5c28',
        shortItems: '22 itens · Marcas selecionadas e itens especiais',
        description: 'Nossa linha premium com marcas selecionadas, produtos de primeira linha e itens especiais. Ideal para presentear ou para quem não abre mão de qualidade.',
        items: [
            { qty: '5kg',   name: 'Arroz Agulhinha Extra' },
            { qty: '1kg',   name: 'Feijão Preto Premium' },
            { qty: '1kg',   name: 'Açúcar Refinado' },
            { qty: '500ml', name: 'Azeite de Oliva Extra Virgem' },
            { qty: '500g×2',name: 'Massa Italiana Premium' },
            { qty: '1kg',   name: 'Sal Marinho' },
            { qty: '1kg',   name: 'Farinha de Trigo Especial' },
            { qty: '250g',  name: 'Café Gourmet Moído' },
            { qty: '340g×4',name: 'Molho de Tomate Premium' },
            { qty: '500ml', name: 'Vinagre Balsâmico' },
            { qty: '400g',  name: 'Leite em Pó Integral' },
            { qty: '3un',   name: 'Biscoito Integral Gourmet' },
            { qty: '2un',   name: 'Atum em Azeite' },
            { qty: '500g',  name: 'Achocolatado Premium' },
            { qty: '1L×2',  name: 'Suco Integral Natural' },
            { qty: '200g',  name: 'Mel Puro' },
            { qty: '500g',  name: 'Granola Premium' },
            { qty: '2un',   name: 'Creme de Leite 200g' },
            { qty: '200ml', name: 'Leite de Coco' },
            { qty: '150ml', name: 'Shoyu Premium' },
            { qty: '500g',  name: 'Amendoim Torrado' },
            { qty: '500g',  name: 'Maionese' }
        ]
    },
    {
        id: 5,
        name: 'Cesta Empresarial',
        price: 79.90,
        originalPrice: null,
        category: 'empresarial',
        badge: 'Para empresas',
        badgeClass: 'badge--business',
        rating: 4.7,
        reviews: 87,
        colorBg: 'linear-gradient(145deg, #f4fbf6 0%, #b8d8c4 100%)',
        colorAccent: '#2d6a42',
        shortItems: '10 itens · Min. 10 unidades · Para ações corporativas',
        description: 'Ideal para empresas que desejam oferecer benefícios a funcionários, realizar ações sociais ou pedidos recorrentes. Preços especiais por volume.',
        minQty: 10,
        items: [
            { qty: '5kg',   name: 'Arroz Agulhinha Tipo 1' },
            { qty: '1kg',   name: 'Feijão Carioca' },
            { qty: '1kg',   name: 'Açúcar Cristal' },
            { qty: '900ml', name: 'Óleo de Soja' },
            { qty: '500g×2',name: 'Macarrão Espaguete' },
            { qty: '1kg',   name: 'Sal Refinado' },
            { qty: '500g',  name: 'Café em Pó' },
            { qty: '1kg',   name: 'Farinha de Trigo' },
            { qty: '400g',  name: 'Leite em Pó' },
            { qty: '340g×2',name: 'Extrato de Tomate' }
        ]
    }
];

/* ---- BASKET ITEMS DATA ------------------------------------- */
const basketItems = [
    // Grãos e Cereais
    { id: 'b1',  cat: 'graos',     catLabel: 'Grãos e Cereais',        name: 'Arroz Agulhinha Tipo 1',      qty_label: '5kg',   price: 26.90 },
    { id: 'b2',  cat: 'graos',     catLabel: 'Grãos e Cereais',        name: 'Arroz Agulhinha Extra',       qty_label: '5kg',   price: 31.90 },
    { id: 'b3',  cat: 'graos',     catLabel: 'Grãos e Cereais',        name: 'Feijão Carioca',              qty_label: '1kg',   price: 8.90  },
    { id: 'b4',  cat: 'graos',     catLabel: 'Grãos e Cereais',        name: 'Feijão Preto Premium',        qty_label: '1kg',   price: 10.90 },
    // Óleos e Gorduras
    { id: 'b5',  cat: 'oleos',     catLabel: 'Óleos e Gorduras',       name: 'Óleo de Soja',                qty_label: '900ml', price: 7.90  },
    { id: 'b6',  cat: 'oleos',     catLabel: 'Óleos e Gorduras',       name: 'Azeite de Oliva Extra Virgem',qty_label: '500ml', price: 29.90 },
    // Açúcar e Adoçantes
    { id: 'b7',  cat: 'acucar',    catLabel: 'Açúcar e Adoçantes',     name: 'Açúcar Cristal',              qty_label: '1kg',   price: 4.90  },
    { id: 'b8',  cat: 'acucar',    catLabel: 'Açúcar e Adoçantes',     name: 'Açúcar Refinado',             qty_label: '1kg',   price: 5.90  },
    { id: 'b9',  cat: 'acucar',    catLabel: 'Açúcar e Adoçantes',     name: 'Mel Puro',                    qty_label: '200g',  price: 18.90 },
    // Massas e Farinhas
    { id: 'b10', cat: 'massas',    catLabel: 'Massas e Farinhas',      name: 'Macarrão Espaguete',          qty_label: '500g',  price: 3.90  },
    { id: 'b11', cat: 'massas',    catLabel: 'Massas e Farinhas',      name: 'Massa Italiana Premium',      qty_label: '500g',  price: 7.90  },
    { id: 'b12', cat: 'massas',    catLabel: 'Massas e Farinhas',      name: 'Farinha de Trigo',            qty_label: '1kg',   price: 4.90  },
    { id: 'b13', cat: 'massas',    catLabel: 'Massas e Farinhas',      name: 'Farinha de Trigo Especial',   qty_label: '1kg',   price: 6.90  },
    { id: 'b14', cat: 'massas',    catLabel: 'Massas e Farinhas',      name: 'Amido de Milho',              qty_label: '500g',  price: 3.90  },
    // Temperos e Condimentos
    { id: 'b15', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Sal Refinado',                qty_label: '1kg',   price: 2.90  },
    { id: 'b16', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Sal Marinho',                 qty_label: '1kg',   price: 4.90  },
    { id: 'b17', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Extrato de Tomate',           qty_label: '340g',  price: 3.50  },
    { id: 'b18', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Molho de Tomate',             qty_label: '340g',  price: 3.90  },
    { id: 'b19', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Molho de Tomate Premium',     qty_label: '340g',  price: 5.90  },
    { id: 'b20', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Vinagre',                     qty_label: '750ml', price: 4.90  },
    { id: 'b21', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Vinagre Balsâmico',           qty_label: '500ml', price: 14.90 },
    { id: 'b22', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Caldo de Galinha/Carne',      qty_label: '12un',  price: 4.90  },
    { id: 'b23', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Maionese',                    qty_label: '500g',  price: 8.90  },
    { id: 'b24', cat: 'temperos',  catLabel: 'Temperos e Condimentos', name: 'Shoyu Premium',               qty_label: '150ml', price: 9.90  },
    // Café e Bebidas
    { id: 'b25', cat: 'bebidas',   catLabel: 'Café e Bebidas',         name: 'Café Solúvel',                qty_label: '200g',  price: 12.90 },
    { id: 'b26', cat: 'bebidas',   catLabel: 'Café e Bebidas',         name: 'Café em Pó',                  qty_label: '500g',  price: 14.90 },
    { id: 'b27', cat: 'bebidas',   catLabel: 'Café e Bebidas',         name: 'Café Gourmet Moído',          qty_label: '250g',  price: 22.90 },
    { id: 'b28', cat: 'bebidas',   catLabel: 'Café e Bebidas',         name: 'Suco em Caixinha',            qty_label: '1L',    price: 6.90  },
    { id: 'b29', cat: 'bebidas',   catLabel: 'Café e Bebidas',         name: 'Suco Integral Natural',       qty_label: '1L',    price: 9.90  },
    // Laticínios
    { id: 'b30', cat: 'laticinios',catLabel: 'Laticínios',             name: 'Leite em Pó',                 qty_label: '400g',  price: 14.90 },
    { id: 'b31', cat: 'laticinios',catLabel: 'Laticínios',             name: 'Leite em Pó Integral',        qty_label: '400g',  price: 16.90 },
    { id: 'b32', cat: 'laticinios',catLabel: 'Laticínios',             name: 'Creme de Leite',              qty_label: '200g',  price: 4.90  },
    { id: 'b33', cat: 'laticinios',catLabel: 'Laticínios',             name: 'Leite de Coco',               qty_label: '200ml', price: 6.90  },
    { id: 'b34', cat: 'laticinios',catLabel: 'Laticínios',             name: 'Achocolatado em Pó',          qty_label: '200g',  price: 6.90  },
    { id: 'b35', cat: 'laticinios',catLabel: 'Laticínios',             name: 'Achocolatado Premium',        qty_label: '500g',  price: 14.90 },
    // Proteínas e Enlatados
    { id: 'b36', cat: 'proteinas', catLabel: 'Proteínas e Enlatados',  name: 'Sardinha em Lata',            qty_label: 'un',    price: 5.90  },
    { id: 'b37', cat: 'proteinas', catLabel: 'Proteínas e Enlatados',  name: 'Atum em Azeite',              qty_label: 'un',    price: 8.90  },
    // Biscoitos e Snacks
    { id: 'b38', cat: 'snacks',    catLabel: 'Biscoitos e Snacks',     name: 'Biscoito Cream Cracker',      qty_label: 'un',    price: 4.90  },
    { id: 'b39', cat: 'snacks',    catLabel: 'Biscoitos e Snacks',     name: 'Biscoito Recheado',           qty_label: 'un',    price: 4.90  },
    { id: 'b40', cat: 'snacks',    catLabel: 'Biscoitos e Snacks',     name: 'Biscoito Integral Gourmet',   qty_label: 'un',    price: 7.90  },
    { id: 'b41', cat: 'snacks',    catLabel: 'Biscoitos e Snacks',     name: 'Granola Premium',             qty_label: '500g',  price: 16.90 },
    { id: 'b42', cat: 'snacks',    catLabel: 'Biscoitos e Snacks',     name: 'Amendoim Torrado',            qty_label: '500g',  price: 8.90  },
];

/* ---- CART STATE -------------------------------------------- */
let cart = JSON.parse(localStorage.getItem('cesmar_cart') || '[]');
let currentFilter = 'all';
let modalQty = 1;
let openProductId = null;

/* ---- CUSTOM BASKET STATE ----------------------------------- */
let customBasket = JSON.parse(localStorage.getItem('cesmar_custom_basket') || '{}');
let cbCurrentCat = 'all';

/* ---- HELPERS ----------------------------------------------- */
const fmt = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const $ = id => document.getElementById(id);
const on = (el, ev, fn) => el && el.addEventListener(ev, fn);
const API_BASE_URL = window.location.origin;

function saveCart() { localStorage.setItem('cesmar_cart', JSON.stringify(cart)); }

function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

function showToast(msg) {
    const t = $('toast');
    $('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(t._to);
    t._to = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ---- CUSTOM BASKET LOGIC ----------------------------------- */
function cbRawTotal() {
    return basketItems.reduce((sum, item) => sum + (customBasket[item.id] || 0) * item.price, 0);
}

function cbItemCount() {
    return Object.values(customBasket).reduce((s, q) => s + q, 0);
}

function cbDiscountRate(total) {
    if (total >= 150) return 0.10;
    if (total >= 80)  return 0.05;
    return 0;
}

const catIcon = {
    graos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22V10"/><line x1="12" y1="3" x2="12" y2="6"/>
        <path d="M12 10C10.5 7.5 8 7 5.5 8.5c2.5.5 4.5 1.5 6.5 4.5"/>
        <path d="M12 10C13.5 7.5 16 7 18.5 8.5c-2.5.5-4.5 1.5-6.5 4.5"/>
        <path d="M12 15C10.5 12.5 8 12 5.5 13.5c2.5.5 4.5 1.5 6.5 4.5"/>
        <path d="M12 15C13.5 12.5 16 12 18.5 13.5c-2.5.5-4.5 1.5-6.5 4.5"/>
    </svg>`,
    oleos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 3h6"/><path d="M13 3v2.5l3 2.5v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l3-2.5V3"/>
        <path d="M9.5 14c0-1.5 1.5-2.5 2.5-2.5s2.5 1 2.5 2.5"/>
    </svg>`,
    acucar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="4" rx="1"/>
        <path d="M5 8l1.5 12h11L19 8"/>
        <path d="M10.5 12.5h3"/><path d="M12 11v3"/>
    </svg>`,
    massas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 11c0-4.42 4.03-8 9-8s9 3.58 9 8"/>
        <path d="M3 11l1.8 8H19.2L21 11"/>
        <path d="M8 11v3"/><path d="M12 11v3"/><path d="M16 11v3"/>
    </svg>`,
    temperos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </svg>`,
    bebidas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/>
        <line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/><line x1="14" y1="2" x2="14" y2="5"/>
    </svg>`,
    laticinios: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 2h8"/><path d="M9 2v2.8a4 4 0 0 1-.67 2.22L7 9a4 4 0 0 0-.67 2.22V20a2 2 0 0 0 2 2h7.34a2 2 0 0 0 2-2v-8.78A4 4 0 0 0 17 9l-1.33-1.98A4 4 0 0 1 15 4.8V2"/>
        <line x1="7" y1="15" x2="17" y2="15"/>
    </svg>`,
    proteinas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6z"/>
        <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/>
        <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 3.98-.23 7.77 2.27 10.5C7.58 18.03 7 15.6 7 13.33"/>
        <circle cx="8.5" cy="12" r="1.2" fill="currentColor" stroke="none"/>
    </svg>`,
    snacks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <circle cx="9.5" cy="10" r="1" fill="currentColor" stroke="none"/>
        <circle cx="14" cy="9.5" r="1" fill="currentColor" stroke="none"/>
        <circle cx="10" cy="14.5" r="1" fill="currentColor" stroke="none"/>
        <circle cx="14.5" cy="14" r="1" fill="currentColor" stroke="none"/>
    </svg>`,
};

let cbSearchQuery = '';

function cbItemCard(item) {
    const qty = customBasket[item.id] || 0;
    const icon = catIcon[item.cat] || catIcon.snacks;
    return `<div class="cb-item${qty > 0 ? ' cb-item--selected' : ''}" data-bid="${item.id}" data-cat="${item.cat}">
        <div class="cb-item__icon">${icon}</div>
        <div class="cb-item__body">
            <div class="cb-item__name">${item.name}</div>
            <div class="cb-item__sub">${item.qty_label}</div>
        </div>
        <div class="cb-item__tail">
            <div class="cb-item__price">${fmt(item.price)}</div>
            ${qty === 0
                ? `<button class="cb-item__add-btn" data-action="cb-add" data-bid="${item.id}" aria-label="Adicionar ${item.name}">
                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                   </button>`
                : `<div class="cb-item__stepper">
                       <button class="cb-stepper-btn" data-action="cb-dec" data-bid="${item.id}">−</button>
                       <span class="cb-stepper-val">${qty}</span>
                       <button class="cb-stepper-btn" data-action="cb-inc" data-bid="${item.id}">+</button>
                   </div>`
            }
        </div>
    </div>`;
}

const catOrder = ['graos','oleos','acucar','massas','temperos','bebidas','laticinios','proteinas','snacks'];

function renderCbItems(cat) {
    cbCurrentCat = cat;
    document.querySelectorAll('.cb-cat').forEach(b => b.classList.toggle('cb-cat--active', b.dataset.cat === cat));
    const grid = $('cbItemsGrid');
    if (!grid) return;

    const q = cbSearchQuery.toLowerCase().trim();
    let list = cat === 'all' ? basketItems : basketItems.filter(i => i.cat === cat);
    if (q) list = list.filter(i => i.name.toLowerCase().includes(q) || i.catLabel.toLowerCase().includes(q));

    if (!list.length) {
        grid.innerHTML = `<div class="cb-no-results">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--cream-3)" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <span>Nenhum resultado para "<strong>${q}</strong>"</span>
        </div>`;
        return;
    }

    // Categoria específica ou busca ativa → grade plana
    if (cat !== 'all' || q) {
        grid.innerHTML = list.map(cbItemCard).join('');
        return;
    }

    // Modo "Todos" → agrupar por categoria com cabeçalhos
    grid.innerHTML = catOrder.map(c => {
        const items = list.filter(i => i.cat === c);
        if (!items.length) return '';
        const label = items[0].catLabel;
        return `<div class="cb-group" data-cat="${c}">
            <div class="cb-group__header">
                <span class="cb-group__icon">${catIcon[c] || ''}</span>
                <span class="cb-group__label">${label}</span>
                <span class="cb-group__count">${items.length} itens</span>
            </div>
            <div class="cb-group__grid">
                ${items.map(cbItemCard).join('')}
            </div>
        </div>`;
    }).join('');
}

function renderCbSummary() {
    const selected = basketItems.filter(i => (customBasket[i.id] || 0) > 0);
    const raw   = cbRawTotal();
    const rate  = cbDiscountRate(raw);
    const disc  = raw * rate;
    const total = raw - disc;
    const count = cbItemCount();
    const isEmpty = selected.length === 0;

    const countEl = $('cbSummaryCount');
    if (countEl) countEl.textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;

    const emptyEl   = $('cbSummaryEmpty');
    const itemsEl   = $('cbSummaryItems');
    const pricingEl = $('cbSummaryPricing');
    const actionsEl = $('cbSummaryActions');

    if (emptyEl)   emptyEl.style.display   = isEmpty ? 'flex' : 'none';
    if (itemsEl)   itemsEl.style.display   = isEmpty ? 'none' : 'block';
    if (pricingEl) pricingEl.style.display = isEmpty ? 'none' : 'flex';
    if (actionsEl) actionsEl.style.display = isEmpty ? 'none' : 'flex';

    if (!isEmpty && itemsEl) {
        itemsEl.innerHTML = selected.map(item => `
            <div class="cb-sum-item">
                <span class="cb-sum-item__name">${item.name} <span class="cb-sum-item__qty">×${customBasket[item.id]}</span></span>
                <span class="cb-sum-item__price">${fmt(item.price * customBasket[item.id])}</span>
            </div>`).join('');

        if ($('cbSubtotal'))    $('cbSubtotal').textContent    = fmt(raw);
        const discRow = $('cbDiscountRow');
        if (discRow) {
            discRow.style.display = rate > 0 ? 'flex' : 'none';
            if (rate > 0) {
                $('cbDiscountLabel').textContent = `Desconto (${rate * 100}%)`;
                $('cbDiscountValue').textContent = `−${fmt(disc)}`;
            }
        }
        if ($('cbTotal')) $('cbTotal').textContent = fmt(total);
    }

    renderCbDiscountBar(raw);
}

function renderCbDiscountBar(raw) {
    const fill = $('cbDiscountFill');
    const text = $('cbDiscountText');
    if (!fill || !text) return;
    let pct, msg;
    if (raw >= 150) {
        pct = 100;
        msg = '🎉 Você ganhou 10% de desconto!';
    } else if (raw >= 80) {
        pct = 50 + ((raw - 80) / 70) * 50;
        msg = `5% aplicado! Adicione mais ${fmt(150 - raw)} para 10% off`;
    } else {
        pct = raw > 0 ? (raw / 80) * 50 : 0;
        msg = raw > 0
            ? `Faltam ${fmt(80 - raw)} para ganhar 5% de desconto`
            : 'Adicione itens e ganhe até 10% de desconto';
    }
    fill.style.width = `${Math.min(100, pct)}%`;
    text.textContent = msg;
}

function cbChangeItem(id, delta) {
    const current = customBasket[id] || 0;
    const next = current + delta;
    if (next <= 0) delete customBasket[id];
    else customBasket[id] = next;
    localStorage.setItem('cesmar_custom_basket', JSON.stringify(customBasket));
    renderCbItems(cbCurrentCat);
    renderCbSummary();
}

function sendCustomBasketToWhatsApp() {
    const selected = basketItems.filter(i => (customBasket[i.id] || 0) > 0);
    if (!selected.length) { showToast('Adicione itens à sua cesta primeiro.'); return; }
    const raw  = cbRawTotal();
    const rate = cbDiscountRate(raw);
    const disc = raw * rate;
    const total = raw - disc;
    const lines = [
        '🧺 *Olá, Cesmar! Quero montar minha cesta personalizada:*',
        '',
        '*ITENS SELECIONADOS:*',
        ...selected.map(i => `• ${i.name} (${i.qty_label}) ×${customBasket[i.id]} — ${fmt(i.price * customBasket[i.id])}`),
        '',
        `💰 *Subtotal: ${fmt(raw)}*`,
        rate > 0 ? `🏷️ *Desconto (${rate * 100}%): −${fmt(disc)}*` : null,
        `✅ *Total: ${fmt(total)}*`,
        '',
        'Por favor, me ajude a finalizar o pedido!'
    ].filter(l => l !== null).join('\n');
    window.open(`https://wa.me/5517996199450?text=${encodeURIComponent(lines)}`, '_blank');
}

function addCustomBasketToCart() {
    const selected = basketItems.filter(i => (customBasket[i.id] || 0) > 0);
    if (!selected.length) { showToast('Adicione itens à sua cesta primeiro.'); return; }
    const raw   = cbRawTotal();
    const rate  = cbDiscountRate(raw);
    const total = raw * (1 - rate);
    const count = cbItemCount();
    const CUSTOM_ID = 9999;
    const existing = cart.find(i => i.id === CUSTOM_ID);
    const entry = {
        id: CUSTOM_ID,
        name: `Cesta Personalizada (${count} itens)`,
        price: total,
        qty: 1,
        isCustom: true,
        customItems: selected.map(i => ({ name: i.name, qty_label: i.qty_label, qty: customBasket[i.id], price: i.price }))
    };
    if (existing) {
        const idx = cart.indexOf(existing);
        cart[idx] = entry;
    } else {
        cart.push(entry);
    }
    saveCart();
    renderCart();
    openCart();
    showToast('Cesta personalizada adicionada ao carrinho!');
}

/* ---- GENERATE PRODUCT IMAGE SVG ----------------------------- */
function productImageSVG(product) {
    const colors = {
        economica:    { icon: '#d4a017', circle1: '#faecc8', circle2: '#f0c840' },
        essencial:    { icon: '#b8890f', circle1: '#f5e09a', circle2: '#e8c840' },
        familia:      { icon: '#1a4d2e', circle1: '#c8e6d0', circle2: '#4a9d58' },
        premium:      { icon: '#7a5c28', circle1: '#e8dfc8', circle2: '#c4a05a' },
        empresarial:  { icon: '#2d6a42', circle1: '#b8d8c4', circle2: '#4a9d58' }
    };
    const c = colors[product.category];
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="120" height="120">
        <circle cx="100" cy="100" r="100" fill="transparent"/>
        <circle cx="60" cy="60" r="30" fill="${c.circle1}" opacity="0.4"/>
        <circle cx="150" cy="150" r="40" fill="${c.circle2}" opacity="0.25"/>
        <g transform="translate(100,105)">
            <path d="M-36 0 Q-36 -32 0 -32 Q36 -32 36 0" stroke="${c.icon}" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M-46 0 L-36 52 L36 52 L46 0 Z" fill="${c.icon}" opacity="0.9"/>
            <rect x="-50" y="-6" width="100" height="14" rx="7" fill="${c.icon}" opacity="0.7"/>
            <line x1="-38" y1="14" x2="38" y2="14" stroke="white" stroke-width="1.5" opacity="0.45"/>
            <line x1="-35" y1="28" x2="35" y2="28" stroke="white" stroke-width="1.5" opacity="0.45"/>
            <line x1="-30" y1="42" x2="30" y2="42" stroke="white" stroke-width="1.5" opacity="0.45"/>
            <line x1="-16" y1="0" x2="-17" y2="52" stroke="white" stroke-width="1.2" opacity="0.35"/>
            <line x1="0" y1="0" x2="0" y2="52" stroke="white" stroke-width="1.2" opacity="0.35"/>
            <line x1="16" y1="0" x2="17" y2="52" stroke="white" stroke-width="1.2" opacity="0.35"/>
        </g>
    </svg>`;
}

/* ---- RENDER CART ------------------------------------------- */
function renderCart() {
    const items = $('cartItems');
    const footer = $('cartFooter');
    const empty = $('cartEmpty');
    const count = cartCount();

    // Update header badge
    const badge = $('cartCount');
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
    if (count > 0) {
        badge.classList.add('bump');
        setTimeout(() => badge.classList.remove('bump'), 200);
    }

    if (cart.length === 0) {
        empty.style.display = 'flex';
        footer.style.display = 'none';
        // remove any items
        items.querySelectorAll('.cart-item').forEach(el => el.remove());
        return;
    }

    empty.style.display = 'none';
    footer.style.display = 'flex';

    // Render items
    const existing = new Set();
    items.querySelectorAll('.cart-item').forEach(el => existing.add(el.dataset.id));

    // Remove items no longer in cart
    existing.forEach(id => {
        if (!cart.find(i => i.id == id)) {
            items.querySelector(`[data-id="${id}"]`)?.remove();
        }
    });

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        const existing = items.querySelector(`[data-id="${item.id}"]`);
        const imgBlock = item.isCustom
            ? `<div class="cart-item__image" style="background:linear-gradient(145deg,#e8f4ec,#c8e6d0);display:flex;align-items:center;justify-content:center">
                   <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1a4d2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
               </div>`
            : `<div class="cart-item__image" style="background:${product?.colorBg || '#f5f5f5'}">
                   ${product ? productImageSVG(product).replace('width="120" height="120"', 'width="48" height="48"') : ''}
               </div>`;
        const html = `<div class="cart-item" data-id="${item.id}">
            ${imgBlock}
            <div class="cart-item__info">
                <div class="cart-item__name">${item.name}</div>
                <div class="cart-item__price">${fmt(item.price * item.qty)}</div>
                <div class="cart-item__controls">
                    <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="cart-item__remove" data-action="remove" data-id="${item.id}" aria-label="Remover">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
            </button>
        </div>`;

        if (existing) {
            existing.outerHTML = html;
        } else {
            items.insertAdjacentHTML('beforeend', html);
        }
    });

    // Summary
    const total = cartTotal();
    $('cartSubtotal').textContent = fmt(total);
    $('cartTotal').textContent = fmt(total);
    $('cartFreight').textContent = total >= 200 ? '✓ Grátis' : 'A calcular';
    $('cartFreight').style.color = total >= 200 ? 'var(--sage)' : 'var(--t3)';
}

/* ---- CART OPERATIONS --------------------------------------- */
function addToCart(id, qty = 1) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id, name: product.name, price: product.price, qty });
    }
    saveCart();
    renderCart();
    showToast(`${product.name} adicionada ao carrinho!`);
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart();
    renderCart();
}

/* ---- CART SIDEBAR ------------------------------------------ */
function openCart() {
    $('cartSidebar').classList.add('open');
    $('backdrop').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    $('cartSidebar').classList.remove('open');
    $('backdrop').classList.remove('active');
    document.body.style.overflow = '';
}

/* ---- PRODUCT MODAL ----------------------------------------- */
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    openProductId = id;
    modalQty = 1;

    const savings = product.originalPrice ? product.originalPrice - product.price : 0;
    const installment = (product.price / 3).toFixed(2).replace('.', ',');
    const modal = $('productModal');

    $('productModalContent').innerHTML = `
        <div class="pm-layout">
            <div class="pm-image" style="background:${product.colorBg}">
                ${productImageSVG(product).replace('width="120" height="120"', 'width="160" height="160"')}
            </div>
            <div class="pm-info">
                <span class="pm-badge ${product.badgeClass}">${product.badge}</span>
                <h2 class="pm-name" id="productModalTitle">${product.name}</h2>
                <div class="pm-rating">
                    <span class="rating-stars">${'★'.repeat(Math.floor(product.rating))}${product.rating % 1 ? '☆' : ''}</span>
                    <span class="rating-score">${product.rating}</span>
                    <span class="rating-count">(${product.reviews.toLocaleString('pt-BR')} avaliações)</span>
                </div>
                <p class="pm-desc">${product.description}</p>
                ${product.minQty ? `<div style="background:var(--navy-dim);color:var(--navy);padding:10px 14px;border-radius:8px;font-size:13px;font-weight:600;margin-bottom:16px;display:flex;align-items:center;gap:8px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg> Pedido mínimo: ${product.minQty} unidades</div>` : ''}
                <div class="pm-items-title">O que está incluso (${product.items.length} itens)</div>
                <div class="pm-items-grid">
                    ${product.items.map(it => `<div class="pm-item">${it.name}<span class="pm-item-qty"> · ${it.qty}</span></div>`).join('')}
                </div>
                <div class="pm-pricing">
                    ${product.originalPrice ? `<div class="pm-original">De ${fmt(product.originalPrice)}</div>` : ''}
                    <div class="pm-price-row">
                        <div class="pm-price"><span>R$</span>${product.price.toFixed(2).replace('.', ',')}</div>
                        ${savings > 0 ? `<span class="pm-savings">−${Math.round(savings / product.originalPrice * 100)}%</span>` : ''}
                    </div>
                    <div class="pm-installment">3× de R$ ${installment} sem juros</div>
                </div>
                <div class="pm-actions">
                    <div class="pm-qty-row">
                        <button class="pm-qty-btn" id="pmDec">−</button>
                        <span class="pm-qty-val" id="pmQtyVal">1</span>
                        <button class="pm-qty-btn" id="pmInc">+</button>
                        <span style="font-size:13px;color:var(--t4);margin-left:4px">unidade${modalQty > 1 ? 's' : ''}</span>
                    </div>
                    <button class="btn btn--primary btn--full" id="pmAddCart">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                        Adicionar ao carrinho
                    </button>
                    <a href="https://wa.me/5517996199450?text=${encodeURIComponent(`Olá! Tenho interesse na ${product.name} por ${fmt(product.price)}. Poderia me ajudar?`)}" class="btn btn--wa btn--full" target="_blank" rel="noopener">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Pedir pelo WhatsApp
                    </a>
                </div>
            </div>
        </div>`;

    // Qty controls inside modal
    on($('pmDec'), 'click', () => { if (modalQty > 1) { modalQty--; $('pmQtyVal').textContent = modalQty; } });
    on($('pmInc'), 'click', () => { modalQty++; $('pmQtyVal').textContent = modalQty; });
    on($('pmAddCart'), 'click', () => {
        addToCart(openProductId, modalQty);
        closeProductModal();
        openCart();
    });

    modal.classList.add('open');
    $('backdrop').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    $('productModal').classList.remove('open');
    closeBackdropIfNothingElseOpen();
}

function openCustomBasketModal() {
    $('customBasketModal').classList.add('open');
    $('backdrop').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCustomBasketModal() {
    $('customBasketModal').classList.remove('open');
    closeBackdropIfNothingElseOpen();
}

/* ---- PHONE MASK -------------------------------------------- */
function formatPhone(v) {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2)  return d.length ? `(${d}` : '';
    if (d.length <= 6)  return `(${d.slice(0,2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
    return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
}

/* ---- CEP CALCULATOR ---------------------------------------- */
function formatCep(v) {
    return v.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
}

function checkCep(cep) {
    const d = cep.replace(/\D/g, '');
    if (d.length !== 8) return null;
    const n2 = parseInt(d.slice(0, 2));
    if (n2 >= 1 && n2 <= 9) {
        const free = cartTotal() >= 200;
        return { ok: true, zone: 'São Paulo e Grande SP', time: 'Até 24h úteis', freight: free ? 'Grátis' : 'R$ 15,00', free };
    }
    if (n2 >= 10 && n2 <= 19) {
        return { ok: true, zone: 'Interior de São Paulo', time: 'Até 48h úteis', freight: 'R$ 25,00', free: false };
    }
    return { ok: false };
}

function renderCepResult(result) {
    const el = $('cepResult');
    if (!result) {
        el.innerHTML = `<span class="cep-result cep-result--error"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg> CEP inválido. Digite 8 dígitos.</span>`;
        return;
    }
    if (!result.ok) {
        el.innerHTML = `<span class="cep-result cep-result--warn"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> Fora da área de entrega · <a href="https://wa.me/5517996199450" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Consulte pelo WhatsApp</a></span>`;
        return;
    }
    el.innerHTML = `<div class="cep-result cep-result--ok"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg><div><strong>${result.zone}</strong><div>${result.time} · Frete: <strong>${result.freight}</strong>${result.free ? ' 🎉' : ''}</div></div></div>`;
}

function runCepCheck() {
    const val = $('cepInput').value;
    if (!val.replace(/\D/g, '').length) return;
    const result = checkCep(val);
    renderCepResult(result);
    if (result?.ok && cartTotal() < 200) {
        $('cartFreight').textContent = result.freight;
        $('cartFreight').style.color = 'var(--t2)';
    }
}

/* ---- CHECKOUT STEPS ---------------------------------------- */
let checkoutStep = 1;

function goToStep(step) {
    checkoutStep = step;
    document.querySelectorAll('.cstep').forEach(s => {
        const n = parseInt(s.dataset.step);
        s.classList.toggle('cstep--active', n === step);
        s.classList.toggle('cstep--done', n < step);
    });
    document.querySelectorAll('.checkout-panel').forEach(p => {
        p.style.display = parseInt(p.dataset.panel) === step ? 'block' : 'none';
    });
    const inner = $('checkoutModal').querySelector('.modal__inner');
    if (inner) inner.scrollTop = 0;
}

function validateStep2() {
    const fields = [$('customerName'), $('customerPhone'), $('customerAddress')];
    let valid = true;
    fields.forEach(input => {
        if (!input.value.trim()) { input.classList.add('invalid'); valid = false; }
        else input.classList.remove('invalid');
    });
    if (!valid) showToast('Preencha todos os campos obrigatórios.');
    return valid;
}

/* ---- CHECKOUT MODAL ---------------------------------------- */
function openCheckout() {
    closeCart();
    if (cart.length === 0) { showToast('Adicione itens ao carrinho primeiro.'); return; }

    const summary = $('checkoutOrderSummary');
    const total = cartTotal();
    summary.innerHTML = `
        <div class="cos-title">Resumo do pedido</div>
        ${cart.map(item => `<div class="cos-item"><span>${item.name} ×${item.qty}</span><span>${fmt(item.price * item.qty)}</span></div>`).join('')}
        <div class="cos-total"><strong>Total</strong><strong>${fmt(total)}</strong></div>`;

    goToStep(1);
    $('checkoutModal').classList.add('open');
    $('backdrop').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    $('checkoutModal').classList.remove('open');
    closeBackdropIfNothingElseOpen();
}

function closeBackdropIfNothingElseOpen() {
    const anyOpen = $('cartSidebar').classList.contains('open') ||
                    $('productModal').classList.contains('open') ||
                    $('customBasketModal').classList.contains('open') ||
                    $('checkoutModal').classList.contains('open');
    if (!anyOpen) {
        $('backdrop').classList.remove('active');
        document.body.style.overflow = '';
    }
}

function validateCheckoutForm() {
    const nameInput = $('customerName');
    const phoneInput = $('customerPhone');
    const addressInput = $('customerAddress');
    const requiredFields = [nameInput, phoneInput, addressInput];
    let valid = true;

    requiredFields.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('invalid');
            valid = false;
        } else {
            input.classList.remove('invalid');
        }
    });

    if (!valid) {
        showToast('Preencha todos os campos obrigatórios.');
        return null;
    }

    return {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        address: addressInput.value.trim(),
        notes: $('customerNotes').value.trim(),
        payment: document.querySelector('input[name="payment"]:checked')?.value || 'PIX'
    };
}

function resetCheckoutState() {
    cart = [];
    saveCart();
    renderCart();
    $('checkoutForm').reset();
    const defaultPayment = document.querySelector('input[name="payment"][value="PIX"]');
    if (defaultPayment) defaultPayment.checked = true;
    document.querySelectorAll('.checkout-form .invalid').forEach(input => input.classList.remove('invalid'));
}

function showOrderConfirmation(order) {
    $('confirmOrderNumber').textContent = order.orderNumber;
    $('confirmTotal').textContent = `Total: ${fmt(order.total)}`;
    const msg = encodeURIComponent(`Olá! Acabei de fazer o pedido *${order.orderNumber}* no valor de *${fmt(order.total)}*. Gostaria de acompanhar o status da entrega.`);
    $('confirmWhatsApp').href = `https://wa.me/5517996199450?text=${msg}`;
    goToStep(4);
}

function sendCheckoutToWhatsApp(data) {
    const msg = buildWhatsAppMessage(data);
    window.open(`https://wa.me/5517996199450?text=${msg}`, '_blank');
    resetCheckoutState();
    closeCheckout();
    showToast('Pedido enviado pelo WhatsApp!');
}

function serializeCartItems() {
    return cart.map(item => ({
        id: item.id,
        name: item.name,
        qty: item.qty,
        price: item.price
    }));
}

async function createOrderOnSite(data) {
    const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            customer: {
                name: data.name,
                phone: data.phone,
                address: data.address
            },
            payment: data.payment,
            notes: data.notes,
            items: serializeCartItems()
        })
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(result.message || 'Não foi possível finalizar o pedido no site.');
    }

    return result.order;
}

/* ---- WHATSAPP CHECKOUT MESSAGE ----------------------------- */
function buildWhatsAppMessage(data) {
    const cartLines = cart.flatMap(i => {
        if (i.isCustom && i.customItems) {
            return [`• 🧺 ${i.name}:`, ...i.customItems.map(ci => `  - ${ci.name} (${ci.qty_label}) ×${ci.qty}`)];
        }
        return [`• ${i.name} ×${i.qty} — ${fmt(i.price * i.qty)}`];
    });
    const lines = [
        '🧺 *Olá, Cesmar! Gostaria de fazer um pedido:*',
        '',
        '*ITENS DO PEDIDO:*',
        ...cartLines,
        '',
        `💰 *Total: ${fmt(cartTotal())}*`,
        '',
        '👤 *Dados de entrega:*',
        `• Nome: ${data.name}`,
        `• Telefone: ${data.phone}`,
        `• Endereço: ${data.address}`,
        data.notes ? `• Obs: ${data.notes}` : null,
        '',
        `💳 *Pagamento:* ${data.payment}`
    ].filter(l => l !== null).join('\n');

    return encodeURIComponent(lines);
}

/* ---- HEADER SCROLL ---------------------------------------- */
function handleScroll() {
    $('mainHeader').classList.toggle('scrolled', window.scrollY > 20);
    // Update active nav link
    const sections = ['home', 'monte-sua-cesta', 'diferenciais', 'empresas', 'entrega', 'depoimentos', 'contato'];
    let current = '';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 180) current = id;
    });
    document.querySelectorAll('.nav__link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

/* ---- INTERSECTION OBSERVER --------------------------------- */
function observeAnimations() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));
}

/* ---- EVENT DELEGATION ------------------------------------- */
document.addEventListener('click', e => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id     = Number(target.dataset.id);
    const bid    = target.dataset.bid;

    if (action === 'add')    { addToCart(id); openCart(); }
    if (action === 'detail') { openProductModal(id); }
    if (action === 'dec')    { changeQty(id, -1); }
    if (action === 'inc')    { changeQty(id, 1); }
    if (action === 'remove') { removeFromCart(id); }

    if (action === 'cb-add') { cbChangeItem(bid,  1); }
    if (action === 'cb-dec') { cbChangeItem(bid, -1); }
    if (action === 'cb-inc') { cbChangeItem(bid,  1); }
});

/* ---- CHECKOUT FORM SUBMIT --------------------------------- */
on($('checkoutForm'), 'submit', async e => {
    e.preventDefault();
    const data = validateCheckoutForm();
    if (!data) return;

    const submitBtn = e.submitter;
    const originalLabel = submitBtn?.innerHTML;

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Processando pedido...';
    }

    try {
        const order = await createOrderOnSite(data);
        resetCheckoutState();
        showOrderConfirmation(order);
    } catch (error) {
        showToast(error.message || 'Erro ao finalizar pedido.');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
        }
    }
});
/* ---- WIRE UP STATIC BUTTONS ------------------------------- */
on($('annClose'), 'click', () => {
    $('annBar').classList.add('hidden');
    document.querySelector('.header').style.top = '0';
});

on($('cartBtn'), 'click', openCart);
on($('cartClose'), 'click', closeCart);
on($('checkoutBtn'), 'click', openCheckout);

// Phone mask
const phoneInput = $('customerPhone');
on(phoneInput, 'input', e => { e.target.value = formatPhone(e.target.value); });

// CEP calculator
const cepInput = $('cepInput');
on(cepInput, 'input', e => { e.target.value = formatCep(e.target.value); });
on(cepInput, 'keydown', e => { if (e.key === 'Enter') { e.preventDefault(); runCepCheck(); } });
on($('cepBtn'), 'click', runCepCheck);

// Checkout steps
on($('stepNext1'), 'click', () => goToStep(2));
on($('stepBack2'), 'click', () => goToStep(1));
on($('stepNext2'), 'click', () => { if (validateStep2()) goToStep(3); });
on($('stepBack3'), 'click', () => goToStep(2));

on($('whatsappCheckout'), 'click', () => {
    if (cart.length === 0) { showToast('Adicione itens ao carrinho primeiro.'); return; }
    const lines = [
        'Ola, Cesmar! Gostaria de fazer um pedido:',
        '',
        ...cart.map(i => `- ${i.name} x${i.qty} - ${fmt(i.price * i.qty)}`),
        '',
        `Total: ${fmt(cartTotal())}`,
        '',
        'Por favor, me ajude a finalizar!'
    ].join('\n');
    window.open(`https://wa.me/5517996199450?text=${encodeURIComponent(lines)}`, '_blank');
});

on($('checkoutWhatsAppBtn'), 'click', () => {
    const data = validateCheckoutForm();
    if (!data) return;
    sendCheckoutToWhatsApp(data);
});

on($('productModalClose'), 'click', closeProductModal);
on($('customBasketModalClose'), 'click', closeCustomBasketModal);
on($('checkoutModalClose'), 'click', closeCheckout);
on($('confirmClose'), 'click', closeCheckout);
on($('openCustomBasket'), 'click', openCustomBasketModal);

on($('backdrop'), 'click', () => {
    closeCart();
    closeProductModal();
    closeCustomBasketModal();
    closeCheckout();
});

document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeCart();
    closeProductModal();
    closeCustomBasketModal();
    closeCheckout();
});

// Mobile menu
const menuToggle = $('menuToggle');
const mainNav    = $('mainNav');
on(menuToggle, 'click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open);
    $('backdrop').classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

// Close mobile nav on link click
mainNav.querySelectorAll('.nav__link').forEach(link => {
    on(link, 'click', () => {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', false);
        $('backdrop').classList.remove('active');
        document.body.style.overflow = '';
    });
});


// Scroll
window.addEventListener('scroll', handleScroll, { passive: true });

// Nav smooth scroll — account for sticky header height
document.querySelectorAll('a[href^="#"]').forEach(link => {
    on(link, 'click', e => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (!el) return;
        if (id === 'monte-sua-cesta') {
            e.preventDefault();
            openCustomBasketModal();
            return;
        }
        e.preventDefault();
        const offset = document.querySelector('.header').offsetHeight + 8;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

/* ---- CUSTOM BASKET WIRING ---------------------------------- */
on($('cbWhatsApp'),  'click', sendCustomBasketToWhatsApp);
on($('cbAddCart'),   'click', addCustomBasketToCart);

document.querySelectorAll('.cb-cat').forEach(btn => {
    on(btn, 'click', () => renderCbItems(btn.dataset.cat));
});

const cbSearchInput = $('cbSearchInput');
const cbSearchClear = $('cbSearchClear');
on(cbSearchInput, 'input', e => {
    cbSearchQuery = e.target.value;
    cbSearchClear.style.display = cbSearchQuery ? 'flex' : 'none';
    renderCbItems(cbCurrentCat);
});
on(cbSearchClear, 'click', () => {
    cbSearchQuery = '';
    cbSearchInput.value = '';
    cbSearchClear.style.display = 'none';
    renderCbItems(cbCurrentCat);
    cbSearchInput.focus();
});

/* ---- INIT -------------------------------------------------- */
renderCart();
renderCbItems('all');
renderCbSummary();
observeAnimations();
handleScroll();
