'use strict';
(() => {
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = cents => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
const icons={restart:'M3 12a9 9 0 1 1 2.6 6.4M3 12V6m0 6h6',home:'m3 10 9-8 9 8v11h-6v-7H9v7H3V10Z',leaf:'M20 4C10 3 3 7 4 14c1 5 6 7 10 4 5-4 6-9 6-14ZM5 19 16 8',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',search:'m21 21-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',bag:'M5 7h14l1 14H4L5 7ZM8 8V6a4 4 0 0 1 8 0v2',user:'M20 21v-2a7 7 0 0 0-14 0v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',close:'m6 6 12 12M6 18 18 6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',check:'m5 12 4 4L20 5',info:'M12 11v6M12 7h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',shirt:'m8 3 4 2 4-2 6 5-4 4-2-2v11H8V10l-2 2-4-4 6-5Z',drop:'M12 2S4 11 4 15a8 8 0 0 0 16 0c0-4-8-13-8-13Z',store:'M3 10v11h18V10M2 9l2-6h16l2 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2ZM9 21v-7h6v7',gift:'M3 8h18v4H3z M5 12v9h14v-9 M12 8v13 M12 8C5 8 4 1 8 2c3 0 4 6 4 6Zm0 0s1-6 4-6c4-1 3 6-4 6Z',bike:'M9 3h3l4 12M8 6h7M8 6l-4 9h12 M8 15a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M24 15a4 4 0 1 1-8 0 4 4 0 0 1 8 0',box:'m3 6 9-4 9 4v12l-9 4-9-4V6Zm0 0 9 5 9-5 M12 11v11 M7 4l9 5',people:'M16 21v-2a6 6 0 0 0-12 0v2 M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17 3a4 4 0 0 1 0 8 M20 21v-2a6 6 0 0 0-3-5',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2a18 18 0 0 1 0 20 18 18 0 0 1 0-20',spark:'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z',chevron:'m9 5 7 7-7 7',back:'m15 5-7 7 7 7',settings:'M4 6h16M4 12h16M4 18h16 M8 3v6M16 9v6M10 15v6',list:'M9 6h12M9 12h12M9 18h12 M3 6h.01M3 12h.01M3 18h.01',map:'m3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3V5ZM9 2v17M15 5v17',clock:'M12 8v5l4 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',external:'M14 3h7v7M10 14 21 3 M21 14v7H3V3h7',mail:'M3 5h18v14H3V5Zm0 0 9 8 9-8',card:'M2 5h20v14H2V5ZM2 10h20M6 15h3',recycle:'m8 4 4-2 4 7M16 4v5h-5 M20 11l2 4-7 4M20 19l-5 1v-5 M10 21l-5-1-1-8M1 15l3-4 4 2',shield:'m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Zm-5 9 3 3 7-7'};
const icon=(n,cl='')=>`<svg class="icon ${cl}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]||icons.leaf}"/></svg>`;
const brand = (onDark = false) => {
    const image = onDark ? 'localizer-logo-on-dark.svg' : 'localizer-logo.svg';
    return `<a class="brand" href="#" data-action="home" aria-label="Localize(r) home"><img src="assets/${image}" alt="" width="580" height="106"></a>`;
};
const DEMO_MERCHANT_ID = 'sample-moss-thread';
const initial=()=>({version:1,onboarded:false,user:{name:'Alex',email:'alex@example.com',address:'East 9th Street, East Village',priorities:['Less waste','Local community']},role:'buyer',cart:[],orders:[],referrals:[],credit:0,joinedStores:[],favorites:[],storeOverrides:{},productOverrides:{},merchantData:{},ownedStores:[],primaryStoreId:null});
let state;try{state=JSON.parse(localStorage.getItem('localizer-demo-v1'));if(!state||state.version!==1)state=initial()}catch{state=initial()}
state.storeOverrides??={};state.productOverrides??={};state.merchantData??={};state.ownedStores??=[];
function initialUI(role) {
    return {
        view: role === 'merchant' ? 'merchant' : 'discover',
        authStep: 0,
        query: '',
        category: 'all',
        minScore: 0,
        maxDistance: null,
        filtersOpen: false,
        filterDraft: null,
        sort: 'curated',
        camera: {x: 3372, y: 13760, scale: 1.9},
        mapSize: {width: 660, height: 800},
        mapInitialized: false,
        homeSelected: false,
        modal: null,
        productQty: 1,
        variant: '',
        demo: false,
        mapMode: false,
        selected: null,
        shop: null,
        shopPhoto: 'industry',
        order: null,
        merchantId: role === 'merchant' ? state.primaryStoreId || DEMO_MERCHANT_ID : 'auh2o',
        joining: null,
        merchantTab: 'overview',
        salesFilter: 'upcoming'
    };
}
let ui = initialUI(state.role);
let lastFocus=null,toastTimer,loaderTimer;
let mapResizeObserver;
const DELIVERY=490;
const root=$('#app'),modalRoot=$('#modal-root');
const save=()=>{try{localStorage.setItem('localizer-demo-v1',JSON.stringify(state))}catch{toast('Your browser cannot save this session. The demo still works.')}};
const stores=()=>[...window.LOCALIZER_STORES,...state.joinedStores,...state.ownedStores].map(s=>{
  const overrides=state.storeOverrides[s.id];
  const imageAlt=overrides?.image&&overrides.image!==s.image?undefined:s.imageAlt;
  return {...s,...overrides,imageAlt};
});
const shop=id=>stores().find(s=>s.id===id);
const titleCat=s=>s.category==='fashion'?'Clothing & vintage':'Beauty & personal care';
const distance=s=>{const h=homeLocation();return Math.sqrt(((s.lat-h.lat)*111.2)**2+((s.lng-h.lng)*84.25)**2)};
const dist=s=>distance(s)<1?`${Math.max(30,Math.round(distance(s)*1000/10)*10)} m away`:`${distance(s).toFixed(1)} km away`;
const shopImageAlt=s=>esc(s.imageAlt||'Illustrative shop photo');
const productTypes = {
    fashion: [
        {
            name: 'Everyday vintage tee',
            price: 2800,
            image: 'assets/tshirt.jpg',
            description: 'A pre-owned crewneck with a softly worn finish and an easy, straight fit. Wear it on its own or layer it under an overshirt.',
            variantLabel: 'Size',
            variants: {
                S: '18 in across the chest and 25 in long, laid flat.',
                M: '20 in across the chest and 27 in long, laid flat.',
                L: '22 in across the chest and 29 in long, laid flat.'
            },
            details: [
                ['Material', 'Midweight cotton jersey with a ribbed neckline.'],
                ['Condition', 'Light fading from wear. Seams and neckline are intact.'],
                ['Care', 'Machine wash cold with similar colors. Hang to dry.']
            ]
        },
        {
            name: 'Found favorites tote',
            price: 1800,
            image: 'assets/tote.jpg',
            description: 'An open-top canvas tote for books, a few groceries or finds from the neighborhood. Long handles fit comfortably over the shoulder.',
            variantLabel: 'Size',
            variants: {'One size': '15 × 16 in with a 10 in handle drop.'},
            details: [
                ['Material', 'Heavy cotton canvas with woven cotton handles.'],
                ['Construction', 'Reinforced handle stitching and a flat base that folds down for storage.'],
                ['Care', 'Spot clean with cool water and mild soap. Air dry flat.']
            ]
        },
        {
            name: 'Pre-loved wardrobe piece',
            price: 4800,
            image: 'assets/product-denim-editorial.jpg',
            description: 'A pre-owned denim jacket in washed indigo with a straight, easy fit. The denim has softened with wear, with subtle fading at the seams.',
            variantLabel: 'Size',
            variants: {
                S: '19 in across the chest and 23 in long, laid flat.',
                M: '21 in across the chest and 24 in long, laid flat.',
                L: '23 in across the chest and 25 in long, laid flat.'
            },
            details: [
                ['Material', 'Cotton denim with metal buttons and two chest pockets.'],
                ['Condition', 'Light wear along the cuffs. Seams and buttons are intact.'],
                ['Care', 'Wash inside out in cold water and air dry.']
            ]
        }
    ],
    care: [
        {
            name: 'Botanical soap bar',
            price: 1200,
            image: 'assets/soap.jpg',
            description: 'A solid hand and body soap for the sink or shower. The bar fits in a small soap dish and comes wrapped in paper.',
            variantLabel: 'Scent',
            variants: {
                Original: '4 oz bar with a light lavender scent.',
                Unscented: '4 oz bar with no added fragrance.'
            },
            details: [
                ['Ingredients', 'Sample formula made with olive and coconut oils. The Original bar also contains lavender oil.'],
                ['Packaging', 'Paper wrap around one solid bar.'],
                ['Care', 'Keep on a draining soap dish between uses so the bar can dry.']
            ]
        },
        {
            name: 'Everyday botanical oil',
            price: 2400,
            image: 'assets/product-oil-dropper.jpg',
            description: 'A simple body oil with a light texture. The dropper dispenses a few drops at a time for hands, elbows or cuticles.',
            variantLabel: 'Volume',
            variants: {
                '30 ml': '1 fl oz in a compact glass dropper bottle.',
                '60 ml': '2 fl oz in a larger glass dropper bottle.'
            },
            details: [
                ['Ingredients', 'Sample blend of jojoba and sunflower seed oils, with no added fragrance.'],
                ['Packaging', 'Amber glass bottle with a screw-top dropper.'],
                ['Storage', 'Keep the bottle closed and store it away from direct sunlight.']
            ]
        },
        {
            name: 'Botanical care set',
            price: 3600,
            image: 'assets/product-cream-rose.jpg',
            description: 'Two small jars of botanical hand cream for a bedside table, a desk drawer or a gift. The rich texture spreads easily in a thin layer.',
            variantLabel: 'Set',
            variants: {'Standard set': 'Two 30 ml jars, one rose-scented and one unscented.'},
            details: [
                ['Ingredients', 'Sample formula with shea butter and sunflower seed oil. The rose cream also contains rose fragrance.'],
                ['Packaging', 'Two glass jars with screw-top lids in a paper carton.'],
                ['Care', 'Store the unopened set in a cool, dry place.']
            ]
        }
    ]
};
const productPhoto = (store, index) => store.productImages?.[index] || productTypes[store.category][index].image;
function products(store, all = false) {
    return productTypes[store.category].map((template, index) => {
        const id = `${store.id}-${index}`;
        return {
            ...template, id, storeId: store.id, image: productPhoto(store, index),
            inventory: 24, listed: true, ...state.productOverrides[id]
        };
    }).filter(item => all || item.listed);
}
const product=id=>{const s=stores().find(x=>id.startsWith(x.id+'-'));return s?products(s,true).find(p=>p.id===id):null};
const cartQty=()=>state.cart.reduce((n,x)=>n+x.qty,0);
const cartTotal=()=>state.cart.reduce((n,x)=>n+x.price*x.qty,0);
const creditFmt=()=>money(state.credit);
const initials=()=>state.user.name.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('show'),3000)}
function go(view,opts={}){if(view!=='merchant'&&view!=='join'){state.role='buyer';save();}ui.view=view;ui.modal=null;ui.demo=false;Object.assign(ui,opts);render();window.scrollTo(0,0)}
function openModal(type,opts={}){lastFocus=document.activeElement;ui.modal=type;Object.assign(ui,opts);renderModal();setTimeout(()=>modalRoot.querySelector('button,input,select,[tabindex="0"]')?.focus(),0)}
function closeModal(){ui.modal=null;renderModal();lastFocus?.focus?.()}
const scoreBadge=s=>`<button class="mini-score" data-action="score" data-id="${s.id}" aria-label="${esc(s.name)} illustrative Localize(r) score ${s.demoScore} out of 100">${icon('leaf')}${s.demoScore}<span class="tiny" style="font-size:8px">DEMO</span></button>`;
function header(){return `<header class="site-header">${brand()}<nav class="header-nav" aria-label="Main navigation"><button class="nav-link ${ui.view==='discover'?'active':''}" data-action="discover">Discover</button><button class="nav-link ${ui.view==='referrals'?'active':''}" data-action="referrals">Refer a shop</button><button class="nav-link ${ui.view==='promise'?'active':''}" data-action="promise">Our approach</button></nav><div class="header-tools"><span class="location-label">${icon('pin')}East Village, NYC</span><button class="restart-demo-button" type="button" data-action="reset-demo" aria-label="Restart demo" title="Restart demo">${icon('restart')}<span>Restart demo</span></button><button class="icon-btn cart-button" data-action="cart" aria-label="Open shopping bag, ${cartQty()} items">${icon('bag')}${cartQty()?`<span class="cart-count">${cartQty()}</span>`:''}</button><button class="avatar" data-action="profile" aria-label="Your profile">${esc(initials())}</button></div></header>`}
function render(){
mapResizeObserver?.disconnect();
if(!state.onboarded){root.innerHTML=signup();modalRoot.innerHTML='';bindDeliveryAddress();return}
if(ui.view==='loading'){root.innerHTML=loader();modalRoot.innerHTML='';return}
const views={discover:explorer,shop:shopPage,catalog:catalogPage,checkout:checkoutPage,tracking:trackingPage,referrals:referralPage,profile:profilePage,merchant:merchantPage,join:joinPage,promise:promisePage};
root.innerHTML=header()+(views[ui.view]||explorer)()+demoControls();
renderModal();bindMap();bindShopPhotos();
}
function signup(){return `<main class="auth-shell"><section class="auth-story"><img src="assets/city.jpg" alt="A tree-lined street in East Village, New York">${brand(true)}<div class="auth-story-copy"><span class="eyebrow" style="color:#d7e5bb">A little closer. A little better.</span><h1>Good things.<br>Closer to <span class="italic">home.</span></h1><p>The shops with a story. The people making a difference. Your neighborhood, brought together.</p></div><div class="auth-story-foot"><span>East Village, New York</span><span>Shop local. Think regenerative.</span></div></section><section class="auth-form-area"><span class="auth-top-right">LOCALIZE(R) · INTERACTIVE DEMO</span><div class="auth-form">${ui.authStep===0?`<div class="eyebrow">Welcome to your neighborhood</div><h1>A better way<br>to shop nearby.</h1><p>Meet local shops worth knowing. Find things worth keeping.</p><div class="role-switch" role="group" aria-label="Choose how to try the demo"><button class="role-option active" type="button" data-action="focus-buyer-signup">${icon('bag')}<strong>I shop locally</strong><small>Discover your neighborhood</small></button><button class="role-option" type="button" data-action="start-merchant-demo">${icon('store')}<strong>I run a shop</strong><small>Open a sample shop</small></button></div><form id="signup-form"><div class="form-field"><label for="signup-name">Your name</label><input id="signup-name" name="name" autocomplete="given-name" placeholder="Alex" required maxlength="60"></div><div class="form-field"><label for="signup-email">Email address</label><input id="signup-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required maxlength="140"></div><button class="btn wide" type="submit">Create demo account</button></form><button class="explore-first" data-action="skip-signup">Explore the demo first</button><div class="form-foot">A simulated sign-up. No email is sent.<br>Your demo stays in this browser.</div>`:`<div class="eyebrow">Make yourself at home</div><h1>Let's keep<br>it <span class="italic">local.</span></h1><p>Hi ${esc(state.user.name.split(' ')[0])}. Start with a neighborhood full of good discoveries.</p><div class="location-card"><div class="flex">${icon('pin')}<strong>East Village, Manhattan</strong></div><p>Our first neighborhood. Your demo playground.</p></div><form id="location-form"><div class="form-field"><label for="address">Demo delivery address</label><div class="delivery-address-combobox"><input id="address" name="address" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="delivery-address-list" autocomplete="off" placeholder="${esc(window.LOCALIZER_DELIVERY_ADDRESS.sample)}" aria-describedby="delivery-address-hint delivery-address-feedback" required maxlength="160"><ul id="delivery-address-list" class="delivery-address-list" role="listbox" aria-label="East Village address suggestions" hidden></ul></div><div class="delivery-address-options"><p id="delivery-address-hint">Start typing to find an East Village address.</p><button class="text-btn" type="button" data-action="sample-delivery-address">Use demo address</button></div><p id="delivery-address-feedback" class="delivery-address-feedback" role="status"></p></div><label class="small">What matters to you?</label><div class="preference-grid">${['Less waste','Local community','Thoughtful sourcing','Everyday convenience'].map(s=>`<button type="button" class="chip ${state.user.priorities.includes(s)?'active':''}" data-action="preference" data-id="${esc(s)}" aria-pressed="${state.user.priorities.includes(s)}">${s}</button>`).join('')}</div><button class="btn wide" type="submit">Find my neighborhood</button></form><div class="form-foot">We check the building address in this browser.<br>Your address stays on this device.</div>`}</div></section></main>`}
function updateDeliveryAddress(field, showError = false) {
    const result = window.LOCALIZER_DELIVERY_ADDRESS.check(field.value);
    const feedback = $('#delivery-address-feedback');
    const invalid = showError && Boolean(result.error);
    if (invalid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    feedback.dataset.state = invalid ? 'error' : result.address ? 'found' : '';
    feedback.textContent = invalid ? result.error : result.address ? 'Address found · ' + result.address : '';
    return result;
}
function closeDeliveryAddressList(field) {
    $('#delivery-address-list').hidden = true;
    field.setAttribute('aria-expanded', 'false');
    field.removeAttribute('aria-activedescendant');
}

function showDeliveryAddressList(field) {
    const suggestions = window.LOCALIZER_DELIVERY_ADDRESS.suggest(field.value);
    const list = $('#delivery-address-list');
    list.innerHTML = suggestions.map((address, index) =>
        `<li id="delivery-address-option-${index}" role="option" aria-selected="false">${esc(address)}</li>`
    ).join('');
    list.scrollTop = 0;
    if (!suggestions.length) {
        closeDeliveryAddressList(field);
        return;
    }
    list.hidden = false;
    field.setAttribute('aria-expanded', 'true');
    field.removeAttribute('aria-activedescendant');
}

function chooseDeliveryAddress(field, address) {
    field.value = address;
    field.focus();
    closeDeliveryAddressList(field);
    updateDeliveryAddress(field, true);
}

function bindDeliveryAddress() {
    const field = $('#address');
    if (!field) return;
    const list = $('#delivery-address-list');
    field.addEventListener('focus', () => showDeliveryAddressList(field));
    field.addEventListener('click', () => {
        if (list.hidden) showDeliveryAddressList(field);
    });
    field.addEventListener('input', () => {
        updateDeliveryAddress(field);
        showDeliveryAddressList(field);
    });
    list.addEventListener('mousedown', event => event.preventDefault());
    list.addEventListener('click', event => {
        const option = event.target.closest('[role="option"]');
        if (option) chooseDeliveryAddress(field, option.textContent);
    });
    field.addEventListener('keydown', event => {
        if (event.isComposing) return;
        if (event.key === 'Escape' || event.key === 'Tab') {
            if (event.key === 'Escape' && !list.hidden) event.preventDefault();
            closeDeliveryAddressList(field);
            return;
        }

        const active = list.hidden ? null : list.querySelector('[aria-selected="true"]');
        if (event.key === 'Enter' && !list.hidden && active) {
            event.preventDefault();
            chooseDeliveryAddress(field, active.textContent);
            return;
        }

        const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
        if (!direction) return;
        if (list.hidden) showDeliveryAddressList(field);
        if (list.hidden) return;

        event.preventDefault();
        const options = [...list.children];
        const start = active ? options.indexOf(active) : direction > 0 ? -1 : options.length;
        const next = options[Math.max(0, Math.min(options.length - 1, start + direction))];
        active?.setAttribute('aria-selected', 'false');
        next.setAttribute('aria-selected', 'true');
        field.setAttribute('aria-activedescendant', next.id);
        next.scrollIntoView({block: 'nearest'});
    });
}

function loader(){return `<main class="loader-shell">${brand()}<div class="loader-flower" aria-hidden="true">${Array.from({length:8},(_,i)=>`<i class="loader-leaf" style="transform:rotate(${i*45}deg);animation-delay:${i*.15}s"></i>`).join('')}</div><div class="eyebrow" style="margin-bottom:15px">A neighborhood of possibilities</div><h1>Finding good things<br><span class="italic">around you.</span></h1><p>Connecting you with shops that make the neighborhood.</p><div class="loader-line" role="progressbar" aria-label="Loading neighborhood"><i></i></div><span class="tiny">EAST VILLAGE · NEW YORK</span><span class="loader-bottom">A little less distance. A little more connection.</span></main>`}
function startLoading(destination='discover'){state.onboarded=true;save();ui.view='loading';render();clearTimeout(loaderTimer);loaderTimer=setTimeout(()=>go(destination),1800)}
function filteredStores(filters={category:ui.category,minScore:ui.minScore,maxDistance:ui.maxDistance}){let list=stores().filter(s=>s.reviewStatus!=='pending'&&(filters.category==='all'||s.category===filters.category)&&s.demoScore>=filters.minScore&&(filters.maxDistance===null||distance(s)<=filters.maxDistance)&&insideMap(s));if(ui.query.trim()){const q=ui.query.toLowerCase();list=list.filter(s=>[s.name,s.tag,s.description,...products(s).map(p=>p.name)].join(' ').toLowerCase().includes(q))}if(ui.sort==='nearest')list.sort((a,b)=>distance(a)-distance(b));return list}
function shopCard(s){return `<article class="shop-card" data-shop-id="${esc(s.id)}"><div class="shop-photo" data-action="shop" data-id="${s.id}" role="button" tabindex="0" aria-label="Discover ${esc(s.name)}"><img src="${s.image}" alt="${shopImageAlt(s)}" loading="lazy"><span class="badge">${esc(s.tag)}</span><button class="favorite ${state.favorites.includes(s.id)?'is-favorite':''}" data-action="favorite" data-id="${s.id}" aria-label="${state.favorites.includes(s.id)?'Unsave':'Save'} ${esc(s.name)}">${icon('heart')}</button><span class="photo-note">Illustrative photo</span></div><div class="shop-heading"><button data-action="shop" data-id="${s.id}"><h3>${esc(s.name)}</h3></button>${scoreBadge(s)}</div><div class="shop-meta">${esc(s.address.split(',')[0])} · ${dist(s)}</div><div class="shop-reason">${icon(s.category==='fashion'?'recycle':'leaf')}<span>${esc(s.reasons[0].label)}</span></div></article>`}
function explorer(){const list=filteredStores();return `<main class="explore-layout ${ui.mapMode?'map-mode':''}"><section class="explore-content"><div class="hello-line">${icon('pin')} EAST VILLAGE, NEW YORK <span style="margin:0 5px">/</span> YOUR NEIGHBORHOOD</div><h1 class="explore-title">Good things.<br>Closer to <span class="italic">home.</span></h1><p class="explore-intro">Discover local shops with a little more purpose.<br>Thoughtful finds, delivered together.</p><div class="neighborhood-note"><span class="leaf-circle">${icon('leaf')}</span><span>Less distance. More connection.</span></div><div class="search-box">${icon('search')}<input id="shop-search" value="${esc(ui.query)}" type="search" placeholder="Find a shop, a product, a good reason…" aria-label="Search shops or products">${ui.query?'<button data-action="clear-search" aria-label="Clear search">'+icon('close')+'</button>':''}</div><div class="filter-row" aria-label="Shop categories"><button class="chip ${ui.category==='all'?'active':''}" data-action="filter" data-id="all" aria-pressed="${ui.category==='all'}">All discoveries</button><button class="chip ${ui.category==='fashion'?'active':''}" data-action="filter" data-id="fashion" aria-pressed="${ui.category==='fashion'}">${icon('shirt')}Clothing & vintage</button><button class="chip ${ui.category==='care'?'active':''}" data-action="filter" data-id="care" aria-pressed="${ui.category==='care'}">${icon('drop')}Personal care</button></div>${appliedFilters()}<div class="results-head"><h2 id="map-results-title">${list.length} ${list.length===1?'shop':'shops'} in this map area</h2><select id="sort-shops" aria-label="Sort shops"><option value="curated" ${ui.sort==='curated'?'selected':''}>Curated for you</option><option value="nearest" ${ui.sort==='nearest'?'selected':''}>Closest to you</option></select></div><div id="shop-results">${list.length?`<div class="shop-grid">${list.map(shopCard).join('')}</div>`:emptyMapResults()}</div><div class="curation-note">${icon('info')}<div><strong>Real places. Sample discoveries.</strong><br>Six shops researched on Google Maps and official websites, plus clearly marked fictional shops. Photos, products, prices and Localize(r) scores are illustrative. ${'<button class="text-btn" data-action="promise" style="font-size:11px;padding:4px 0">Our approach</button>'}</div></div></section><section class="map-wrap" aria-label="Interactive map of East Village">${mapView()}</section></main><button class="mobile-view-toggle" data-action="toggle-map">${icon(ui.mapMode?'list':'map')}${ui.mapMode?'Show shops':'Explore map'}</button>`}
const mapPos=s=>({x:(s.lng+74.04)*60000,y:(40.90-s.lat)*80000});
const homeLocation=()=>state.user.location||{lat:40.7265,lng:-73.9870};
function mapBounds(){const c=ui.camera,{width:w,height:h}=ui.mapSize;return{left:c.x-w*c.scale/2,right:c.x+w*c.scale/2,top:c.y-h*c.scale/2,bottom:c.y+h*c.scale/2}}
function insideMap(s){const p=mapPos(s),b=mapBounds();return p.x>=b.left&&p.x<=b.right&&p.y>=b.top&&p.y<=b.bottom}
function mapScreen(s){const p=mapPos(s),c=ui.camera;return{x:(p.x-c.x)/c.scale+ui.mapSize.width/2,y:(p.y-c.y)/c.scale+ui.mapSize.height/2}}
function fitMap(points,padding=85){if(!points.length)return;const ps=points.map(mapPos),xs=ps.map(p=>p.x),ys=ps.map(p=>p.y);const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);ui.camera={x:(minX+maxX)/2,y:(minY+maxY)/2,scale:Math.max(.22,(maxX-minX)/Math.max(150,ui.mapSize.width-padding*2),(maxY-minY)/Math.max(200,ui.mapSize.height-padding*2))};ui.mapInitialized=true;ui.selected=null;ui.homeSelected=false;paintMap(true)}
function fitNeighborhood(){fitMap([{lat:40.7218,lng:-73.9901},{lat:40.7323,lng:-73.9768}],55)}
function zoomMap(factor,anchor){const c=ui.camera,a=anchor||{x:ui.mapSize.width/2,y:ui.mapSize.height/2};const wx=c.x+(a.x-ui.mapSize.width/2)*c.scale,wy=c.y+(a.y-ui.mapSize.height/2)*c.scale;const scale=Math.max(.18,Math.min(27,c.scale*factor));ui.camera={x:Math.max(0,Math.min(8400,wx-(a.x-ui.mapSize.width/2)*scale)),y:Math.max(0,Math.min(16800,wy-(a.y-ui.mapSize.height/2)*scale)),scale};paintMap(true)}
function markerGroups(list){const points=list.map(s=>({s,...mapScreen(s)})),groups=[];for(const p of points){let group=groups.find(g=>Math.abs(g[0].x-p.x)<103&&Math.abs(g[0].y-p.y)<48);if(group)group.push(p);else groups.push([p]);}return groups;}
function markerHTML(list){const groups=markerGroups(list);let html=groups.map(group=>{const x=group.reduce((n,p)=>n+p.x,0)/group.length;let y=group.reduce((n,p)=>n+p.y,0)/group.length;const hp=mapScreen(homeLocation());if(group.length>1&&Math.abs(x-hp.x)<80&&Math.abs(y-hp.y)<60)y=hp.y-63;if(group.length>1)return `<button class="map-shop-pill map-cluster" style="left:${x}px;top:${y}px" data-action="map-cluster" data-id="${group.map(p=>p.s.id).join(',')}" aria-label="Zoom into ${group.length} nearby shops">${icon('store')}<strong>${group.length}</strong><span>shops</span></button>`;const s=group[0].s;return `<button class="map-shop-pill ${s.category}" style="left:${x}px;top:${y}px" data-action="map-pin" data-id="${s.id}" aria-label="Preview ${esc(s.name)}, ${s.demoScore} out of 100, ${s.category==='fashion'?'clothing and vintage':'personal care'}"><span class="marker-icon">${icon(s.category==='fashion'?'shirt':'drop')}</span><strong>${s.demoScore}</strong><span class="marker-category">${s.category==='fashion'?'Vintage':'Care'}</span></button>`}).join('');const home=mapScreen(homeLocation());if(home.x>-30&&home.x<ui.mapSize.width+30&&home.y>-30&&home.y<ui.mapSize.height+30)html+=`<button class="map-home-marker" style="left:${home.x}px;top:${home.y}px" data-action="map-home" aria-label="Your home at ${esc(state.user.address)}">${icon('home')}<span>Your home</span></button>`;return html;}
function mapPreviewHTML(){if(ui.homeSelected)return `<article class="map-rich-preview home-preview"><button class="icon-btn preview-close" data-action="unselect-map" aria-label="Close home preview">${icon('close')}</button><div class="home-preview-icon">${icon('home')}</div><div class="rich-preview-copy"><span class="eyebrow">Your home</span><h3>${esc(state.user.address)}</h3><p>${state.user.location?'The pin shows your confirmed building address.':'The pin uses the default East Village demo location.'}</p><button class="text-btn" data-action="profile">Manage my profile</button></div></article>`;const s=shop(ui.selected);if(!s||!insideMap(s))return '';return `<article class="map-rich-preview" aria-label="Preview of ${esc(s.name)}"><button class="icon-btn preview-close" data-action="unselect-map" aria-label="Close shop preview">${icon('close')}</button><div class="rich-preview-photo"><img src="${s.image}" alt="${shopImageAlt(s)}"><span class="badge">${icon(s.category==='fashion'?'shirt':'drop')}${s.category==='fashion'?'Clothing & vintage':'Personal care'}</span><span class="photo-note">Illustrative photo</span></div><div class="rich-preview-copy"><div class="flex between"><h3>${esc(s.name)}</h3><span class="preview-score">${icon('leaf')}<strong>${s.demoScore}</strong><small>/100</small></span></div><p class="preview-description">${esc(s.description)}</p><p class="preview-reason">${icon('check')}${esc(s.reasons[0].label)}</p><div class="flex between preview-bottom"><span class="tiny">${dist(s)} · ${s.demoOrigin==='seed'||!s.website?'Sample shop':'Researched local shop'}<br>Illustrative Localize(r) score</span><button class="btn compact" data-action="shop" data-id="${s.id}">Explore this shop</button></div></div></article>`;}
function mapView(){return `<div class="map-top"><div class="map-location">${icon('pin')}<div><strong>East Village</strong><span class="map-location-sub">The first Localize(r) neighborhood</span></div></div><button class="map-overview" data-action="overview-map">${icon('map')}Manhattan</button></div><div class="map-canvas" tabindex="0" role="region" aria-label="Interactive Manhattan map. Drag to move, scroll to zoom, or use arrow keys."><img class="map-background" src="assets/manhattan.svg" alt="Manhattan in gray, with East Village highlighted" draggable="false"><div class="map-marker-layer"></div></div><div class="map-view-notice">${icon('check')}<span>Results follow this map view</span></div><div class="map-controls"><button class="icon-btn" data-action="zoom-in" aria-label="Zoom in">${icon('plus')}</button><button class="icon-btn" data-action="zoom-out" aria-label="Zoom out">${icon('minus')}</button><button class="icon-btn" data-action="recenter" aria-label="Center map on your home">${icon('home')}</button><button class="icon-btn" data-action="neighborhood-map" aria-label="Return to East Village">${icon('pin')}</button></div><div id="map-preview-host" data-selection=""></div><div class="map-bottom-hint">Drag to explore · scroll or pinch to zoom</div><div class="map-attribution"><a href="https://data.cityofnewyork.us/resource/gthc-hcne.geojson" target="_blank" rel="noopener">NYC DCP boundaries</a> · Streets illustrative · Scores simulated</div>`;}
function paintMapSelection() {
    const host = $('#map-preview-host');
    if (!host) return;
    const selection = ui.homeSelected ? 'home' : ui.selected || '';
    for (const marker of document.querySelectorAll('.map-canvas [data-action="map-pin"], .map-canvas [data-action="map-home"]')) {
        const selected = marker.dataset.action === 'map-home' ? ui.homeSelected : marker.dataset.id === ui.selected;
        marker.classList.toggle('selected', selected);
        marker.setAttribute('aria-pressed', String(selected));
    }
    if (host.dataset.selection !== selection) {
        host.innerHTML = mapPreviewHTML();
        host.dataset.selection = selection;
    }
    host.closest('.map-wrap').classList.toggle('has-map-preview', Boolean(selection));
}

function setMapSelection(shopId = null, home = false) {
    if (ui.selected === shopId && ui.homeSelected === home) return;
    ui.selected = shopId;
    ui.homeSelected = home;
    paintMapSelection();
}

function closeMapPreview(restoreFocus = false) {
    if (!ui.selected && !ui.homeSelected) return;
    const host = $('#map-preview-host');
    const returnTarget = restoreFocus && host?.contains(document.activeElement)
        ? $('.map-canvas [aria-pressed="true"]') || $('.map-canvas')
        : null;
    setMapSelection();
    returnTarget?.focus({preventScroll: true});
}

const paintedMapMarkers = new WeakMap();

function syncShopResults(list) {
    const results = $('#shop-results');
    const grid = $('.shop-grid', results);
    if (!list.length) {
        if (grid) results.innerHTML = emptyMapResults();
        return;
    }
    if (!grid) {
        results.innerHTML = `<div class="shop-grid">${list.map(shopCard).join('')}</div>`;
        return;
    }

    const existingCards = new Map(Array.from(grid.children, card => [card.dataset.shopId, card]));
    const visibleIds = new Set(list.map(store => store.id));
    for (const [id, card] of existingCards) {
        if (!visibleIds.has(id)) card.remove();
    }

    let nextCard = grid.firstElementChild;
    for (const store of list) {
        const card = existingCards.get(store.id);
        if (card) {
            if (card === nextCard) nextCard = card.nextElementSibling;
            else grid.insertBefore(card, nextCard);
        } else if (nextCard) {
            nextCard.insertAdjacentHTML('beforebegin', shopCard(store));
        } else {
            grid.insertAdjacentHTML('beforeend', shopCard(store));
        }
    }
}

function paintMap(syncResults = false) {
    const canvas = $('.map-canvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width && rect.height) ui.mapSize = {width: rect.width, height: rect.height};
    const list = filteredStores();
    const camera = ui.camera;
    const {width, height} = ui.mapSize;
    const background = $('.map-background', canvas);
    if (background) {
        background.style.width = 8400 / camera.scale + 'px';
        background.style.height = 16800 / camera.scale + 'px';
        background.style.left = width / 2 - camera.x / camera.scale + 'px';
        background.style.top = height / 2 - camera.y / camera.scale + 'px';
    }
    if (ui.selected && !list.some(store => store.id === ui.selected)) ui.selected = null;
    const layer = $('.map-marker-layer', canvas);
    const markers = markerHTML(list);
    if (paintedMapMarkers.get(layer) !== markers) {
        layer.innerHTML = markers;
        paintedMapMarkers.set(layer, markers);
    }
    paintMapSelection();
    if (syncResults) {
        const heading = $('#map-results-title');
        if (heading) {
            const label = `${list.length} ${list.length === 1 ? 'shop' : 'shops'} in this map area`;
            if (heading.textContent !== label) heading.textContent = label;
            syncShopResults(list);
        }
        updateFilterPreview();
    }
}
function emptyMapResults(){const hasFilters=activeFilterCount()||ui.query;return `<div class="empty">${icon(hasFilters?'settings':'map')}<h3>${hasFilters?'No shops match these filters.':'No shops in this view yet.'}</h3><p>${hasFilters?'Try a lower score, another type or a larger distance.':'Move the map or return to East Village. The rest of Manhattan is coming later.'}</p><button class="btn light compact" data-action="${hasFilters?'clear-store-filters':'reset-filters'}">${hasFilters?'Clear store filters':'Show East Village shops'}</button></div>`}
function bindMap() {
    const map = $('.map-canvas');
    if (!map) return;
    const refreshMapLayout = () => {
        const {width, height} = map.getBoundingClientRect();
        if (width && height && !ui.mapInitialized) {
            ui.mapSize = {width, height};
            fitNeighborhood();
        } else {
            paintMap(true);
        }
    };
    refreshMapLayout();
    mapResizeObserver = new ResizeObserver(([entry]) => {
        const {width, height} = entry.contentRect;
        if (map.isConnected && width && height && (width !== ui.mapSize.width || height !== ui.mapSize.height)) {
            refreshMapLayout();
        }
    });
    mapResizeObserver.observe(map);

    const tapTolerance = 6;
    const pointers = new Map();
    let drag = null;
    let pinch = null;
    let moving = false;
    let frame = 0;
    let wheelTimer;

    const queuePaint = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            if (map.isConnected) paintMap();
        });
    };

    const syncMap = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        if (map.isConnected) paintMap(true);
    };

    const beginGesture = () => {
        moving = true;
        map.classList.add('is-dragging');
        closeMapPreview();
    };

    map.addEventListener('pointerdown', event => {
        if (event.button !== 0 || pointers.size >= 2 || (!pointers.size && event.target.closest('button'))) return;
        const point = {x: event.clientX, y: event.clientY};
        pointers.set(event.pointerId, point);
        map.setPointerCapture(event.pointerId);
        if (pointers.size === 1) {
            drag = {...point, camera: {...ui.camera}};
        } else {
            beginGesture();
            const [first, second] = pointers.values();
            const bounds = map.getBoundingClientRect();
            const x = (first.x + second.x) / 2 - bounds.left - ui.mapSize.width / 2;
            const y = (first.y + second.y) / 2 - bounds.top - ui.mapSize.height / 2;
            const distance = Math.hypot(first.x - second.x, first.y - second.y);
            pinch = {distance, scale: ui.camera.scale, x: ui.camera.x + x * ui.camera.scale, y: ui.camera.y + y * ui.camera.scale};
        }
    });

    map.addEventListener('pointermove', event => {
        if (!pointers.has(event.pointerId)) return;
        pointers.set(event.pointerId, {x: event.clientX, y: event.clientY});
        if (pinch) {
            const [first, second] = pointers.values();
            const bounds = map.getBoundingClientRect();
            const x = (first.x + second.x) / 2 - bounds.left - ui.mapSize.width / 2;
            const y = (first.y + second.y) / 2 - bounds.top - ui.mapSize.height / 2;
            const distance = Math.max(1, Math.hypot(first.x - second.x, first.y - second.y));
            const scale = Math.max(.18, Math.min(27, pinch.scale * pinch.distance / distance));
            ui.camera = {x: pinch.x - x * scale, y: pinch.y - y * scale, scale};
        } else {
            const dx = event.clientX - drag.x;
            const dy = event.clientY - drag.y;
            if (!moving && Math.hypot(dx, dy) <= tapTolerance) return;
            if (!moving) beginGesture();
            const {x, y, scale} = drag.camera;
            ui.camera = {
                x: Math.max(0, Math.min(8400, x - dx * scale)),
                y: Math.max(0, Math.min(16800, y - dy * scale)),
                scale
            };
        }
        queuePaint();
    });

    const finish = event => {
        if (!pointers.delete(event.pointerId)) return;
        pinch = null;
        if (pointers.size) {
            drag = {...pointers.values().next().value, camera: {...ui.camera}};
            return;
        }
        if (moving) syncMap();
        else if (event.type === 'pointerup' && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) <= tapTolerance) {
            closeMapPreview();
        }
        map.classList.remove('is-dragging');
        drag = null;
        moving = false;
    };
    map.addEventListener('pointerup', finish);
    map.addEventListener('pointercancel', finish);
    map.addEventListener('lostpointercapture', finish);

    map.addEventListener('wheel', event => {
        event.preventDefault();
        if (!event.deltaY) return;
        closeMapPreview();
        const bounds = map.getBoundingClientRect();
        const camera = ui.camera;
        const scale = Math.max(.18, Math.min(27, camera.scale * Math.exp(Math.max(-150, Math.min(150, event.deltaY)) * .003)));
        const x = event.clientX - bounds.left - ui.mapSize.width / 2;
        const y = event.clientY - bounds.top - ui.mapSize.height / 2;
        ui.camera = {scale, x: camera.x + x * (camera.scale - scale), y: camera.y + y * (camera.scale - scale)};
        queuePaint();
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(syncMap, 100);
    }, {passive: false});

    map.addEventListener('keydown', event => {
        if (event.target !== map) return;
        const directions = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
        if (directions[event.key]) {
            event.preventDefault();
            closeMapPreview();
            const [dx, dy] = directions[event.key];
            ui.camera.x += dx * ui.mapSize.width * ui.camera.scale * .22;
            ui.camera.y += dy * ui.mapSize.height * ui.camera.scale * .22;
            syncMap();
        } else if (['+', '=', '-'].includes(event.key)) {
            event.preventDefault();
            closeMapPreview();
            zoomMap(event.key === '-' ? 1.4 : .7);
        }
    });
}
function productCard(p){return `<article class="product-card"><div class="product-image" data-action="product" data-id="${p.id}" tabindex="0" role="button" aria-label="View ${esc(p.name)}"><img src="${p.image}" alt="Illustrative ${esc(p.name)} photo" loading="lazy"><button class="icon-btn" data-action="product" data-id="${p.id}" aria-label="Choose ${esc(p.name)}">${icon('plus')}</button></div><div class="product-info"><button data-action="product" data-id="${p.id}">${esc(p.name)}</button><strong>${money(p.price)}</strong></div><div class="product-category">${esc(shop(p.storeId).name)} · ${p.inventory===0?'Out of stock':'Demo item'}</div></article>`}
const scoringCriteria = [
    ['Environmental impact', 'Materials, packaging, waste and how the shop keeps products and materials in use.'],
    ['People & community', 'Working conditions, inclusion, ties to the neighborhood and how the shop contributes to it.'],
    ['Sourcing', 'Where products and ingredients come from, how suppliers are selected and how traceable those choices are.'],
    ['Business practices', 'Daily operations, transparent claims and records of what the shop is doing to improve.']
];
const dimensions = scoringCriteria.map(([name]) => name);
const scoringSteps = [
    ['store', 'Visit the shop', 'Our team visits in person to see how the shop operates, from its products and packaging to its day-to-day practices.'],
    ['people', 'Talk with the people who run it', 'We ask the team about its mission, working conditions, suppliers and the choices it makes for the neighborhood.'],
    ['list', 'Review the evidence', 'We compare what we see and hear with available materials such as sourcing records, product labels and shop policies.'],
    ['leaf', 'Explain the score', 'We show the overall score alongside the four category scores, with strengths and areas for improvement.']
];
function scorePanel(s){return `<section class="score-panel" aria-label="Illustrative Localize(r) shop assessment"><div class="score-summary"><div class="score-ring"><strong>${s.demoScore}</strong><small>OUT OF 100</small></div><div><h3>Localize(r) score</h3><p>Thoughtful in more ways than one.</p><span class="badge" style="font-size:10px;margin-top:8px">Illustrative assessment</span><br><button class="score-info" data-action="score" data-id="${s.id}">${icon('info')}How we assess a shop</button></div></div><div class="score-dimensions">${dimensions.map((d,i)=>`<div><div class="dimension-name"><span>${d}</span><strong>${s.scores[i]}/100</strong></div><div class="bar"><i style="width:${s.scores[i]}%"></i></div></div>`).join('')}</div></section>`}
function shopPhotos(s) {
    const shopPhoto = `<img src="${esc(s.image)}" alt="${shopImageAlt(s)}" draggable="false">
        <span class="photo-note">Illustrative shop photo</span>`;
    const category = `<span class="badge shop-photo-category">${esc(s.tag)}</span>`;
    if (!s.ownerPhoto) return `<div class="hero-photo">${shopPhoto}${category}</div>`;

    const showingPortrait = ui.shopPhoto === 'owners';
    return `<div class="shop-photo-gallery">
        <div class="hero-photo">
            <div class="shop-photo-track" tabindex="0" role="group" aria-label="Shop photos, swipe or use the arrow keys">
                <div class="shop-photo-slide" data-photo-view="industry" aria-hidden="${showingPortrait}">${shopPhoto}</div>
                <div class="shop-photo-slide" data-photo-view="owners" aria-hidden="${!showingPortrait}">
                    <img class="shop-owner-portrait" src="${esc(s.ownerPhoto)}" alt="${esc(s.ownerPhotoAlt)}" draggable="false" loading="lazy">
                    <span class="photo-note shop-owner-caption">Illustrative portrait</span>
                </div>
            </div>
            ${category}
        </div>
        <div class="shop-photo-pagination" role="group" aria-label="Choose a shop photo">
            <button class="shop-photo-dot" type="button" data-action="shop-photo" data-id="industry" aria-label="Shop photo, 1 of 2" aria-pressed="${!showingPortrait}"></button>
            <button class="shop-photo-dot" type="button" data-action="shop-photo" data-id="owners" aria-label="Illustrative owner portrait, 2 of 2" aria-pressed="${showingPortrait}"></button>
        </div>
    </div>`;
}

function scrollToShopPhoto(track, photo) {
    const left = photo === 'owners' ? track.clientWidth : 0;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    track.scrollTo({left, behavior});
}

function selectShopPhoto(button) {
    const track = $('.shop-photo-track', button.closest('.shop-photo-gallery'));
    scrollToShopPhoto(track, button.dataset.id);
}

function bindShopPhotos() {
    const track = $('.shop-photo-track');
    if (!track) return;
    if (ui.shopPhoto === 'owners') track.scrollLeft = track.clientWidth;
    const gallery = track.closest('.shop-photo-gallery');

    track.addEventListener('scroll', () => {
        const photo = track.scrollLeft >= track.clientWidth / 2 ? 'owners' : 'industry';
        if (ui.shopPhoto === photo) return;
        ui.shopPhoto = photo;
        for (const dot of gallery.querySelectorAll('.shop-photo-dot')) {
            dot.setAttribute('aria-pressed', String(dot.dataset.id === photo));
        }
        for (const slide of track.children) {
            slide.setAttribute('aria-hidden', String(slide.dataset.photoView !== photo));
        }
    }, {passive:true});

    track.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        scrollToShopPhoto(track, event.key === 'ArrowLeft' ? 'industry' : 'owners');
    });

    let mouseStart = null;
    track.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        mouseStart = event.clientX;
        track.setPointerCapture(event.pointerId);
    });
    track.addEventListener('pointerup', event => {
        if (mouseStart === null) return;
        const distance = event.clientX - mouseStart;
        mouseStart = null;
        if (Math.abs(distance) >= 35) scrollToShopPhoto(track, distance < 0 ? 'owners' : 'industry');
    });
    track.addEventListener('lostpointercapture', () => {mouseStart = null;});
}

function shopPage(){const s=shop(ui.shop);if(!s)return explorer();return `<main class="page"><button class="back-button" data-action="discover">${icon('back')}Back to neighborhood</button><section class="shop-hero">${shopPhotos(s)}<div class="hero-copy"><div class="eyebrow">EAST VILLAGE · ${dist(s).toUpperCase()}</div><h1>${esc(s.name)}</h1><button class="shop-hero-score" data-action="score" data-id="${s.id}" aria-label="Localize(r) demo score ${s.demoScore} out of 100. How we assess a shop">${icon('leaf')}<span class="shop-hero-score-label"><span>Localize(r) score</span><small>Illustrative assessment</small></span><strong>${s.demoScore}<span>/100</span></strong>${icon('info')}</button><p class="mission">${esc(s.mission)}</p><p>${esc(s.description)}</p><p class="tiny" style="font-size:11px;margin-top:9px">${s.website?(s.mockEdited?"Demo storefront information edited in this browser.":"Editorial summary based on the shop's website."):(s.demoOrigin==='seed'?"Fictional shop for exploring this demo.":"Fictional shop created during the referral demo.")}</p><div class="store-links">${s.website?`<a href="${esc(s.website)}" target="_blank" rel="noopener">${icon('globe')}Official website</a>`:''}${s.maps_url?`<a href="${esc(s.maps_url)}" target="_blank" rel="noopener">${icon('pin')}Find on Google Maps</a>`:''}</div>${s.hours?`<div class="store-practical-details"><span>${icon('clock')}${esc(s.hours)}</span><span>${icon('mail')}${esc(s.contactEmail||'')}</span></div>`:''}</div></section><div class="section-heading"><div><div class="eyebrow">A little preview</div><h2>Good finds from this shop</h2></div><span class="small muted">Illustrative products & prices</span></div><section class="products-grid">${products(s).map(productCard).join('')}</section><div class="shop-all"><button class="btn outline" data-action="catalog" data-id="${s.id}">Shop all products</button></div>${scorePanel(s)}<div class="section-heading"><div><div class="eyebrow">The good behind the goods</div><h2>Why shop here?</h2></div><span class="small muted">A few good reasons.</span></div><section class="reason-grid">${s.reasons.map((r,i)=>`<article class="reason-card"><div class="reason-icon">${icon(['recycle','people','leaf'][i])}</div><h3>${esc(r.label)}</h3><p>${esc(r.detail)}${r.source_url?` <a href="${esc(r.source_url)}" class="tiny" target="_blank" rel="noopener" aria-label="Source for ${esc(r.label)}">Source</a>`:''}</p></article>`).join('')}</section><p class="external-note">${icon('pin')} ${esc(s.address)}<br>${s.website?"Baseline shop information researched from public Google Maps and merchant sources. This demo does not indicate a partnership or an in-person assessment.":"Fictional shop for this interactive demonstration. No real application or evaluation took place."} Products, prices, images and scores are examples.</p></main>`}
function catalogPage(){const s=shop(ui.shop);if(!s)return explorer();return `<main class="page"><button class="back-button" data-action="shop" data-id="${s.id}">${icon('back')}Back to ${esc(s.name)}</button><div class="catalog-head"><span class="eyebrow">The whole little shop</span><h1>${esc(s.name)}</h1><p class="muted">Explore the demo collection. Find your next everyday favorite.</p></div><div class="flex between" style="margin-bottom:22px"><span class="small muted">${products(s).length} illustrative products</span><button class="text-btn" data-action="score" data-id="${s.id}">Our ${s.demoScore}/100 demo score ${icon('info')}</button></div><section class="products-grid">${products(s).map(productCard).join('')}</section><div class="curation-note">${icon('info')}Products and prices are simulated to demonstrate the shopping experience. They are not the shop's current inventory.</div></main>`}
function cartItem(item,i,editable=true){return `<div class="cart-item"><img src="${item.image}" alt="${esc(item.name)} demo photo"><div><div class="flex between" style="align-items:start"><h3>${esc(item.name)}</h3><span class="cart-item-price">${money(item.price*item.qty)}</span></div><p class="small muted">${esc(shop(item.storeId)?.name)} · ${esc(item.variant)}</p>${editable?`<div class="flex between"><div class="quantity"><button data-action="cart-minus" data-index="${i}" aria-label="Decrease ${esc(item.name)} quantity">${icon('minus')}</button><span>${item.qty}</span><button data-action="cart-plus" data-index="${i}" aria-label="Increase ${esc(item.name)} quantity">${icon('plus')}</button></div><button class="remove-item" data-action="cart-remove" data-index="${i}">Remove</button></div>`:`<p class="small muted">Quantity ${item.qty}</p>`}</div></div>`}
function summary(subtotal){return `<div class="summary-line"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="summary-line"><span>One neighborhood delivery</span><span>${money(DELIVERY)}</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(subtotal+DELIVERY)}</span></div><div class="tiny">Illustrative all-in prices. No payment is collected.</div>`}
function cartModal(){return `<div class="modal-backdrop drawer-backdrop"><section class="modal cart-drawer" role="dialog" aria-modal="true" aria-label="Your shopping bag"><button class="icon-btn modal-close" data-action="close-modal" aria-label="Close shopping bag">${icon('close')}</button><div class="eyebrow">A few good finds</div><h2>Your neighborhood bag</h2><p class="small muted">${cartQty()} ${cartQty()===1?'item':'items'} · ${new Set(state.cart.map(x=>x.storeId)).size} local shops</p>${state.cart.length?`<div class="cart-items">${state.cart.map((x,i)=>cartItem(x,i)).join('')}</div><div class="cart-summary"><div class="delivery-notice">${icon('bike')}Different shops. One shared delivery.</div>${summary(cartTotal())}<button class="btn wide" style="margin-top:20px" data-action="checkout">Continue to checkout</button></div>`:`<div class="empty" style="margin-top:35px">${icon('bag')}<h3>A little room for good things.</h3><p>Explore the neighborhood and find something you love.</p><button class="btn" data-action="discover">Discover local shops</button></div>`}</section></div>`}
function checkoutPage(){if(!state.cart.length)return `<main class="page"><div class="empty"><h2>Your bag is empty.</h2><button class="btn" style="margin-top:20px" data-action="discover">Discover local shops</button></div></main>`;const ids=[...new Set(state.cart.map(x=>x.storeId))];return `<main class="page"><button class="back-button" data-action="cart">${icon('back')}Back to your bag</button><div class="checkout-layout"><section><div class="eyebrow">One bag. One neighborhood.</div><h1 class="checkout-title" style="margin-top:14px">Good things,<br>on their way.</h1><div class="panel"><div class="flex">${icon('pin')}<h3 style="margin:0">Your delivery</h3></div><div class="address-box"><strong>${esc(state.user.name)}</strong><p class="small">${esc(state.user.address)}<br>New York, NY · East Village demo zone</p></div><div class="delivery-notice">${icon('bike')}One collection route. All your finds together.</div><p class="small">A shared local delivery for ${ids.length} ${ids.length===1?'shop':'shops'}. The presenter advances preparation and delivery during this demo.</p></div><div class="panel"><h3>Payment</h3><div class="payment-demo">${icon('card')}<div><strong class="small">Demo payment</strong><p>No card details. No charge. Just the experience.</p></div></div><p class="tiny">This order is simulated and is not sent to the real shops.</p></div></section><aside class="checkout-summary"><h3>Your good finds</h3>${ids.map(id=>`<div class="order-group"><h4>${esc(shop(id).name)}</h4>${state.cart.filter(x=>x.storeId===id).map(x=>`<p>${x.qty} × ${esc(x.name)} <span style="float:right">${money(x.price*x.qty)}</span></p>`).join('')}</div>`).join('')}<div style="margin-top:20px">${summary(cartTotal())}</div><button class="btn wide" style="margin-top:23px" data-action="place-order">Place demo order</button><p class="tiny" style="text-align:center;margin-top:12px">Your demo order is saved only in this browser.</p></aside></div></main>`}
function placeOrder(){if(!state.cart.length)return;const lines=state.cart.map(x=>({...x}));const order={id:'LZR-'+String(state.orders.length+1).padStart(4,'0'),date:new Date().toISOString(),lines,subtotal:cartTotal(),delivery:DELIVERY,status:'preparing',preparations:Object.fromEntries([...new Set(lines.map(x=>x.storeId))].map(id=>[id,false]))};state.orders.unshift(order);state.cart=[];save();go('tracking',{order:order.id});toast('Your demo order is confirmed. Good things are coming.');}
const currentOrder=()=>state.orders.find(o=>o.id===ui.order)||state.orders[0];
function trackingPage(){const o=currentOrder();if(!o)return `<main class="page"><div class="empty">${icon('box')}<h2>No orders yet.</h2><p>Your first neighborhood delivery starts with a good find.</p><button class="btn" data-action="discover">Explore shops</button></div></main>`;const stages=['preparing','ready','out','delivered'],index=stages.indexOf(o.status),titles=['Your shops are getting things ready.','All your finds are ready.','A little closer to your door.','Good things have arrived.'];return `<main class="page"><button class="back-button" data-action="profile">${icon('back')}Your orders</button><div class="heading-page"><div class="eyebrow">ORDER ${o.id} · DEMO</div><h1>One neighborhood.<br><span class="italic">One delivery.</span></h1></div><div class="tracking-layout"><section><div class="tracking-header"><span class="badge">${icon(index===3?'check':'bike')}${['Preparing your order','Ready for collection','Out for delivery','Delivered'][index]}</span><h2>${titles[index]}</h2><p>All your finds travel together, once every shop has finished preparing.</p><div class="tracking-art">${icon(index===3?'bag':'bike')}</div><div class="timeline">${['Preparing','Ready for pickup','Out for delivery','Delivered'].map((x,i)=>`<div class="timeline-step ${i<=index?'done':''}">${x}</div>`).join('')}</div></div><div class="section-heading"><h2 style="font-size:23px">The neighborhood is on it.</h2></div>${Object.entries(o.preparations).map(([id,ready])=>`<div class="preparation"><div class="flex between"><h3>${esc(shop(id)?.name)}</h3><span class="status ${ready?'ready':''}">${o.status==='delivered'?'Delivered':o.status==='out'?'Collected':ready?'Ready for pickup':'Preparing'}</span></div><p>${o.lines.filter(x=>x.storeId===id).map(x=>`${x.qty} × ${esc(x.name)}`).join(' · ')}</p><button class="text-btn" style="font-size:11px;margin-top:8px" data-action="view-merchant" data-id="${id}">Preview this shop's workspace</button></div>`).join('')}</section><aside><div class="panel" style="margin-top:0"><h3>Delivery details</h3><p>${esc(state.user.name)}<br>${esc(state.user.address)}<br>East Village, Manhattan</p><div class="rule"></div><h3>Your order</h3>${o.lines.map((x,i)=>cartItem(x,i,false)).join('')}${summary(o.subtotal)}</div><p class="tiny" style="margin:17px 4px">Advance the route from Demo controls. Real shops do not receive these orders.</p></aside></div></main>`}
function referralPage(){return `<main class="page"><div class="heading-page"><div class="eyebrow">Good neighbors know good shops</div><h1>Bring your favorite<br><span class="italic">into the neighborhood.</span></h1><p>Know a little shop with a lot of heart? Help us discover the places worth knowing.</p></div><div class="page-two-col"><section><div class="referral-hero"><span class="badge">${icon('gift')}A little thank-you</span><h2>Good discoveries<br>deserve to be shared.</h2><p>Suggest a shop. When it joins the neighborhood, receive $50 in illustrative Localize(r) credit.</p></div><form class="referral-form" id="referral-form"><div class="form-field"><label for="refer-name">What's the shop called?</label><input id="refer-name" name="name" placeholder="Your favorite little shop" maxlength="70" required></div><div class="form-field"><label for="refer-address">Where can we find it?</label><input id="refer-address" name="address" placeholder="An East Village street address" maxlength="160" required></div><div class="form-field"><label for="refer-category">What do they sell?</label><select id="refer-category" name="category"><option value="care">Beauty & personal care</option><option value="fashion">Clothing & vintage</option></select></div><div class="form-field"><label for="refer-story">What makes them special?</label><textarea id="refer-story" name="story" placeholder="Tell us what you love about them…" maxlength="500" required></textarea></div><button class="btn" type="submit">Recommend this shop</button><p class="tiny" style="margin-top:13px">Demo suggestions stay in this browser. No invitation is sent.</p></form></section><aside><div class="credit-card"><div class="flex between"><span class="eyebrow">Your neighborhood credit</span>${icon('gift')}</div><div class="balance">${creditFmt()}</div><p class="small muted">Illustrative balance · earned when a shop is approved.</p></div><h3>Your little introductions</h3>${state.referrals.length?state.referrals.map(referralItem).join(''):`<div class="empty" style="margin-top:18px">${icon('store')}<h3>A neighborhood grows together.</h3><p>Your recommended shops will appear here.</p><button class="btn light compact" data-action="fill-referral">Try a sample recommendation</button></div>`}<div class="notice">The complete loop is interactive: suggest a shop, complete its demo onboarding, approve it in Demo controls, then see it on the map and receive credit.</div><p class="tiny">Credit is earned and displayed in this version. Spending it at checkout is reserved for a later version.</p></aside></div></main>`}
function referralItem(r){return `<article class="referral-item"><div class="flex between"><h3>${esc(r.name)}</h3><span class="status ${r.status==='approved'?'ready':''}">${{submitted:'Suggested',pending:'Pending review',approved:'Joined the neighborhood'}[r.status]}</span></div><p class="small muted">${esc(r.address)}</p><p class="small">${esc(r.story)}</p>${r.status==='submitted'?`<button class="text-btn" data-action="onboard-referral" data-id="${r.id}">Preview shop onboarding</button>`:r.status==='pending'?`<button class="text-btn" data-action="open-controls">Preview internal approval</button>`:`<div class="flex between" style="margin-top:10px"><span class="badge">${icon('check')}+$50.00 demo credit</span><button class="text-btn" data-action="shop" data-id="${r.storeId}">Visit shop</button></div>`}</article>`}
function profilePage(){return `<main class="page"><div class="heading-page"><div class="eyebrow">Your corner of the neighborhood</div><h1>Welcome back, <span class="italic">${esc(state.user.name.split(' ')[0])}.</span></h1></div><div class="profile-grid"><aside><section class="profile-person"><div class="avatar">${esc(initials())}</div><h2>${esc(state.user.name)}</h2><p>${esc(state.user.email)}</p><div class="rule"></div><div class="flex">${icon('pin')}<p>${esc(state.user.address)}</p></div><div class="rule"></div><p style="margin-bottom:10px">What matters to you</p><div class="flex" style="flex-wrap:wrap">${state.user.priorities.map(x=>`<span class="badge">${esc(x)}</span>`).join('')}</div><button class="text-btn" style="margin-top:20px" data-action="edit-profile">Edit demo profile</button></section>${ownerProfileSection()}<div class="credit-card" style="margin-top:20px"><span class="eyebrow">Your demo credit</span><div class="balance">${creditFmt()}</div><button class="text-btn" data-action="referrals">Bring a shop to Localize(r)</button></div></aside><section><div class="section-heading" style="margin-top:0"><h2>Your good finds</h2><span class="small muted">${state.orders.length} demo orders</span></div>${state.orders.length?state.orders.map(o=>`<article class="order-history-card"><div class="flex between"><h3>${o.id}</h3><span class="status ${o.status==='delivered'?'ready':''}">${{preparing:'Preparing',ready:'Ready for pickup',out:'Out for delivery',delivered:'Delivered'}[o.status]}</span></div><p>${o.lines.reduce((n,x)=>n+x.qty,0)} items · ${Object.keys(o.preparations).length} shops · ${money(o.subtotal+o.delivery)}</p><button class="btn light compact" data-action="order" data-id="${o.id}">View order & delivery</button></article>`).join(''):`<div class="empty">${icon('bag')}<h3>Every good find starts somewhere.</h3><p>Your neighborhood orders will live here.</p><button class="btn" data-action="discover">Explore the shops</button></div>`}<div class="section-heading"><h2>Saved discoveries</h2></div>${state.favorites.length?`<div class="shop-grid">${stores().filter(s=>state.favorites.includes(s.id)).map(shopCard).join('')}</div>`:'<p class="small muted">Tap the heart on a shop to keep it close.</p>'}</section></div></main>`}
const saleDate=d=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date(d));
function merchantSales(s){if(!state.merchantData[s.id]){const base=new Date('2026-12-04T12:00:00Z');const entries=[[-6,0,2,'delivered','Jamie R.'],[-4,1,1,'delivered','Morgan L.'],[-3,2,1,'delivered','Taylor S.'],[-1,0,3,'delivered','Sam K.'],[0,1,2,'delivered','Jordan M.'],[0,0,1,'preparing','Casey P.'],[1,2,1,'scheduled','Riley A.'],[2,1,2,'scheduled','Avery T.']];state.merchantData[s.id]=entries.map(([day,i,qty,status,customer],n)=>{const date=new Date(base);date.setUTCDate(date.getUTCDate()+day);const p=productTypes[s.category][i];return{id:`DEMO-${s.id}-${n+1}`,date:date.toISOString(),customer,status,total:p[1]*qty,items:[{name:p[0],qty,price:p[1],image:productPhoto(s,i)}],source:'sample'}});save();}const actual=state.orders.filter(o=>Object.hasOwn(o.preparations,s.id)).map(o=>({id:o.id,date:o.date,customer:state.user.name,status:o.status==='delivered'?'delivered':o.status==='out'?'out':o.preparations[s.id]?'ready':'preparing',total:o.lines.filter(x=>x.storeId===s.id).reduce((n,x)=>n+x.price*x.qty,0),items:o.lines.filter(x=>x.storeId===s.id),source:'interactive'}));return[...actual,...state.merchantData[s.id]].sort((a,b)=>new Date(b.date)-new Date(a.date));}
const saleStatus=s=>({scheduled:'Scheduled',preparing:'To prepare',ready:'Ready for pickup',out:'Out for delivery',delivered:'Completed'}[s]||s);
function merchantSaleRow(o,s){return `<article class="merchant-sale-row"><div class="sale-row-icon">${icon(o.status==='delivered'?'check':o.status==='scheduled'?'clock':'box')}</div><div class="sale-row-main"><strong>${esc(o.id)}</strong><span>${esc(o.customer)} · ${saleDate(o.date)} · ${o.items.reduce((n,x)=>n+x.qty,0)} items</span></div><div class="sale-row-total"><strong>${money(o.total)}</strong><span class="status ${['ready','delivered'].includes(o.status)?'ready':''}">${saleStatus(o.status)}</span></div><button class="icon-btn" data-action="sale-details" data-id="${o.id}" data-shop="${s.id}" aria-label="View order ${esc(o.id)}">${icon('chevron')}</button></article>`}
function merchantOverview(s,sales){const completed=sales.filter(o=>o.status==='delivered'),upcoming=sales.filter(o=>o.status!=='delivered').sort((a,b)=>new Date(a.date)-new Date(b.date)),revenue=completed.reduce((n,o)=>n+o.total,0);const days=Array.from({length:7},(_,i)=>{const d=new Date('2026-11-28T12:00:00Z');d.setUTCDate(d.getUTCDate()+i);const key=d.toISOString().slice(0,10);return{label:['Sat','Sun','Mon','Tue','Wed','Thu','Fri'][i],value:completed.filter(o=>o.date.slice(0,10)===key).reduce((n,o)=>n+o.total,0)}}),max=Math.max(1,...days.map(d=>d.value));return `<div class="merchant-stats merchant-stats-four"><div class="merchant-stat"><span>Completed sales</span><strong>${money(revenue)}</strong><small>Illustrative store revenue</small></div><div class="merchant-stat"><span>Completed orders</span><strong>${completed.length}</strong><small>Including interactive demo orders</small></div><div class="merchant-stat"><span>Upcoming orders</span><strong>${upcoming.length}</strong><small>${money(upcoming.reduce((n,o)=>n+o.total,0))} to prepare</small></div><div class="merchant-stat"><span>Average order</span><strong>${money(completed.length?Math.round(revenue/completed.length):0)}</strong><small>Completed sales only</small></div></div><div class="merchant-overview-grid"><section class="merchant-dashboard-panel"><div class="flex between"><div><h3>A week of neighborhood finds</h3><p class="small muted">Nov 28 – Dec 4 · sample sales</p></div><span class="badge">Demo data</span></div><div class="sales-bars">${days.map(d=>`<div class="sales-bar-column"><span>${money(d.value)}</span><div class="sales-bar-track"><i style="height:${Math.max(3,d.value/max*100)}%"></i></div><small>${d.label}</small></div>`).join('')}</div></section><section class="merchant-dashboard-panel store-health-panel"><div class="flex between"><h3>Your storefront</h3>${icon('store')}</div><img src="${s.image}" alt="Illustrative store cover"><h4>${esc(s.name)}</h4><p class="small muted">${esc(s.address)}</p><div class="flex between" style="margin-top:16px"><span class="badge">${products(s).length} listed products</span><button class="text-btn" data-action="merchant-tab" data-id="details">Edit details</button></div></section></div><div class="section-heading"><h2>Up next</h2><button class="text-btn" data-action="merchant-tab" data-id="orders">See all orders</button></div><div class="merchant-dashboard-panel sales-list">${upcoming.length?upcoming.slice(0,3).map(o=>merchantSaleRow(o,s)).join(''):'<p class="small muted">All caught up. Your next good connection is on its way.</p>'}</div><div class="section-heading"><h2>Recent completed sales</h2><button class="text-btn" data-action="merchant-history">View sales history</button></div><div class="merchant-dashboard-panel sales-list">${completed.slice(0,3).map(o=>merchantSaleRow(o,s)).join('')}</div>`}
function merchantOrders(s,sales){const filter=ui.salesFilter||'upcoming';const list=sales.filter(o=>filter==='all'||(filter==='completed'?o.status==='delivered':o.status!=='delivered'));if(filter==='upcoming')list.sort((a,b)=>new Date(a.date)-new Date(b.date));return `<div class="merchant-orders-toolbar"><div class="merchant-filter-tabs" aria-label="Filter sales">${[['upcoming','Upcoming'],['completed','Completed'],['all','All orders']].map(([v,l])=>`<button class="${filter===v?'active':''}" data-action="sales-filter" data-id="${v}" aria-pressed="${filter===v}">${l}</button>`).join('')}</div><button class="btn outline compact" data-action="export-sales">Export sales CSV</button></div><div class="merchant-dashboard-panel sales-list">${list.length?list.map(o=>merchantSaleRow(o,s)).join(''):`<div class="empty"><h3>No orders in this view.</h3><p>Try another filter or place a buyer demo order.</p></div>`}</div><p class="external-note">Historical and scheduled sales are mocked. Orders you place in the buyer demo appear here too, with their own items and totals.</p>`}
function merchantProducts(s){return `<div class="flex between" style="margin:25px 0"><p class="small muted">Manage your sample collection, prices and availability.</p><span class="badge">${products(s).length} listed</span></div><div class="merchant-product-list">${products(s,true).map(p=>`<article class="merchant-product-row"><img src="${p.image}" alt="Illustrative ${esc(p.name)}"><div><h3>${esc(p.name)}</h3><p>${money(p.price)} · ${p.inventory} in stock</p><span class="status ${p.listed&&p.inventory>0?'ready':''}">${!p.listed?'Unlisted':p.inventory===0?'Out of stock':'Listed in your store'}</span></div><button class="btn outline compact" data-action="edit-product" data-id="${p.id}">Edit product</button></article>`).join('')}</div><div class="notice">Edits are saved in this browser and reflected in the shopping demo. These are sample products, not the real merchant's inventory.</div>`}
function merchantDetails(s){
  const demoCover=window.LOCALIZER_STORES.find(store=>store.id===s.id)?.image;
  const demoCoverOption=demoCover?`<option value="${esc(demoCover)}" ${s.image===demoCover?'selected':''}>Neighborhood demo photo</option>`:'';
  return `<form id="store-details-form" class="merchant-details-form"><input type="hidden" name="storeId" value="${s.id}"><div class="merchant-dashboard-panel"><div class="flex between"><h3>Tell your shop's story</h3><span class="badge">Demo edits</span></div><div class="merchant-form-grid"><div class="form-field"><label for="store-name">Store name</label><input id="store-name" name="name" value="${esc(s.name)}" required maxlength="70"></div><div class="form-field"><label for="store-tag">Short category label</label><input id="store-tag" name="tag" value="${esc(s.tag)}" required maxlength="45"></div><div class="form-field full-width"><label for="store-description">Description</label><textarea id="store-description" name="description" required maxlength="600">${esc(s.description)}</textarea></div><div class="form-field full-width"><label for="store-mission">Your mission</label><textarea id="store-mission" name="mission" required maxlength="400">${esc(s.mission)}</textarea></div></div></div><div class="merchant-dashboard-panel"><h3>The practical details</h3><div class="merchant-form-grid"><div class="form-field full-width"><label for="store-address">Store address</label><input id="store-address" name="address" value="${esc(s.address)}" required maxlength="160"><p class="tiny" style="margin-top:7px">Address text updates your demo storefront. The map pin remains at its sample location.</p></div><div class="form-field"><label for="store-hours">Opening hours</label><input id="store-hours" name="hours" value="${esc(s.hours||'Mon–Sun, 11am–7pm (demo)')}" required maxlength="120"></div><div class="form-field"><label for="store-email">Contact email</label><input id="store-email" name="contactEmail" type="email" value="${esc(s.contactEmail||'hello@example.com')}" required maxlength="140"></div><div class="form-field full-width"><label for="store-image">Illustrative cover photo</label><select id="store-image" name="image">${demoCoverOption}<option value="assets/vintage.jpg" ${s.image==='assets/vintage.jpg'?'selected':''}>Vintage shop interior</option><option value="assets/clothing.jpg" ${s.image==='assets/clothing.jpg'?'selected':''}>Clothing collection</option><option value="assets/care.jpg" ${s.image==='assets/care.jpg'?'selected':''}>Botanical care</option><option value="assets/city.jpg" ${s.image==='assets/city.jpg'?'selected':''}>East Village street</option></select></div></div></div><div class="merchant-save-bar"><p class="small muted">Your changes stay in this demo browser.</p><button class="btn" type="submit">Save store details</button></div></form>`}
function merchantPage(){const s=shop(ui.merchantId)||stores()[0],sales=merchantSales(s),tab=ui.merchantTab||'overview';const names={overview:['Your shop, at a glance.','A little overview of your neighborhood business.'],orders:['Every order. A local connection.','Manage upcoming orders and look back at your sales.'],products:['Your good finds.','Keep your collection, prices and stock up to date.'],details:['The story behind your shop.','Update the information neighbors see on your storefront.']};return `<main class="page merchant-page"><div class="merchant-shell"><aside class="merchant-side"><div class="eyebrow">Merchant workspace</div><select id="merchant-shop" aria-label="Select demo merchant">${stores().map(x=>`<option value="${x.id}" ${x.id===s.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><div class="merchant-sidebar-store"><img src="${s.image}" alt="${shopImageAlt(s)}"><h3>${esc(s.name)}</h3><span class="badge">Demo workspace</span></div>${[['overview','store','Overview'],['orders','box','Orders & sales'],['products','bag','Products'],['details','settings','Store details']].map(([id,ic,label])=>`<button class="${tab===id?'active':''}" data-action="merchant-tab" data-id="${id}">${icon(ic)}${label}</button>`).join('')}<div class="rule"></div><button data-action="shop" data-id="${s.id}">${icon('globe')}Preview storefront</button><button data-action="profile">${icon('user')}Back to my profile</button><p class="small muted">A sample workspace. No changes or orders are sent to the real business.</p></aside><section><div class="merchant-page-heading"><div><div class="eyebrow">YOUR NEIGHBORHOOD BUSINESS</div><h1>${names[tab][0]}</h1><p>${names[tab][1]}</p></div><button class="btn outline compact" data-action="shop" data-id="${s.id}">Preview store</button></div>${s.reviewStatus==='pending'?`<div class="notice"><strong>Your store profile is saved.</strong> It is awaiting a simulated internal assessment. You can edit the store and products now; approval makes it visible on the map. <button class="text-btn" data-action="open-controls">Preview internal approval</button></div>`:''}${{overview:()=>merchantOverview(s,sales),orders:()=>merchantOrders(s,sales),products:()=>merchantProducts(s),details:()=>merchantDetails(s)}[tab]()}</section></div></main>`}
function saleDetailsModal(){const s=shop(ui.saleShop),o=s&&merchantSales(s).find(o=>o.id===ui.saleId);if(!o)return '';return `<div class="modal-backdrop"><section class="modal" style="max-width:560px" role="dialog" aria-modal="true" aria-label="Order details"><button class="icon-btn modal-close" data-action="close-modal" aria-label="Close order details">${icon('close')}</button><div class="eyebrow">${o.source==='interactive'?'Interactive buyer order':'Mock sales record'}</div><h2>${esc(o.id)}</h2><div class="flex between"><p>${esc(o.customer)} · ${saleDate(o.date)}</p><span class="status ${['ready','delivered'].includes(o.status)?'ready':''}">${saleStatus(o.status)}</span></div><div class="rule"></div>${o.items.map(x=>`<div class="sale-detail-item"><img src="${x.image}" alt="Illustrative product"><div><strong>${esc(x.name)}</strong><p>${x.qty} × ${money(x.price)}</p></div><strong>${money(x.qty*x.price)}</strong></div>`).join('')}<div class="summary-line summary-total"><span>Store subtotal</span><span>${money(o.total)}</span></div><p class="small muted">${o.source==='interactive'?'This order is part of the shared neighborhood delivery. Only your items are shown here.':'An illustrative sales record for exploring the merchant workspace.'}</p>${['scheduled','preparing'].includes(o.status)?`<button class="btn wide" style="margin-top:24px" data-action="prepare-sale" data-id="${o.id}" data-shop="${s.id}">Mark items ready for pickup</button>`:''}</section></div>`}
function editProductModal(){const p=product(ui.editProduct);if(!p)return '';return `<div class="modal-backdrop"><section class="modal" style="max-width:530px" role="dialog" aria-modal="true" aria-label="Edit sample product"><button class="icon-btn modal-close" data-action="close-modal" aria-label="Close product editor">${icon('close')}</button><div class="eyebrow">Your sample collection</div><h2>Edit product</h2><form id="product-edit-form"><input type="hidden" name="productId" value="${p.id}"><div class="form-field"><label for="edit-product-name">Product name</label><input id="edit-product-name" name="name" value="${esc(p.name)}" required maxlength="90"></div><div class="merchant-form-grid"><div class="form-field"><label for="edit-product-price">Price (USD)</label><input id="edit-product-price" name="price" type="number" min="0.01" max="9999" step="0.01" value="${(p.price/100).toFixed(2)}" required></div><div class="form-field"><label for="edit-product-stock">Units in stock</label><input id="edit-product-stock" name="inventory" type="number" min="0" max="9999" step="1" value="${p.inventory}" required></div></div><label class="form-check"><input type="checkbox" name="listed" ${p.listed?'checked':''}>Show this product in the shop</label><button class="btn wide" type="submit">Save product</button><p class="tiny" style="margin-top:12px">Updates your sample storefront in this browser.</p></form></section></div>`}
function exportMerchantSales(){const s=shop(ui.merchantId)||stores()[0],rows=[['Order','Customer','Date','Status','Store total USD'],...merchantSales(s).map(o=>[o.id,o.customer,o.date.slice(0,10),saleStatus(o.status),(o.total/100).toFixed(2)])];const csv=rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='localizer-demo-sales.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Your demo sales export is ready.');}
function ownerProfileSection(){const pending=state.referrals.filter(r=>r.status!=='approved');return `<section class="owner-profile-card"><span class="owner-profile-icon">${icon('store')}</span><h3>Are you a store owner?</h3><p>Bring your shop to the neighborhood, or explore the merchant workspace with sample data.</p><button class="btn wide" data-action="owner-workspace">${state.primaryStoreId?'Manage my store':'Open merchant workspace'}</button><button class="btn outline wide" data-action="join-new">Create a store profile</button>${pending.length?`<p class="tiny" style="margin-top:13px">${pending.length} demo application${pending.length===1?'':'s'} in progress</p>`:''}</section>`}
function joinPage(){const r=state.referrals.find(x=>x.id===ui.joining);return `<main class="page"><div class="join-container"><button class="back-button" data-action="${r?'referrals':'merchant'}">${icon('back')}Back to ${r?'referrals':'workspace'}</button><div class="eyebrow">A little shop. A bigger neighborhood.</div><h1>Your shop has<br>a <span class="italic">place here.</span></h1><p>Introduce yourself and what matters to your business. This is a short, simulated shop application.</p>${r?`<div class="delivery-notice">${icon('gift')}Recommended by ${esc(state.user.name)} · referral ${esc(r.id)}</div>`:''}<form id="join-form"><input type="hidden" name="referralId" value="${esc(r?.id||'')}"><div class="form-field"><label for="join-name">Shop name</label><input id="join-name" name="name" value="${esc(r?.name||'')}" required maxlength="70"></div><div class="form-field"><label for="join-address">East Village address</label><input id="join-address" name="address" value="${esc(r?.address||'')}" placeholder="Your shop's street address" required maxlength="160"></div><div class="form-field"><label for="join-category">Category</label><select id="join-category" name="category"><option value="care" ${r?.category==='care'?'selected':''}>Beauty & personal care</option><option value="fashion" ${r?.category==='fashion'?'selected':''}>Clothing & vintage</option></select></div><div class="form-field"><label for="join-mission">What do you stand for?</label><textarea id="join-mission" name="mission" required maxlength="500" placeholder="Your mission, sourcing, people and everyday practices…">${esc(r?.story||'')}</textarea></div><div class="notice">In the Localize(r) model, the next step is an in-person assessment by our team. In this prototype, a presenter simulates approval from Demo controls.</div><button class="btn wide" type="submit">Submit demo application</button><p class="tiny" style="margin-top:13px">No application is sent. Your example stays in this browser.</p></form></div></main>`}
function promisePage(){
    return `<main class="page"><section class="promise-page">
        <div class="eyebrow">Our approach</div>
        <h1>Know the good<br>behind <span class="italic">the goods.</span></h1>
        <p>Localize(r) brings your neighborhood's shops together and helps you understand the reasons to choose them, including how they source, how they treat people and what they do every day.</p>
        <section class="promise-scoring" aria-labelledby="approach-score-title">
            <h2 id="approach-score-title">How the Localize(r) score works</h2>
            <p>The score is designed to summarize an in-person assessment led by the Localize(r) team. The shop’s profile shows the overall score out of 100 and how it breaks down.</p>
            <ol class="approach-steps">
                ${scoringSteps.map(([symbol, title, description]) => `<li class="method-step">${icon(symbol)}<div><h3>${title}</h3><p>${description}</p></div></li>`).join('')}
            </ol>
            <h3 class="approach-criteria-title">What we look at</h3>
            <div class="promise-grid">
                ${scoringCriteria.map(([title, description]) => `<article class="promise-card"><h4>${title}</h4><p>${description}</p></article>`).join('')}
            </div>
            <div class="assessment-note approach-score-note">
                <strong>How the demo score is calculated</strong>
                <p>Each category is scored out of 100. The demo gives the four categories equal weight and rounds their average to the nearest whole number. For example, 90, 80, 92 and 86 give an overall score of 87.</p>
                <p>The scores shown are illustrative. Localize(r) has yet to carry out these assessments for the listed shops, and the final criteria and weighting are still being developed.</p>
            </div>
        </section>
        <div class="promise-grid">
            <article class="promise-card">${icon('leaf')}<h3>Thoughtful, in more ways than one.</h3><p>Explore a store’s mission, reasons to shop and illustrative score as you browse its products.</p></article>
            <article class="promise-card">${icon('bike')}<h3>A neighborhood, delivered together.</h3><p>Find things from several shops, then experience one bag, one checkout and one grouped delivery.</p></article>
            <article class="promise-card">${icon('people')}<h3>A network built by neighbors.</h3><p>Recommend the places you care about and see how a neighborhood can grow through its community.</p></article>
            <article class="promise-card">${icon('shield')}<h3>Clarity comes first.</h3><p>We research real businesses using public sources. Partnerships, product availability and delivery agreements in the demo are illustrative.</p></article>
        </div>
        <button class="btn" style="margin-top:30px" data-action="discover">Meet your neighborhood</button>
    </section></main>`;
}
function activeFilterCount(){return Number(ui.category!=='all')+Number(ui.minScore>0)+Number(ui.maxDistance!==null)}
function storeFilters(){const d=ui.filterDraft||{category:ui.category,minScore:ui.minScore,maxDistance:ui.maxDistance};return `<button class="demo-toggle store-filter-toggle" data-action="toggle-store-filters" aria-label="Filter stores" aria-expanded="${ui.filtersOpen}">${icon('settings')}<span>Filters</span>${activeFilterCount()?`<em>${activeFilterCount()}</em>`:''}</button>${ui.filtersOpen?`<aside class="shop-filters-panel" aria-label="Store filters"><div class="flex between"><div><div class="eyebrow">Make it your neighborhood</div><h3>Find your kind of shop.</h3></div><button class="icon-btn" data-action="close-store-filters" aria-label="Close store filters">${icon('close')}</button></div><form id="store-filter-form"><div class="filter-control"><label for="filter-type">Type of shop</label><select id="filter-type" name="category"><option value="all" ${d.category==='all'?'selected':''}>All types</option><option value="fashion" ${d.category==='fashion'?'selected':''}>Clothing & vintage</option><option value="care" ${d.category==='care'?'selected':''}>Personal care</option></select></div><div class="filter-control"><div class="flex between"><label for="filter-min-score">Minimum Localize(r) score</label><output id="filter-score-label" for="filter-min-score">${d.minScore?d.minScore+' / 100':'Any score'}</output></div><input id="filter-min-score" name="minScore" type="range" min="0" max="100" step="1" value="${d.minScore}"><div class="range-ticks"><span>Any</span><span>50</span><span>100</span></div><p>Scores are illustrative in this demo.</p></div><div class="filter-control"><label for="filter-distance">Distance from my home</label><select id="filter-distance" name="maxDistance">${[[null,'Any distance'],[.25,'Within 250 m'],[.5,'Within 500 m'],[1,'Within 1 km'],[2,'Within 2 km']].map(([value,label])=>`<option value="${value===null?'any':value}" ${d.maxDistance===value?'selected':''}>${label}</option>`).join('')}</select><p>Measured from your saved demo home. The map view still sets the search area.</p></div><div class="filters-preview"><strong id="filter-match-count">${filteredStores(d).length}</strong><span>shops match in this map view</span></div><div class="filters-actions"><button class="text-btn" type="button" data-action="clear-store-filters">Reset all</button><button class="btn compact" type="submit">Show matching shops</button></div></form></aside>`:''}`}
function readFilterForm(){const f=$('#store-filter-form');if(!f)return null;const d=Object.fromEntries(new FormData(f));return{category:d.category,minScore:Number(d.minScore),maxDistance:d.maxDistance==='any'?null:Number(d.maxDistance)}}
function updateFilterPreview(){const draft=readFilterForm();if(!draft)return;ui.filterDraft=draft;const score=$('#filter-score-label'),count=$('#filter-match-count');if(score)score.textContent=draft.minScore?draft.minScore+' / 100':'Any score';if(count)count.textContent=filteredStores(draft).length;}
function appliedFilters(){return (ui.minScore||ui.maxDistance!==null)?`<div class="applied-filter-row">${ui.minScore?`<span>${icon('leaf')}Score ${ui.minScore}+</span>`:''}${ui.maxDistance!==null?`<span>${icon('home')}Within ${ui.maxDistance<1?ui.maxDistance*1000+' m':ui.maxDistance+' km'}</span>`:''}<button data-action="clear-store-filters">Clear filters</button></div>`:''}

function demoControls(){if(ui.view==='discover'&&!ui.demo)return storeFilters();const o=currentOrder();const ready=o&&Object.values(o.preparations).every(Boolean);const pending=state.referrals.filter(r=>r.status==='pending');const ownedPending=state.ownedStores.filter(s=>s.reviewStatus==='pending');return `<button class="demo-toggle" data-action="toggle-controls" aria-label="Demo controls" aria-expanded="${ui.demo}">${icon('settings')}<span>Demo controls</span></button>${ui.demo?`<aside class="demo-panel" aria-label="Demo presentation controls"><div class="flex between"><h3>Make the story move.</h3><button data-action="toggle-controls" aria-label="Close demo controls">${icon('close')}</button></div><p class="tiny" style="margin-top:8px">One browser. Connected experiences. All simulated.</p><div class="section"><label>Neighborhood loader</label><button class="btn light compact wide" data-action="replay-loader">Replay loading animation</button></div>${o?`<div class="section"><label>Latest order · ${o.id}</label><p class="tiny">${Object.values(o.preparations).filter(Boolean).length}/${Object.keys(o.preparations).length} shops ready</p><button class="btn light compact wide" data-action="view-merchant" data-id="${Object.keys(o.preparations).find(id=>!o.preparations[id])||Object.keys(o.preparations)[0]}">Open shop preparation</button><button class="btn compact wide" data-action="advance-delivery" ${!ready||o.status==='delivered'?'disabled':''}>${o.status==='preparing'?'Waiting for shops':o.status==='ready'?'Start grouped delivery':o.status==='out'?'Complete delivery':'Delivery complete'}</button></div>`:''}${pending.length?`<div class="section"><label>Internal assessment · simulated</label>${pending.map(r=>`<button class="btn light compact wide" data-action="approve-referral" data-id="${r.id}">Approve ${esc(r.name)}</button>`).join('')}</div>`:''}${ownedPending.length?`<div class="section"><label>Store applications · simulated review</label>${ownedPending.map(s=>`<button class="btn light compact wide" data-action="approve-owned" data-id="${s.id}">Approve ${esc(s.name)}</button>`).join('')}</div>`:''}</aside>`:''}`}
function scoreModal(){const s=shop(ui.scoreShop)||stores()[0];return `<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="score-title"><button class="icon-btn modal-close" data-action="close-modal" aria-label="Close score explanation">${icon('close')}</button><div class="eyebrow">Beyond a badge</div><h2 id="score-title">How the Localize(r)<br>score works.</h2><p>A clear view of the good behind a shop. Our proposed process is carried out by our internal team, in person and with a look at the whole business.</p><div class="method-steps">${scoringSteps.map(x=>`<div class="method-step">${icon(x[0])}<h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div><div class="flex gap-lg"><div class="score-ring"><strong>${s.demoScore}</strong><small>OUT OF 100</small></div><div><h3>${esc(s.name)}</h3><p style="margin-top:7px">Illustrative shop assessment</p></div></div>${dimensions.map((d,i)=>`<div class="score-dimension-detail"><div class="flex between"><strong>${d}</strong><strong>${s.scores[i]}/100</strong></div><div class="bar" style="margin-top:10px"><i style="width:${s.scores[i]}%"></i></div><p>${scoringCriteria[i][1]}</p></div>`).join('')}<div class="assessment-note" style="margin-top:24px"><strong>Demo — illustrative assessment.</strong> These numbers demonstrate the interface. The real shops have not been assessed by Localize(r). The operational scoring method, weighting and review process are still to be defined.</div></section></div>`}
function productModal() {
    const p = product(ui.product);
    if (!p) return '';
    const options = Object.keys(p.variants);
    const selection = productSelection(p);
    return `
        <div class="modal-backdrop">
            <section class="modal product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title">
                <button class="icon-btn modal-close" type="button" data-action="close-modal" aria-label="Close product">${icon('close')}</button>
                <div class="product-modal-scroll">
                    <div class="product-modal-inner">
                        <div class="product-modal-media">
                            <img src="${esc(p.image)}" alt="Illustrative ${esc(p.name)} photo">
                        </div>
                        <div class="product-modal-copy">
                            <div class="eyebrow">${esc(shop(p.storeId).name)}</div>
                            <h2 id="product-title">${esc(p.name)}</h2>
                            <div class="product-price-row">
                                <strong class="price">${money(p.price)}</strong>
                                <span class="product-stock" id="product-stock" role="status">${selection.stock}</span>
                            </div>
                            <p class="product-description">${esc(p.description)}</p>
                            <fieldset class="product-options">
                                <legend>${esc(p.variantLabel)}</legend>
                                <div class="product-option-list">
                                    ${options.length === 1
                                        ? `<span class="product-option-value">${esc(options[0])}</span>`
                                        : options.map(option => `
                                            <label class="product-option">
                                                <input type="radio" name="product-variant" value="${esc(option)}" ${option === ui.variant ? 'checked' : ''}>
                                                <span>${esc(option)}</span>
                                            </label>`).join('')}
                                </div>
                                <p class="product-option-note" id="product-option-note" aria-live="polite">${esc(p.variants[ui.variant])}</p>
                            </fieldset>
                            <div class="product-detail-panel">
                                <h3>Quality & product details</h3>
                                <dl>${p.details.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
                            </div>
                            <p class="product-sample-note">Illustrative product details, photography and pricing for the demo.</p>
                        </div>
                    </div>
                </div>
                <div class="product-purchase">
                    <div>
                        <span class="product-quantity-label" id="product-quantity-label">Quantity</span>
                        <div class="quantity" role="group" aria-labelledby="product-quantity-label">
                            <button type="button" data-action="product-minus" aria-label="Decrease quantity" ${selection.quantity <= 1 ? 'disabled' : ''}>${icon('minus')}</button>
                            <span id="product-quantity" aria-live="polite">${selection.quantity}</span>
                            <button type="button" data-action="product-plus" aria-label="Increase quantity" ${selection.quantity >= selection.limit ? 'disabled' : ''}>${icon('plus')}</button>
                        </div>
                    </div>
                    <button class="btn" type="button" data-action="add-product" data-id="${esc(p.id)}" ${selection.limit ? '' : 'disabled'}>${selection.actionLabel}</button>
                </div>
            </section>
        </div>`;
}

function remainingProductStock(p) {
    const inBag = state.cart.reduce((count, item) => count + (item.id === p.id ? item.qty : 0), 0);
    return Math.max(0, p.inventory - inBag);
}

function productSelection(p) {
    const line = state.cart.find(item => item.id === p.id && item.variant === ui.variant);
    const limit = Math.min(remainingProductStock(p), Math.max(0, 99 - (line?.qty ?? 0)));
    const quantity = Math.min(ui.productQty, limit);
    const stock = p.inventory === 0 ? 'Out of stock' : !limit ? 'No more available to add' : 'In stock';
    return {
        line, limit, quantity, stock,
        actionLabel: limit ? `Add to bag · ${money(p.price * quantity)}` : stock
    };
}

function updateProductSelection(p) {
    const selection = productSelection(p);
    ui.productQty = selection.quantity || 1;
    $('#product-option-note').textContent = p.variants[ui.variant];
    $('#product-stock').textContent = selection.stock;
    $('#product-quantity').textContent = selection.quantity;
    $('[data-action="product-minus"]', modalRoot).disabled = selection.quantity <= 1;
    $('[data-action="product-plus"]', modalRoot).disabled = selection.quantity >= selection.limit;
    const add = $('[data-action="add-product"]', modalRoot);
    add.textContent = selection.actionLabel;
    add.disabled = !selection.limit;
}

function changeProductQuantity(delta) {
    const p = product(ui.product);
    if (!p) return;
    ui.productQty = Math.max(1, ui.productQty + delta);
    updateProductSelection(p);
}
function editProfileModal(){return `<div class="modal-backdrop"><section class="modal" style="max-width:480px" role="dialog" aria-modal="true" aria-label="Edit demo profile"><button class="icon-btn modal-close" data-action="close-modal" aria-label="Close profile editor">${icon('close')}</button><h2>Your little details.</h2><form id="profile-form"><div class="form-field"><label for="profile-name">Name</label><input id="profile-name" name="name" value="${esc(state.user.name)}" required maxlength="60"></div><div class="form-field"><label for="profile-email">Email</label><input id="profile-email" name="email" type="email" value="${esc(state.user.email)}" required maxlength="140"></div><div class="form-field"><label for="profile-address">Demo address</label><input id="profile-address" name="address" value="${esc(state.user.address)}" required maxlength="160"></div><button class="btn wide" type="submit">Save demo details</button></form></section></div>`}
function resetModal() {
    return `
        <div class="modal-backdrop">
            <section class="modal restart-demo-dialog" role="dialog" aria-modal="true"
                aria-labelledby="restart-demo-title" aria-describedby="restart-demo-description">
                <button class="icon-btn modal-close" type="button" data-action="close-modal" aria-label="Cancel restart">
                    ${icon('close')}
                </button>
                <h2 id="restart-demo-title">Restart demo?</h2>
                <p id="restart-demo-description">Either option clears the demo account, cart, orders, referrals and store edits in this browser.</p>
                <div class="restart-demo-options">
                    <button class="btn wide" type="button" data-action="confirm-reset" data-start="signup">
                        Start from sign-up
                    </button>
                    <button class="btn outline wide" type="button" data-action="confirm-reset" data-start="map">
                        Start on the map
                    </button>
                </div>
            </section>
        </div>`;
}

function restartDemo(start) {
    clearTimeout(loaderTimer);
    state = initial();
    state.onboarded = start === 'map';
    ui = initialUI(state.role);
    ui.mapMode = state.onboarded;
    lastFocus = null;
    save();
    render();
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    const heading = state.onboarded ? $('.explore-title') : $('.auth-form h1');
    const destination = heading?.getClientRects().length ? heading : $('.map-canvas');
    if (destination) {
        if (destination === heading) destination.tabIndex = -1;
        destination.focus({preventScroll: true});
    }
}
function renderModal(){const types={cart:cartModal,score:scoreModal,product:productModal,profile:editProfileModal,reset:resetModal,sale:saleDetailsModal,'edit-product':editProductModal};modalRoot.innerHTML=ui.modal&&types[ui.modal]?types[ui.modal]():'';document.body.style.overflow=ui.modal?'hidden':'';}
function addProduct(id) {
    const p = product(id);
    if (!p?.listed || !Object.hasOwn(p.variants, ui.variant)) return;
    const selection = productSelection(p);
    if (!selection.limit || selection.quantity !== ui.productQty) {
        updateProductSelection(p);
        return;
    }
    if (selection.line) {
        selection.line.qty += selection.quantity;
        selection.line.price = p.price;
    } else {
        const {storeId, name, price, image} = p;
        state.cart.push({id, storeId, name, price, image, variant: ui.variant, qty: selection.quantity});
    }
    save();
    ui.modal = null;
    render();
    toast(`${p.name} added to your neighborhood bag.`);
}
function updateCart(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    const p = product(item.id);
    if (delta > 0 && p && remainingProductStock(p) < delta) {
        toast('No more units of this product are available to add.');
        return;
    }
    item.qty = Math.max(1, Math.min(99, item.qty + delta));
    save();
    render();
}
function prepareOrder(id,storeId){const o=state.orders.find(x=>x.id===id);if(!o||!Object.hasOwn(o.preparations,storeId))return;o.preparations[storeId]=true;if(Object.values(o.preparations).every(Boolean)&&o.status==='preparing')o.status='ready';save();render();toast('Your items are ready. The buyer’s tracking has been updated.');}
function approveReferral(id){const r=state.referrals.find(x=>x.id===id);if(!r||r.status!=='pending')return;r.status='approved';r.storeId='neighbor-'+r.id;const s={id:r.storeId,name:r.name,category:r.category,tag:r.category==='care'?'Botanical care':'Neighborhood fashion',image:r.category==='care'?'assets/care.jpg':'assets/clothing.jpg',mission:r.mission||r.story,description:'A fictional neighbor introduced through the Localize(r) referral demo.',address:r.address,lat:40.7251,lng:-73.9848,demoScore:84,scores:[86,83,84,83],reasons:[{label:'Introduced by a neighbor',detail:'Recommended through the interactive referral experience.'},{label:'A new local connection',detail:'A fictional storefront showing how a new shop joins the neighborhood.'},{label:'A mission to share',detail:r.story}],website:null,maps_url:null};if(!state.joinedStores.some(x=>x.id===s.id))state.joinedStores.push(s);if(!r.credited){state.credit+=5000;r.credited=true;}save();render();toast(`${r.name} is on the map. $50 demo credit added.`);}
const actions={
 'toggle-store-filters':()=>{ui.filtersOpen=!ui.filtersOpen;ui.filterDraft={category:ui.category,minScore:ui.minScore,maxDistance:ui.maxDistance};render()},'close-store-filters':()=>{ui.filtersOpen=false;render()},'clear-store-filters':()=>{ui.minScore=0;ui.maxDistance=null;ui.category='all';ui.query='';ui.filterDraft={category:'all',minScore:0,maxDistance:null};ui.selected=null;ui.homeSelected=false;render()},
'approve-owned':e=>{const s=state.ownedStores.find(s=>s.id===e.dataset.id);if(s&&s.reviewStatus==='pending'){s.reviewStatus='approved';save();render();toast('Your demo storefront is approved and now appears on the map.');}},
'merchant-tab':e=>{ui.merchantTab=e.dataset.id;render()},'sales-filter':e=>{ui.salesFilter=e.dataset.id;render()},'merchant-history':()=>{ui.merchantTab='orders';ui.salesFilter='completed';render()},'sale-details':e=>openModal('sale',{saleShop:e.dataset.shop,saleId:e.dataset.id}),'edit-product':e=>openModal('edit-product',{editProduct:e.dataset.id}),'export-sales':exportMerchantSales,'owner-workspace':()=>{state.role='merchant';save();go('merchant',{merchantTab:'overview',merchantId:state.primaryStoreId||ui.merchantId})},'prepare-sale':e=>{if(e.dataset.id.startsWith('LZR-'))prepareOrder(e.dataset.id,e.dataset.shop);else{const o=state.merchantData[e.dataset.shop]?.find(x=>x.id===e.dataset.id);if(o){o.status='ready';save();}}ui.modal=null;render();toast('Items marked ready in your demo workspace.');},
home:()=>state.onboarded?go('discover'):(ui.authStep=0,render()),discover:()=>{state.role='buyer';save();go('discover')},referrals:()=>go('referrals'),promise:()=>go('promise'),profile:()=>go('profile'),merchant:()=>{state.role='merchant';save();go('merchant')},
'focus-buyer-signup':()=>$('#signup-name').focus(),
'start-merchant-demo':()=>{
    state.user = initial().user;
    state.role = 'merchant';
    state.onboarded = true;
    save();
    go('merchant', {merchantId: DEMO_MERCHANT_ID, merchantTab: 'overview'});
},'skip-signup':()=>{state.user={...initial().user};state.role='buyer';startLoading()},'sample-delivery-address':()=>{
    chooseDeliveryAddress($('#address'), window.LOCALIZER_DELIVERY_ADDRESS.sample);
},preference:e=>{
    const label = e.dataset.id;
    const selected = !state.user.priorities.includes(label);
    state.user.priorities = selected ? [...state.user.priorities, label] : state.user.priorities.filter(value => value !== label);
    e.classList.toggle('active', selected);
    e.setAttribute('aria-pressed', String(selected));
    save();
},
filter:e=>{ui.category=e.dataset.id;ui.filtersOpen=false;ui.selected=null;render()},'clear-search':()=>{ui.query='';render();$('#shop-search')?.focus()},'reset-filters':()=>{ui.query='';ui.category='all';ui.minScore=0;ui.maxDistance=null;ui.filtersOpen=false;ui.selected=null;ui.homeSelected=false;ui.mapInitialized=false;render()},'toggle-map':()=>{ui.mapMode=!ui.mapMode;render()},
shop:e=>go('shop',{shop:e.dataset.id,shopPhoto:ui.shop === e.dataset.id ? ui.shopPhoto : 'industry'}),
'shop-photo':selectShopPhoto,catalog:e=>go('catalog',{shop:e.dataset.id}),product:e=>{
    const p = product(e.dataset.id);
    if (!p?.listed) return;
    ui.productQty = 1;
    ui.variant = Object.keys(p.variants)[0];
    openModal('product',{product:p.id});
},score:e=>openModal('score',{scoreShop:e.dataset.id}),
'product-minus':()=>changeProductQuantity(-1),'product-plus':()=>changeProductQuantity(1),'add-product':e=>addProduct(e.dataset.id),
cart:()=>openModal('cart'),'close-modal':closeModal,'cart-minus':e=>updateCart(+e.dataset.index,-1),'cart-plus':e=>updateCart(+e.dataset.index,1),'cart-remove':e=>{state.cart.splice(+e.dataset.index,1);save();render()},checkout:()=>go('checkout'),'place-order':placeOrder,order:e=>go('tracking',{order:e.dataset.id}),
favorite:e=>{const id=e.dataset.id;state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();render();toast(state.favorites.includes(id)?'Saved. Keep this good discovery close.':'Removed from saved discoveries.')},
'map-pin':e=>setMapSelection(ui.selected === e.dataset.id ? null : e.dataset.id),
'unselect-map':()=>closeMapPreview(true),
'map-home':()=>setMapSelection(null, !ui.homeSelected),'map-cluster':e=>fitMap(e.dataset.id.split(',').map(shop).filter(Boolean),100),'zoom-in':()=>zoomMap(.7),'zoom-out':()=>zoomMap(1.4),recenter:()=>{const p=mapPos(homeLocation());ui.camera={...p,scale:Math.max(1.2,Math.min(ui.camera.scale,2.5))};ui.homeSelected=true;ui.selected=null;paintMap(true)},'neighborhood-map':fitNeighborhood,'overview-map':()=>fitMap([{lat:40.701,lng:-74.022},{lat:40.882,lng:-73.929}],35),
'view-merchant':e=>{state.role='merchant';save();go('merchant',{merchantId:e.dataset.id})},prepare:e=>prepareOrder(e.dataset.id,e.dataset.shop),'toggle-controls':()=>{ui.demo=!ui.demo;render()},'open-controls':()=>{ui.demo=true;render()},'replay-loader':()=>startLoading(state.role==='merchant'?'merchant':'discover'),
'advance-delivery':()=>{const o=currentOrder();if(!o||!Object.values(o.preparations).every(Boolean))return;if(o.status==='ready')o.status='out';else if(o.status==='out')o.status='delivered';state.role='buyer';save();const wasDemo=ui.demo;ui.view='tracking';ui.order=o.id;ui.demo=wasDemo;render();toast(o.status==='delivered'?'All your good finds have arrived.':'One delivery, collecting all your good finds.')},
'fill-referral':()=>{const f=$('#referral-form');f.elements.name.value='The Kind Corner';f.elements.address.value='210 E 9th St, East Village';f.elements.story.value='A friendly little shop with refillable botanical care and community workshops.';f.elements.category.value='care';f.elements.name.focus();toast('A fictional sample. Make it your own or submit it.')},
'onboard-referral':e=>go('join',{joining:e.dataset.id}),'join-new':()=>go('join',{joining:null}),'approve-referral':e=>approveReferral(e.dataset.id),'edit-profile':()=>openModal('profile'),'reset-demo':()=>openModal('reset'),'confirm-reset':e=>restartDemo(e.dataset.start)
};
function dismissAddressListOutside(event) {
    const field = $('#address');
    if (field && !event.target.closest('.delivery-address-combobox')) closeDeliveryAddressList(field);
}
document.addEventListener('pointerdown', dismissAddressListOutside);
document.addEventListener('focusin', dismissAddressListOutside);
document.addEventListener('click',e=>{if(!e.target.closest('.map-canvas,.map-rich-preview'))closeMapPreview();const b=e.target.closest('[data-action]');if(b){if(b.disabled)return;e.preventDefault();e.stopPropagation();actions[b.dataset.action]?.(b);return}if(e.target.classList.contains('modal-backdrop'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.modal){e.preventDefault();closeModal();return}if(e.key==='Escape'&&(ui.selected||ui.homeSelected)){e.preventDefault();closeMapPreview(true);return}if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role="button"][data-action]')){e.preventDefault();actions[e.target.dataset.action]?.(e.target)}if(e.key==='Tab'&&ui.modal){const focusables=[...modalRoot.querySelectorAll('button:not(:disabled),input,select,textarea,a[href],[tabindex="0"]')];const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});
document.addEventListener('input',e=>{if(e.target.closest('#store-filter-form'))updateFilterPreview();if(e.target.id==='shop-search'){const el=e.target,pos=el.selectionStart;ui.query=el.value;render();const next=$('#shop-search');next.focus();try{next.setSelectionRange(pos,pos)}catch{}}});
document.addEventListener('change',e=>{if(e.target.closest('#store-filter-form'))updateFilterPreview();if(e.target.id==='sort-shops'){ui.sort=e.target.value;render()}if(e.target.id==='merchant-shop'){ui.merchantId=e.target.value;render()}});
modalRoot.addEventListener('change', event => {
    const option = event.target;
    if (!option.matches('input[name="product-variant"]:checked')) return;
    const p = product(ui.product);
    if (!p || !Object.hasOwn(p.variants, option.value)) return;
    ui.variant = option.value;
    updateProductSelection(p);
});
document.addEventListener('submit',e=>{const f=e.target;if(!['signup-form','location-form','referral-form','join-form','profile-form','store-details-form','product-edit-form','store-filter-form'].includes(f.id))return;e.preventDefault();if(!f.reportValidity())return;const d=Object.fromEntries(new FormData(f));if(f.id==='store-filter-form'){const filters=readFilterForm();Object.assign(ui,filters,{filtersOpen:false,filterDraft:null,selected:null,homeSelected:false});render();return;}if(f.id==='signup-form'){state.user.name=d.name.trim();state.user.email=d.email.trim();state.role='buyer';save();ui.authStep=1;render();window.scrollTo(0,0)}if(f.id==='location-form'){
    const field = $('#address', f);
    const result = updateDeliveryAddress(field, true);
    if (result.error) { field.focus(); return; }
    Object.assign(state.user, result);
    startLoading();
}if(f.id==='referral-form'){state.referrals.unshift({id:'REF-'+String(state.referrals.length+1).padStart(3,'0'),name:d.name.trim(),address:d.address.trim(),category:d.category,story:d.story.trim(),status:'submitted',credited:false});save();render();toast('A good introduction. Your demo suggestion is saved.')}
if(f.id==='join-form'&&!d.referralId){const id='owned-'+(state.ownedStores.length+1);state.ownedStores.push({id,name:d.name.trim(),address:d.address.trim(),category:d.category,mission:d.mission.trim(),description:d.mission.trim(),tag:d.category==='fashion'?'Neighborhood clothing':'Neighborhood care',lat:40.7258,lng:-73.9832,image:d.category==='fashion'?'assets/clothing.jpg':'assets/care.jpg',demoScore:85,scores:[87,83,86,84],website:null,maps_url:null,demoOrigin:'owner',reviewStatus:'pending',reasons:[{label:'A new local connection',detail:'A sample storefront created by its demo owner.'},{label:'A mission to share',detail:d.mission.trim()},{label:'Part of the neighborhood',detail:'An illustrative application awaiting simulated internal review.'}]});state.primaryStoreId=id;save();go('merchant',{merchantId:id,merchantTab:'details'});toast('Your store profile is saved. You can manage it while review is pending.');return;}
if(f.id==='join-form'){let r=state.referrals.find(x=>x.id===d.referralId);if(!r){r={id:'REF-'+String(state.referrals.length+1).padStart(3,'0'),name:d.name.trim(),address:d.address.trim(),category:d.category,story:d.mission.trim(),credited:false};state.referrals.unshift(r)}if(r.status==='approved'){toast('This shop has already joined the demo.');return}Object.assign(r,{name:d.name.trim(),address:d.address.trim(),category:d.category,mission:d.mission.trim(),status:'pending'});save();go('referrals');toast('Application saved. It is ready for a simulated internal review.')}
if(f.id==='store-details-form'){state.storeOverrides[d.storeId]={...state.storeOverrides[d.storeId],name:d.name.trim(),tag:d.tag.trim(),description:d.description.trim(),mission:d.mission.trim(),address:d.address.trim(),hours:d.hours.trim(),contactEmail:d.contactEmail.trim(),image:d.image,mockEdited:true};save();render();toast('Your demo storefront is updated.');}
if(f.id==='product-edit-form'){state.productOverrides[d.productId]={...state.productOverrides[d.productId],name:d.name.trim(),price:Math.round(Number(d.price)*100),inventory:Math.max(0,Math.floor(Number(d.inventory))),listed:d.listed==='on'};save();ui.modal=null;render();toast('Product updated in your demo shop.');}
if(f.id==='profile-form'){
    const address = d.address.trim();
    if (address !== state.user.address) {
        const result = window.LOCALIZER_DELIVERY_ADDRESS.check(address);
        if (result.address) Object.assign(state.user, result);
        else {
            state.user.address = address;
            delete state.user.location;
        }
    }
    Object.assign(state.user, {name:d.name.trim(), email:d.email.trim()});
    save();ui.modal=null;render();toast('Your demo details are updated.');
}
});
render();
})();
