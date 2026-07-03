const hotels=[
    {id:1,name:"Ocean Breeze Villa",location:"Galle",price:120,rating:4.9,reviews:128,type:"luxury",img:"luxury-villa-galle-sl",desc:"Beachfront villa with panoramic ocean views and private pool.",amenities:["wifi","waves","utensils"]},
    {id:2,name:"Misty Mountain Lodge",location:"Ella",price:85,rating:4.8,reviews:94,type:"boutique",img:"mountain-cabin-ella-sl",desc:"Hillside retreat with stunning views of Ella Rock.",amenities:["wifi","mountain","coffee"]},
    {id:3,name:"The Grand Kandyan",location:"Kandy",price:200,rating:4.7,reviews:215,type:"luxury",img:"colonial-hotel-kandy-sl",desc:"Colonial elegance meets modern luxury.",amenities:["wifi","utensils","sparkles"]},
    {id:4,name:"Coconut Cabana",location:"Mirissa",price:45,rating:4.5,reviews:67,type:"budget",img:"beach-hut-mirissa-sl2",desc:"Chill beach hut steps from the surf.",amenities:["wifi","waves"]},
    {id:5,name:"Tea Valley Eco Lodge",location:"Nuwara Eliya",price:95,rating:4.8,reviews:83,type:"eco",img:"eco-lodge-tea-nw",desc:"Sustainable stay surrounded by tea plantations.",amenities:["wifi","leaf","mountain"]},
    {id:6,name:"Sigiriya Retreat",location:"Sigiriya",price:110,rating:4.6,reviews:156,type:"boutique",img:"sigiriya-retreat-lk2",desc:"Boutique stay with views of Lion Rock.",amenities:["wifi","mountain","utensils"]},
    {id:7,name:"Colombo City Suites",location:"Colombo",price:75,rating:4.4,reviews:201,type:"budget",img:"colombo-apt-modern",desc:"Modern suites in the business district.",amenities:["wifi","tv","coffee"]},
    {id:8,name:"Bentota Beach House",location:"Bentota",price:160,rating:4.9,reviews:47,type:"villa",img:"bentota-beach-luxury",desc:"Luxury beachfront house with infinity pool.",amenities:["wifi","waves","utensils","sparkles"]},
    {id:9,name:"Trinco Bay Resort",location:"Trincomalee",price:130,rating:4.7,reviews:89,type:"luxury",img:"trinco-resort-east",desc:"Secluded resort on the pristine east coast.",amenities:["wifi","waves","utensils"]},
    {id:10,name:"Jungle Treehouse",location:"Ella",price:65,rating:4.6,reviews:112,type:"eco",img:"jungle-treehouse-lk2",desc:"Unique treehouse surrounded by tropical jungle.",amenities:["wifi","tree-pine","mountain"]},
    {id:11,name:"Fort Heritage Inn",location:"Galle",price:55,rating:4.5,reviews:76,type:"boutique",img:"galle-fort-heritage",desc:"Charming inn inside historic Galle Fort.",amenities:["wifi","landmark","coffee"]},
    {id:12,name:"Palm Cove Villa",location:"Bentota",price:250,rating:5.0,reviews:32,type:"villa",img:"palm-cove-luxury",desc:"Ultra-luxury private villa with butler service.",amenities:["wifi","waves","sparkles","utensils"]},
];
const destinations=[
    {name:"Colombo",tag:"Capital City",properties:340,img:"colombo-skyline-sl"},{name:"Kandy",tag:"Cultural Hub",properties:220,img:"kandy-temple-sl2"},
    {name:"Galle",tag:"Heritage Coast",properties:185,img:"galle-fort-sl2"},{name:"Ella",tag:"Highlands",properties:95,img:"ella-peak-sl"},
    {name:"Mirissa",tag:"Surf & Whales",properties:120,img:"mirissa-beach-sl"},{name:"Sigiriya",tag:"Ancient Wonder",properties:75,img:"sigiriya-rock-sl2"},
    {name:"Nuwara Eliya",tag:"Little England",properties:110,img:"nuwara-eliya-green"},{name:"Trincomalee",tag:"East Coast",properties:90,img:"trinco-bay-sl"},
    {name:"Bentota",tag:"Beach Resort",properties:145,img:"bentota-palm-sl"},
];
const experiences=[
    {name:"Yala Safari Adventure",tag:"Wildlife",tagCls:"emerald",icon:"trees",price:65,duration:"6 hours",img:"safari-yala-sl2",desc:"Spot leopards, elephants, and exotic birds in Yala National Park.",badge:"Popular",badgeCls:"bg-yellow-500 text-black"},
    {name:"Mirissa Whale Watching",tag:"Ocean",tagCls:"blue",icon:"waves",price:55,duration:"4 hours",img:"whale-mirissa-sl",desc:"Witness blue whales and dolphins on a sunrise boat tour.",badge:null},
    {name:"Ceylon Tea Trail Experience",tag:"Heritage",tagCls:"green",icon:"leaf",price:45,duration:"5 hours",img:"tea-trail-sl",desc:"Walk through tea fields, visit a factory, taste the finest Ceylon tea.",badge:null},
    {name:"Sigiriya Sunrise Hike",tag:"Adventure",tagCls:"orange",icon:"mountain",price:35,duration:"3 hours",img:"sigiriya-sunrise-sl",desc:"Climb the iconic Lion Rock at dawn for breathtaking views.",badge:"Must Do",badgeCls:"bg-emerald-600 text-white"},
];
const testimonials=[
    {name:"Sarah & Emma",place:"London, UK",init:"SE",text:"LankaStay made our honeymoon magical. The Galle villa was beyond our dreams!",rating:5},
    {name:"Marco K.",place:"Berlin, Germany",init:"MK",text:"Whale watching in Mirissa was the highlight. Booking was seamless!",rating:5},
    {name:"Aiko T.",place:"Tokyo, Japan",init:"AT",text:"From Kandy to Ella, every stay was perfect. Local tips gave us insider access.",rating:4},
];

let curFilter='all',curSort='recommended';
let wishlist=JSON.parse(localStorage.getItem('lk_wish')||'[]');
let curTheme=localStorage.getItem('lk_theme')||'dark';
let videoMuted=true;

function applyTheme(t){document.body.className=t;curTheme=t;localStorage.setItem('lk_theme',t);}
function toggleTheme(){applyTheme(curTheme==='dark'?'light':'dark');}

const heroVid=document.getElementById('heroVideo');
function togglePlayPause(){if(!heroVid)return; if(heroVid.paused){heroVid.play();document.getElementById('playPauseIcon').setAttribute('data-lucide','pause');}else{heroVid.pause();document.getElementById('playPauseIcon').setAttribute('data-lucide','play');} lucide.createIcons();}
function toggleMute(){if(!heroVid)return; videoMuted=!videoMuted; heroVid.muted=videoMuted; const el=document.getElementById('muteIcon'); if(el){el.setAttribute('data-lucide', videoMuted ? 'volume-x' : 'volume-2'); lucide.createIcons();}}
function seekVideo(e){if(!heroVid||!heroVid.duration)return; const bar=document.getElementById('videoProgressBar'); const rect=bar.getBoundingClientRect(); heroVid.currentTime=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width))*heroVid.duration;}
function updateVideoProgress(){if(!heroVid||!heroVid.duration)return; document.getElementById('videoProgress').style.width=(heroVid.currentTime/heroVid.duration)*100+'%';}
heroVid?.addEventListener('timeupdate',updateVideoProgress);

function switchTab(name){
    document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
    const el=document.getElementById('tab-'+name); if(el) el.classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
    document.querySelectorAll(`.nav-link[data-tab="${name}"]`).forEach(l=>l.classList.add('active'));
    document.querySelectorAll('.bnav').forEach(b=>{b.style.color='';});
    document.querySelectorAll(`.bnav[data-tab="${name}"]`).forEach(b=>{b.style.color='#059669';});
    window.scrollTo({top:0,behavior:'smooth'});
    setTimeout(()=>{lucide.createIcons();renderTab(name);},60);
}
function renderTab(t){
    if(t==='home')renderFeatured();
    if(t==='destinations')renderDestinations();
    if(t==='hotels')renderHotels();
    if(t==='booking')updateSummary();
    if(t==='experiences'){renderExperiences();renderTestimonials();}
}

function hCard(h){
    const w=wishlist.includes(h.id);
    return `<div class="hotel-card card-surface rounded-xl overflow-hidden cursor-pointer">
            <div class="relative h-44 sm:h-52 overflow-hidden">
                <img src="https://picsum.photos/seed/${h.img}/600/400.jpg" alt="${h.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy">
                <div class="absolute top-2.5 left-2.5 price-tag px-2.5 py-1 rounded-full text-[11px] font-semibold text-white">$${h.price}/night</div>
                <div class="absolute top-2.5 right-10 px-2 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider overlay-btn backdrop-blur-sm">${h.type}</div>
                <button onclick="event.stopPropagation();toggleWish(${h.id})" class="absolute top-2.5 right-2.5 w-7 h-7 rounded-full overlay-btn backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform">
                    <i data-lucide="heart" class="w-3.5 h-3.5 ${w?'text-red-500 fill-red-500':'t-sub'}"></i>
                </button>
            </div>
            <div class="p-4" onclick="bookHotel(${h.id})">
                <div class="flex items-center gap-1.5 mb-1.5"><i data-lucide="map-pin" class="w-3 h-3 text-emerald-600"></i><span class="text-[11px] t-sub">${h.location}</span></div>
                <h3 class="text-sm sm:text-base font-medium mb-1 t-main">${h.name}</h3>
                <p class="text-xs t-sub mb-2.5 line-clamp-2">${h.desc}</p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-1"><i data-lucide="star" class="w-3.5 h-3.5 star-filled"></i><span class="text-sm font-medium t-main">${h.rating}</span><span class="text-[10px] t-sub">(${h.reviews})</span></div>
                    <div class="flex items-center gap-1">${h.amenities.slice(0,3).map(a=>`<span class="w-5 h-5 rounded chip flex items-center justify-center"><i data-lucide="${a}" class="w-2.5 h-2.5 t-sub"></i></span>`).join('')}</div>
                </div>
            </div></div>`;
}

function renderFeatured(){const g=document.getElementById('featuredGrid'); if(!g) return; g.innerHTML=hotels.slice(0,3).map(h=>hCard(h)).join(''); lucide.createIcons();}
function renderDestinations(){const g=document.getElementById('destinationsGrid'); if(!g) return; g.innerHTML=destinations.map(d=>`<div class="destination-card group cursor-pointer relative rounded-xl overflow-hidden h-48 sm:h-56 md:h-80" onclick="selectDest('${d.name}')"><img src="https://picsum.photos/seed/${d.img}/600/500.jpg" alt="${d.name}" class="dest-img absolute inset-0 w-full h-full object-cover transition-transform duration-700" loading="lazy"><div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div><div class="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6"><div class="flex items-center gap-1.5 mb-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span class="text-[9px] sm:text-[10px] text-emerald-300 uppercase tracking-wider">${d.tag}</span></div><h3 class="font-display text-base sm:text-xl md:text-2xl font-semibold text-white">${d.name}</h3><p class="text-[10px] sm:text-xs text-zinc-300">${d.properties}+ properties</p></div></div>`).join('');}

function renderHotels(){
    let f=curFilter==='all'?[...hotels]:hotels.filter(h=>h.type===curFilter);
    const s=(document.getElementById('hotelSearch')?.value||'').toLowerCase().trim();
    if(s) f=f.filter(h=>h.name.toLowerCase().includes(s)||h.location.toLowerCase().includes(s));
    if(curSort==='price-low') f.sort((a,b)=>a.price-b.price);
    else if(curSort==='price-high') f.sort((a,b)=>b.price-a.price);
    else if(curSort==='rating') f.sort((a,b)=>b.rating-a.rating);
    const g=document.getElementById('hotelGrid'); if(!g) return;
    g.innerHTML=f.length?f.map(h=>hCard(h)).join(''):`<div class="col-span-full text-center py-16"><i data-lucide="search-x" class="w-12 h-12 mx-auto mb-3 t-muted opacity-40"></i><p class="t-sub">No hotels found.</p></div>`;
    document.getElementById('hotelCount').textContent=`${f.length} hotel${f.length!==1?'s':''} found`;
    lucide.createIcons(); updateFilterUI(); updateSortUI();
}

function renderExperiences(){const g=document.getElementById('experiencesGrid'); if(!g) return; g.innerHTML=experiences.map(e=>`<div class="card-surface rounded-2xl overflow-hidden group cursor-pointer hover:border-emerald-500/20 transition-all"><div class="relative h-44 sm:h-56 overflow-hidden"><img src="https://picsum.photos/seed/${e.img}/800/400.jpg" alt="${e.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy">${e.badge?`<div class="absolute top-3 right-3 ${e.badgeCls} px-2.5 py-1 rounded-full text-[10px] font-semibold">${e.badge}</div>`:''}</div><div class="p-4 sm:p-6"><div class="flex items-center gap-1.5 mb-2"><i data-lucide="${e.icon}" class="w-4 h-4 text-emerald-600"></i><span class="tag-${e.tagCls} text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-medium">${e.tag}</span></div><h3 class="font-display text-lg sm:text-xl font-semibold mb-2 t-main">${e.name}</h3><p class="text-xs sm:text-sm t-sub mb-3">${e.desc}</p><div class="flex items-center justify-between"><span class="text-base sm:text-lg font-semibold text-emerald-600">$${e.price} <span class="text-[10px] t-sub font-normal">/ person</span></span><span class="text-[10px] sm:text-xs t-sub flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i>${e.duration}</span></div></div></div>`).join(''); lucide.createIcons();}

function renderTestimonials(){const g=document.getElementById('testimonialsGrid'); if(!g) return; g.innerHTML=testimonials.map(t=>`<div class="card-surface rounded-xl p-5"><div class="flex items-center gap-0.5 mb-3">${Array(5).fill(0).map((_,i)=>`<i data-lucide="star" class="w-3.5 h-3.5 ${i<t.rating?'star-filled':'star-empty'}"></i>`).join('')}</div><p class="text-sm t-sub mb-4 italic">"${t.text}"</p><div class="flex items-center gap-2.5"><div class="w-9 h-9 rounded-full avatar-bg flex items-center justify-center text-xs font-semibold text-emerald-600">${t.init}</div><div><p class="text-sm font-medium t-main">${t.name}</p><p class="text-[10px] t-sub">${t.place}</p></div></div></div>`).join(''); lucide.createIcons();}

function setFilter(f){curFilter=f;renderHotels();}
function setSort(s){curSort=s;renderHotels();}
function updateFilterUI(){document.querySelectorAll('.hfilter').forEach(b=>{if(b.dataset.f===curFilter){b.className='hfilter flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-emerald-500/10 text-emerald-600 border border-emerald-500/15';}else{b.className='hfilter flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all t-sub border border-transparent hover-surface';}});}
function updateSortUI(){document.querySelectorAll('.sbtn').forEach(b=>{if(b.dataset.s===curSort){b.className='sbtn text-xs px-2 py-1 rounded transition-colors bg-emerald-500/10 text-emerald-600';}else{b.className='sbtn text-xs px-2 py-1 rounded transition-colors t-sub hover:text-emerald-600';}});}

function toggleWish(id){const i=wishlist.indexOf(id); if(i>-1){wishlist.splice(i,1); showToast('Removed','Removed from wishlist');} else {wishlist.push(id); showToast('Saved! ❤️','Added to your wishlist');}
    localStorage.setItem('lk_wish',JSON.stringify(wishlist)); updateWishCount(); const a=document.querySelector('.tab-content.active');
    if(a?.id==='tab-hotels') renderHotels(); else if(a?.id==='tab-home') renderFeatured();
}
function updateWishCount(){const c=wishlist.length; ['wishlistCount','wishlistCountMobile'].forEach(id=>{const el=document.getElementById(id); if(el){el.textContent=c;el.classList.toggle('hidden',c===0);}});}
function showWishlist(){const m=document.getElementById('wishlistModal'), c=document.getElementById('wishlistContent'); if(!wishlist.length){c.innerHTML=`<div class="text-center py-8"><i data-lucide="heart" class="w-10 h-10 mx-auto mb-3 t-muted opacity-30"></i><p class="t-sub text-sm">Your wishlist is empty</p></div>`;} else {const items=hotels.filter(h=>wishlist.includes(h.id)); c.innerHTML=items.map(h=>`<div class="flex items-center gap-3 py-3 divider border-b last:border-0"><img src="https://picsum.photos/seed/${h.img}/200/200.jpg" class="w-14 h-14 rounded-lg object-cover flex-shrink-0" loading="lazy"><div class="flex-1 min-w-0"><p class="text-sm font-medium t-main truncate">${h.name}</p><p class="text-xs t-sub">${h.location} · $${h.price}/night</p></div><div class="flex items-center gap-2 flex-shrink-0"><button onclick="bookHotel(${h.id});closeWishlist()" class="text-xs text-emerald-600 hover:text-emerald-500 font-medium">Book</button><button onclick="toggleWish(${h.id});showWishlist()" class="p-1 rounded hover-surface"><i data-lucide="x" class="w-3.5 h-3.5 t-sub"></i></button></div></div>`).join('');}
    m.classList.remove('hidden'); m.classList.add('flex'); lucide.createIcons();
}
function closeWishlist(){const m=document.getElementById('wishlistModal'); m.classList.add('hidden'); m.classList.remove('flex');}
document.getElementById('wishlistModal')?.addEventListener('click',closeWishlist);

const roomPrices={standard:60,deluxe:115,suite:225,villa:350};
function bookHotel(id){const h=hotels.find(x=>x.id===id); if(!h) return; document.getElementById('bookingDestination').value=h.location; const rt=h.type==='luxury'||h.type==='villa'?'suite':h.type==='budget'?'standard':'deluxe'; document.querySelector(`input[name="roomType"][value="${rt}"]`).checked=true; switchTab('booking'); showToast(h.name,`Booking for ${h.location}`);}
function selectDest(n){document.getElementById('bookingDestination').value=n; switchTab('booking'); showToast(`${n} Selected`,`Stays in ${n}`);}
function updateSummary(){const ci=document.getElementById('bookingCheckIn')?.value, co=document.getElementById('bookingCheckOut')?.value; const rt=document.querySelector('input[name="roomType"]:checked')?.value||'standard'; const g=document.getElementById('bookingGuests')?.value||'2 Guests'; let n=1; if(ci&&co) n=Math.max(1,Math.ceil((new Date(co)-new Date(ci))/864e5)); const p=roomPrices[rt]||60,tot=(p*n)+12; document.getElementById('summaryRoom').textContent=`$${p.toFixed(2)}`; document.getElementById('summaryNights').textContent=n; document.getElementById('summaryGuests').textContent=g.replace(' Guests','').replace(' Guest',''); document.getElementById('summaryTotal').textContent=`$${tot.toFixed(2)}`;}
function handleBooking(e){e.preventDefault(); const btn=document.getElementById('bookBtn'); btn.innerHTML='<svg class="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25"></circle><path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" class="opacity-75"></path></svg> Processing...'; btn.disabled=true; setTimeout(()=>{showToast('Booking Confirmed! 🎉','Check your email for details.'); e.target.reset(); btn.innerHTML='<i data-lucide="check-circle" class="w-4 h-4"></i> Confirm Reservation'; btn.disabled=false; lucide.createIcons(); updateSummary();},2000);}
function handleContact(e){e.preventDefault(); showToast('Message Sent! ✉️','We\'ll respond within 24 hours.'); e.target.reset();}
function handleNewsletter(e){e.preventDefault(); showToast('Subscribed! 📬','Latest deals on the way.'); e.target.reset();}
function quickSearch(){const d=document.getElementById('heroDestination').value; if(d) document.getElementById('bookingDestination').value=d; switchTab('booking'); showToast('Searching...', d?`Finding stays in ${d}`:'Finding your perfect stay');}

function toggleMobileMenu(){document.getElementById('mobileMenu').classList.toggle('open'); document.getElementById('mobileOverlay').classList.toggle('hidden');}

let toastTO;
function showToast(t,m){const el=document.getElementById('toast'); document.getElementById('toastTitle').textContent=t; document.getElementById('toastMessage').textContent=m; el.classList.add('show'); clearTimeout(toastTO); toastTO=setTimeout(()=>el.classList.remove('show'),3500);}

document.addEventListener('change',function(e){if(['bookingCheckIn','bookingCheckOut','bookingGuests'].includes(e.target.id)||e.target.name==='roomType') updateSummary();});

function init(){
    applyTheme(curTheme);
    const today=new Date(), tom=new Date(today), nw=new Date(today);
    tom.setDate(today.getDate()+1);
    nw.setDate(today.getDate()+7);
    const f=d=>d.toISOString().split('T')[0];
    const hci=document.getElementById('heroCheckIn'), bci=document.getElementById('bookingCheckIn'), bco=document.getElementById('bookingCheckOut');
    if(hci) hci.min=f(today);
    if(bci){ bci.min=f(today); bci.value=f(tom); }
    if(bco){ bco.min=f(tom); bco.value=f(nw); }
    renderFeatured(); updateWishCount(); updateSummary();
    document.querySelectorAll('.bnav').forEach(b=>{ if(b.dataset.tab==='home') b.style.color='#059669'; });
    lucide.createIcons();
    heroVid?.play().catch(()=>{});
}
init();
