/* ------------------------------------------------------------------
   DATA — replace with your API / own photography
------------------------------------------------------------------ */
const MEGA_URL=['/service-roro','/service-container-shipping','/service-consolidated-container','/service-inland-shipping','/service-container-transportation','/service-customs-broker','/service-heavy-equipment','/service-dismantling'];
const IMG=f=>`assets/media/${f}`;
const SERVICES=[
  {t:'RORO',code:'SVC-01 · RORO',icon:'ship',a:'a-bob',img:'svc-roro.jpg',d:'Roll-on/roll-off shipping: your vehicle is driven onto a specialised car carrier and secured for the ocean crossing.'},
  {t:'Container Shipping',code:'SVC-02 · FCL',icon:'container',a:'a-pop',img:'svc-container.jpg',d:'Full 20\' and 40\' containers through our partnerships with major ocean carriers.'},
  {t:'Consolidated Container',code:'SVC-03 · LTL',icon:'boxes',a:'a-pop',img:'svc-consolidated.jpg',d:'Share a container with other cargo and pay only for the space your vehicle uses.'},
  {t:'Inland Shipping',code:'SVC-04 · INLAND',icon:'truck',a:'a-drive',img:'svc-inland.jpg',d:'Auction pickups and car-hauler transport through an expanding U.S. carrier network.'},
  {t:'Container Transportation',code:'SVC-05 · DRAYAGE',icon:'route',a:'a-pulse',img:'svc-drayage.jpg',d:'Trucking service moving containers between warehouses, yards and the port.'},
  {t:'Customs Broker',code:'SVC-06 · CUSTOMS',icon:'file-check-2',a:'a-pop',img:'svc-customs.jpg',d:'Compliance and clearance: export filings, titles and destination paperwork handled for you.'},
  {t:'Heavy Equipment',code:'SVC-07 · HEAVY',icon:'tractor',a:'a-drive',img:'svc-heavy.jpg',d:'Generators, bulldozers, tractors, front-end loaders and telehandlers shipped worldwide.'},
  {t:'Dismantling Services',code:'SVC-08 · PARTS',icon:'wrench',a:'a-tilt',img:'svc-dismantling.jpg',d:'Professional vehicle dismantling for parts shipments.'}
];
const COUNTRIES=["Nigeria","United States","United Kingdom","Canada","Ghana","Benin","Togo","Cameroon","Senegal","Germany","Netherlands","Belgium","United Arab Emirates","South Africa","Kenya","France","Spain","Italy","Ireland","Turkey"];
const BRANDS=["Audi","BMW","Cadillac","Chevrolet","Dodge","Fiat","Ford","GMC","Honda","Hyundai","Infiniti","Jaguar","Jeep","Kia","Land Rover","Lexus","Mazda","Mercedes","Mini Cooper","Mitsubishi","Nissan","Porsche","Subaru","Toyota","Volkswagen","Volvo","Maserati","Alfa Romeo"];
function galleryFile(path){const root=((document.getElementById("ring")||{}).dataset.mediaBase||"").replace(/\/+$/,"");const file=String(path||"").replace(/^\/+/,"");return root?root+"/"+file:file}
const PARTNERS=["cosco.png","msc.jpg","cma-cgm.png","grimaldi.png","hapag-lloyd.jpg","sallaum.png","maersk.png","hoegh.jpg","one.jpg","evergreen.jpg"].map(f=>"assets/media/partners/"+f);
const ROUTES=[["LAGOS NG","NGLOS","AIR & OCEAN"],["HOUSTON US","USHOU","EXPORT / IMPORT"],["LONDON UK","GBLON","DOOR-TO-DOOR"],["PICKERING CA","CAYYZ","AIR & SEA"],["ABUJA NG","NGABV","EXPRESS CARGO"],["TEMA GH","GHTEM","RORO"],["COTONOU BJ","BJCOO","CONTAINER"],["ROTTERDAM NL","NLRTM","EUROPE HUB"]];
const P={LOS:[3.39,6.45],ABV:[7.49,9.06],HOU:[-95.36,29.76],LON:[-0.12,51.51],YYZ:[-79.09,43.84],JAX:[-81.66,30.33],RTM:[4.48,51.92],DXB:[55.27,25.2]};
const CARRIERS=[
  ['COSCO Shipping','Container line','cosco.png'],['MSC','Container line','msc.jpg'],
  ['CMA CGM','Container line','cma-cgm.png'],['Grimaldi Lines','RORO line','grimaldi.png'],
  ['Hapag-Lloyd','Container line','hapag-lloyd.jpg'],['Sallaum Lines','RORO line','sallaum.png'],
  ['Maersk','Container line','maersk.png'],['Höegh Autoliners','RORO line','hoegh.jpg'],
  ['Ocean Network Express','Container line','one.jpg'],['Evergreen','Container line','evergreen.jpg'],
  ['LGL','Ocean carrier','lgl.jpg'],['Turkon Line','Container line','turkon.png']
];
const LAND_URL="assets/data/land-110m.json";

/* ------------------------------------------------------------------
   Build dynamic markup, then render icons
------------------------------------------------------------------ */
const opt=(v,l=v)=>`<option value="${v}">${l}</option>`;
const yrEl=document.getElementById('yr');if(yrEl)yrEl.textContent=new Date().getFullYear();
const accEl=document.getElementById('acc');
if(accEl&&!accEl.querySelector('.acc-it'))accEl.innerHTML=SERVICES.map((s,i)=>`
  <div class="acc-it${i?'':' on'}" role="button" tabindex="0" aria-expanded="${!i}" aria-label="${s.t}">
    <img src="${IMG(s.img)}" alt="${s.t}" loading="lazy">
    <span class="c c1"></span><span class="c c2"></span><span class="c c3"></span><span class="c c4"></span>
    <span class="acc-prog"><i></i></span>
    <span class="acc-ic"><i data-lucide="${s.icon}" class="${s.a}"></i></span>
    <span class="acc-v">${s.t}</span>
    <div class="acc-body"><span class="mono">${s.code}</span><h3>${s.t}</h3><p>${s.d}</p><a href="${MEGA_URL[i]}" class="more">Learn more <i data-lucide="arrow-up-right"></i></a></div>
  </div>`).join('');
if(window.lucide) lucide.createIcons();

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Carriers: 3D ring carousel (CSS 3D, works with any image host) ---------- */
(function(){const ring=document.getElementById('ring'),stage=document.getElementById('ringStage');if(!ring||!stage)return;
  let list=CARRIERS.map(([n,t,f])=>({name:n,type:t,src:"assets/media/partners/"+f,href:''}));
  if(ring.dataset.partners){try{const parsed=JSON.parse(ring.dataset.partners);if(Array.isArray(parsed)&&parsed.length)list=parsed.map(p=>({name:'',type:'',src:p.image||'',href:p.link||''}))}catch(e){}}
  const N=list.length;if(!N)return;const STEP=360/N;
  const esc=t=>String(t||'').replace(/[\u0300-\u036f]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cw=()=>innerWidth<700?200:260,RADIUS=()=>Math.round((cw()/2)/Math.tan(Math.PI/Math.max(N,2)))+40;
  ring.innerHTML=list.map(c=>{const img=`<img src="${esc(c.src)}" alt="Partner logo" loading="lazy" decoding="async" draggable="false" onerror="this.outerHTML='<span class=&quot;fallback&quot;>Partner</span>'">`;const media=c.href?`<a href="${esc(c.href)}" target="_blank" rel="noopener">${img}</a>`:img;return `<div class="rcard"><div class="lg">${media}</div><div class="nm">${esc(c.name)}</div></div>`}).join('');
  const cards=[...ring.children];let ang=0,tgt=0,auto=true,last=-1;
  const place=()=>{const R=RADIUS();cards.forEach((c,i)=>c.style.transform=`rotateY(${i*STEP}deg) translateZ(${R}px)`);ring.style.transform=`translateZ(${-R}px)`};place();addEventListener('resize',place);
  const nmEl=document.getElementById('ringName'),tyEl=document.getElementById('ringType');
  function frame(){ang+=(tgt-ang)*.08;if(auto&&!reduce)tgt-=.06;const R=RADIUS();ring.style.transform=`translateZ(${-R}px) rotateY(${ang}deg)`;
    const front=((Math.round(-ang/STEP)%N)+N)%N;if(front!==last){last=front;cards.forEach((c,i)=>{c.classList.toggle('front',i===front)});if(nmEl)nmEl.textContent=list[front].name||'';if(tyEl)tyEl.textContent=list[front].type||''}
    cards.forEach((c,i)=>{let d=((i*STEP+ang)%360+360)%360;if(d>180)d=360-d;c.style.opacity=(1-d/180*.75).toFixed(2)});requestAnimationFrame(frame)}
  frame();
  const snap=d=>{auto=false;tgt=Math.round(tgt/STEP)*STEP+d*STEP;clearTimeout(snap.t);snap.t=setTimeout(()=>auto=true,5000)};
  document.getElementById('ringNext').onclick=()=>snap(-1);document.getElementById('ringPrev').onclick=()=>snap(1);
  let down=false,sx=0;stage.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;auto=false;stage.classList.add('drag');stage.setPointerCapture(e.pointerId)});
  stage.addEventListener('pointermove',e=>{if(!down)return;tgt+=(e.clientX-sx)*.25;sx=e.clientX});
  const up=()=>{if(!down)return;down=false;stage.classList.remove('drag');snap(0)};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  stage.addEventListener('mouseenter',()=>auto=false);stage.addEventListener('mouseleave',()=>{if(!down)auto=true});
})();


(function(){let h='';for(let a=0;a<360;a+=5){const big=a%30===0,r1=big?186:192,r2=200,rad=a*Math.PI/180;h+=`<line class="tk${big?' big':''}" x1="${Math.sin(rad)*r1}" y1="${-Math.cos(rad)*r1}" x2="${Math.sin(rad)*r2}" y2="${-Math.cos(rad)*r2}"/>`}document.getElementById('ticks').innerHTML=h})();
const splitWords=el=>{el.innerHTML=el.textContent.split(/(\s+)/).map(w=>/^\s+$/.test(w)?w:`<span class="w">${w}</span>`).join('')};
document.querySelectorAll('.v-item p').forEach(splitWords);

/* Tabs */
const segBtns=[...document.querySelectorAll('#seg button')],ink=document.getElementById('segInk');
const moveInk=b=>{ink.style.left=b.offsetLeft+'px';ink.style.top=b.offsetTop+'px';ink.style.width=b.offsetWidth+'px';ink.style.height=b.offsetHeight+'px'};
function tabs(list,onSel){list.forEach(b=>b.addEventListener('click',()=>{list.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
  onSel&&onSel(b);if(window.gsap&&!reduce)gsap.from('#'+b.getAttribute('aria-controls')+' > *',{y:14,opacity:0,stagger:.06,duration:.5,ease:'power3.out'})}))}
tabs(segBtns,moveInk);
moveInk(segBtns[0]);addEventListener('resize',()=>moveInk(document.querySelector('#seg [aria-selected="true"]')));

/* ---------- Header: services mega menu + sliding pill ---------- */
const MEGA=[['RORO','Driven on board a car carrier','ship','a-bob'],['Container shipping','Full 20\' and 40\' containers','container','a-pop'],
  ['Consolidated container','Share a box, pay for your space','boxes','a-pop'],['Inland shipping','Auction pickup to the port','truck','a-drive'],
  ['Container transport','Yards, warehouses and terminals','route','a-pulse'],['Customs broker','Title checks and export filing','file-check-2','a-pop'],
  ['Heavy equipment','Loaders, dozers, generators','tractor','a-drive'],['Dismantling','Parts packed and shipped','wrench','a-tilt']];
if(!document.querySelector('#megaGrid .mi'))document.getElementById('megaGrid').insertAdjacentHTML('beforeend',MEGA.map(([t,d,ic,a],i)=>`<a class="mi" href="${MEGA_URL[i]}"><span class="ic"><i data-lucide="${ic}" class="${a}"></i></span><span><b>${t}</b><small>${d}</small></span></a>`).join(''));
if(!document.querySelector('#drawerSvcs a'))document.getElementById('drawerSvcs').innerHTML=MEGA.map(([t],i)=>`<a href="${MEGA_URL[i]}">${t}</a>`).join('')+'<a href="/services">All Services</a>';
(function(){const hdr=document.getElementById('hdr'),ul=document.getElementById('navList'),pill=document.getElementById('navPill'),btn=document.getElementById('megaBtn');
  const items=[...ul.querySelectorAll('a,button')],cur=ul.querySelector('[aria-current="page"]');let hot=null;
  const moveTo=el=>{items.forEach(i=>i.classList.toggle('hot',i===el));if(!el){pill.style.opacity=0;return}
    const r=el.getBoundingClientRect(),u=ul.getBoundingClientRect();pill.style.width=r.width+'px';pill.style.transform=`translateX(${r.left-u.left}px)`;pill.style.opacity=1};
  items.forEach(i=>{i.addEventListener('mouseenter',()=>{hot=i;moveTo(i)});i.addEventListener('focus',()=>moveTo(i))});
  ul.addEventListener('mouseleave',()=>{hot=null;if(!hdr.classList.contains('mega-open'))moveTo(cur)});
  setTimeout(()=>moveTo(cur),300);addEventListener('resize',()=>moveTo(hdr.classList.contains('mega-open')?btn:cur));
  let t;const open=o=>{clearTimeout(t);hdr.classList.toggle('mega-open',o);btn.setAttribute('aria-expanded',o);if(o){moveTo(btn);document.querySelectorAll('#mega svg.lucide').forEach((s,i)=>setTimeout(()=>window.drawIcon&&drawIcon(s),i*40))}else moveTo(hot||cur)};
  btn.addEventListener('mouseenter',()=>open(true));btn.addEventListener('click',()=>open(!hdr.classList.contains('mega-open')));
  const mega=document.getElementById('mega');mega.addEventListener('mouseenter',()=>clearTimeout(t));
  [btn,mega].forEach(el=>el.addEventListener('mouseleave',()=>{t=setTimeout(()=>open(false),220)}));
  mega.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>open(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  ul.querySelectorAll('a').forEach(a=>a.addEventListener('mouseenter',()=>{if(hdr.classList.contains('mega-open'))open(false)}));
})();


/* header: switch to the burger menu if the full bar can't fit (e.g. larger fonts) */
(function(){const hdr=document.getElementById('hdr'),bar=hdr.querySelector('.bar');
  const fit=()=>{hdr.classList.remove('compact');const nav=bar.querySelector('.nav'),ul=nav.querySelector('ul');if(bar.scrollWidth>bar.clientWidth+1||ul.scrollWidth>nav.clientWidth+1)hdr.classList.add('compact')};
  fit();addEventListener('resize',fit);addEventListener('load',fit);document.fonts&&document.fonts.ready.then(fit);
  hdr.querySelector('.logo img').addEventListener('load',fit)})();
if(window.lucide) lucide.createIcons();
/* ---------- Quote builder: searchable dropdowns ---------- */
window.MODELS={"Audi":["A3","A4","A5","A6","A8","Q3","Q5","Q7","Q8","e-tron"],"BMW":["2 Series","3 Series","4 Series","5 Series","7 Series","X1","X3","X5","X6","X7"],"Cadillac":["CT4","CT5","Escalade","XT4","XT5","XT6"],"Chevrolet":["Camaro","Colorado","Equinox","Malibu","Silverado","Suburban","Tahoe","Traverse"],"Dodge":["Challenger","Charger","Durango","Ram 1500"],"Fiat":["500","500X"],"Ford":["Bronco","Edge","Escape","Expedition","Explorer","F-150","Fusion","Mustang","Ranger"],"GMC":["Acadia","Canyon","Sierra","Terrain","Yukon"],"Honda":["Accord","Civic","CR-V","HR-V","Odyssey","Pilot"],"Hyundai":["Elantra","Kona","Palisade","Santa Fe","Sonata","Tucson"],"Infiniti":["Q50","Q60","QX50","QX60","QX80"],"Jaguar":["E-Pace","F-Pace","F-Type","XF"],"Jeep":["Cherokee","Compass","Gladiator","Grand Cherokee","Renegade","Wrangler"],"Kia":["Forte","K5","Seltos","Sorento","Sportage","Telluride"],"Land Rover":["Defender","Discovery","Range Rover","Range Rover Evoque","Range Rover Sport","Range Rover Velar"],"Lexus":["ES","GX","IS","LX","NX","RX"],"Mazda":["CX-30","CX-5","CX-9","Mazda3","Mazda6","MX-5"],"Mercedes":["C-Class","CLA","E-Class","G-Class","GLC","GLE","GLS","S-Class"],"Mini Cooper":["Clubman","Countryman","Hardtop"],"Mitsubishi":["Eclipse Cross","Outlander","Outlander Sport"],"Nissan":["Altima","Armada","Frontier","Maxima","Murano","Pathfinder","Rogue","Sentra"],"Porsche":["911","Cayenne","Macan","Panamera","Taycan"],"Subaru":["Ascent","Crosstrek","Forester","Impreza","Outback","WRX"],"Toyota":["4Runner","Camry","Corolla","Highlander","Land Cruiser","Prius","RAV4","Sequoia","Tacoma","Tundra"],"Volkswagen":["Atlas","Golf","Jetta","Passat","Tiguan"],"Volvo":["S60","S90","XC40","XC60","XC90"],"Maserati":["Ghibli","Grecale","Levante","Quattroporte"],"Alfa Romeo":["Giulia","Stelvio","Tonale"]};
const combos={};
(function(){
  const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const esc=t=>t.replace(/[\u0300-\u036f]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const chev='<svg class="cb-chev" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5l4 4 4-4"/></svg>';
  const tick='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7.5l3 3 6-6.5"/></svg>';
  let uid=0;
  function make(sel){
    const free=sel.hasAttribute('data-free'),id='cb'+(++uid),ph=(sel.options[0]&&sel.options[0].value===''?sel.options[0].text:'Select');
    const wrap=document.createElement('div');wrap.className='combo';
    wrap.innerHTML=`<input class="cb-in" type="text" id="${sel.id}-in" role="combobox" aria-expanded="false" aria-controls="${id}" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${esc(ph)}">${chev}
      <div class="cb-pop"><div class="cb-meta"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="6" cy="6" r="4.2"/><path d="M9.2 9.2L12.5 12.5"/></svg><span></span></div><ul class="cb-list" role="listbox" id="${id}" data-lenis-prevent></ul></div>`;
    sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);sel.classList.add('cb-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
    const lab=document.querySelector(`label[for="${sel.id}"]`);if(lab)lab.htmlFor=sel.id+'-in';
    const inp=wrap.querySelector('.cb-in'),list=wrap.querySelector('.cb-list'),meta=wrap.querySelector('.cb-meta span');
    let items=[],act=-1,typed=false;
    const opts=()=>[...sel.options].filter(o=>o.value!==''||o.text!==ph).map(o=>({v:o.value||o.text,t:o.text}));
    const label=()=>{const o=sel.selectedOptions[0];return o&&(o.value||o.text!==ph)?o.text:''};
    function render(q){const all=opts(),nq=norm(q.trim());items=nq?all.filter(o=>norm(o.t).includes(nq)):all;
      const cur=sel.value;
      let h=items.map((o,i)=>{let t=esc(o.t);if(nq){const k=norm(o.t).indexOf(nq);t=esc(o.t.slice(0,k))+'<mark>'+esc(o.t.slice(k,k+nq.length))+'</mark>'+esc(o.t.slice(k+nq.length))}
        return `<li role="option" id="${id}-${i}" data-i="${i}" aria-selected="${o.v===cur}"><span>${t}</span>${o.v===cur?tick:''}</li>`}).join('');
      if(free&&nq&&!all.some(o=>norm(o.t)===nq)){items.push({v:q.trim(),t:q.trim(),add:true});h+=`<li role="option" id="${id}-${items.length-1}" data-i="${items.length-1}" class="cb-add"><span>Use “${esc(q.trim())}”</span></li>`}
      if(!items.length)h=`<li class="cb-empty" aria-disabled="true">${all.length?'No matches for “'+esc(q.trim())+'”':(free?'Choose a brand first, or type a model':'No options')}</li>`;
      list.innerHTML=h;meta.textContent=nq?`${items.filter(o=>!o.add).length} of ${all.length} results`:`Type to search · ${all.length} options`;
      const si=items.findIndex(o=>o.v===cur);setAct(nq?0:(si>-1?si:0),!nq)}
    function setAct(i,center){act=Math.max(-1,Math.min(items.length-1,i));list.querySelectorAll('li').forEach(li=>li.classList.toggle('act',+li.dataset.i===act));
      const el=list.querySelector(`[data-i="${act}"]`);inp.setAttribute('aria-activedescendant',el?el.id:'');
      if(el){if(center)list.scrollTop=el.offsetTop-list.clientHeight/2+el.offsetHeight/2;else el.scrollIntoView({block:'nearest'})}}
    function open(){if(wrap.classList.contains('open'))return;document.querySelectorAll('.combo.open').forEach(c=>c!==wrap&&c.__close());
      wrap.classList.add('open');wrap.classList.remove('err');inp.setAttribute('aria-expanded','true');typed=false;render('');
      const r=wrap.getBoundingClientRect(),pw=Math.max(r.width,250);wrap.classList.toggle('to-left',r.left+pw>innerWidth-12);
      wrap.classList.toggle('up',r.bottom+320>innerHeight&&r.top>360);requestAnimationFrame(()=>inp.select())}
    function close(){wrap.classList.remove('open');inp.setAttribute('aria-expanded','false');inp.value=label()}
    wrap.__close=close;
    function pick(i){const o=items[i];if(!o)return;if(o.add){const op=new Option(o.t,o.t);sel.add(op)}sel.value=o.v;
      sel.dispatchEvent(new Event('change',{bubbles:true}));wrap.classList.add('has');close();inp.blur()}
    inp.addEventListener('focus',open);inp.addEventListener('mousedown',()=>{if(document.activeElement===inp&&!wrap.classList.contains('open'))open()});
    inp.addEventListener('input',()=>{typed=true;if(!wrap.classList.contains('open'))open();render(inp.value)});
    inp.addEventListener('keydown',e=>{const k=e.key;
      if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(!wrap.classList.contains('open')){open();return}setAct(act+(k==='ArrowDown'?1:-1))}
      else if(k==='Enter'){if(wrap.classList.contains('open')){e.preventDefault();if(act>-1)pick(act)}}
      else if(k==='Escape'){if(wrap.classList.contains('open')){e.preventDefault();close()}}
      else if(k==='Tab'){if(wrap.classList.contains('open')&&typed&&act>-1)pick(act);else close()}});
    list.addEventListener('pointerdown',e=>{const li=e.target.closest('li[data-i]');e.preventDefault();if(li)pick(+li.dataset.i)});
    wrap.querySelector('.cb-chev').addEventListener('pointerdown',e=>{e.preventDefault();wrap.classList.contains('open')?close():inp.focus()});
    inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp)close()},0));
    const sync=()=>{inp.value=label();wrap.classList.toggle('has',!!sel.value)};sync();
    combos[sel.id]={sync,wrap,inp};
  }
  document.querySelectorAll('.builder select').forEach(make);
  document.addEventListener('pointerdown',e=>{document.querySelectorAll('.combo.open').forEach(c=>{if(!c.contains(e.target))c.__close()})});
  /* required check with friendly messages instead of the browser bubble */
  document.querySelectorAll('.builder form').forEach(f=>f.noValidate=true);
  document.addEventListener('submit',e=>{const f=e.target;if(!f.closest||!f.closest('.builder'))return;
    const bad=[...f.querySelectorAll('[required]')].filter(el=>!String(el.value).trim());
    f.querySelectorAll('.err').forEach(x=>x.classList.remove('err'));
    if(!bad.length)return;e.preventDefault();e.stopPropagation();
    bad.forEach(el=>(el.closest('.combo')||el).classList.add('err'));
    const first=bad[0],lab=first.closest('.fld').querySelector('label').textContent.toLowerCase();
    const n=f.nextElementSibling;n.classList.remove('ok');n.querySelector('span').textContent=`Please add the ${lab}${bad.length>1?' and the other highlighted fields':''}.`;
    (first.closest('.combo')?first.closest('.combo').querySelector('.cb-in'):first).focus()},true);
})();
window.GL_COMBOS=combos;

/* Header + drawer */
const bg=document.getElementById('burger'),dr=document.getElementById('drawer'),dSvcBtn=document.getElementById('drawerSvcBtn'),dSvcs=document.getElementById('drawerSvcs');
bg.addEventListener('click',()=>{const o=bg.getAttribute('aria-expanded')!=='true';bg.setAttribute('aria-expanded',o);dr.classList.toggle('open',o)});
dr.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{bg.setAttribute('aria-expanded','false');dr.classList.remove('open')}));
if(dSvcBtn&&dSvcs){dSvcBtn.addEventListener('click',()=>{const o=dSvcBtn.getAttribute('aria-expanded')!=='true';dSvcBtn.setAttribute('aria-expanded',o);dSvcs.hidden=!o})}

  /* Lazy-load operations video only when scrolled near viewport */
  (function(){const v=document.querySelector('video[data-lazy-video]');if(!v)return;
    const activate=()=>{if(v.dataset.loaded)return;v.dataset.loaded='1';const s=v.querySelector('source[data-src]');if(s){s.src=s.dataset.src;v.load();v.play().catch(()=>{})}};
    if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();activate()}},{rootMargin:'450px 0px'});io.observe(v)}else{activate()}
  })();

  /* Office clocks */
function clocks(){document.querySelectorAll('.office').forEach(el=>{const tz=el.dataset.tz,d=new Date();
  el.querySelector('.o-time b').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:tz}).format(d);
  const p=new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'numeric',hour12:false,timeZone:tz}).formatToParts(d);
  const wd=p.find(x=>x.type==='weekday').value,h=+p.find(x=>x.type==='hour').value%24,open=!['Sat','Sun'].includes(wd)&&h>=9&&h<17;
  const s=el.querySelector('.o-time span');s.classList.toggle('open',open);s.querySelector('em').textContent=open?'Open':'Closed'})}
clocks();setInterval(clocks,20000);

/* ------------------------------------------------------------------
   Services accordion — auto-advances while visible, click to choose
------------------------------------------------------------------ */
const accItems=[...document.querySelectorAll('.acc-it')];let accI=0,accTween=null,accVisible=false;
function accSet(i,user){accI=i;accItems.forEach((it,k)=>{const on=k===i;it.classList.toggle('on',on);it.setAttribute('aria-expanded',on)});
  if(window.gsap){accTween&&accTween.kill();const bar=accItems[i].querySelector('.acc-prog i');gsap.set('.acc-prog i',{scaleX:0});
    if(!reduce&&accVisible)accTween=gsap.to(bar,{scaleX:1,duration:6,ease:'none',onComplete:()=>accSet((accI+1)%accItems.length)});
    drawIcon(accItems[i].querySelector('.acc-ic svg'));}}
accItems.forEach((it,k)=>{it.addEventListener('click',()=>{if(k!==accI)accSet(k,true)});it.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();accSet(k,true)}})});
new IntersectionObserver(es=>{accVisible=es[0].isIntersecting;if(accVisible)accSet(accI);else accTween&&accTween.pause()},{threshold:.35}).observe(document.getElementById('acc'));

/* ------------------------------------------------------------------
   Icon draw-in: every Lucide icon traces its own strokes when it appears
------------------------------------------------------------------ */
function drawIcon(svg){if(!svg||!window.gsap||reduce)return;const parts=svg.querySelectorAll('path,line,circle,rect,polyline,polygon,ellipse');
  parts.forEach(p=>{let L=0;try{L=p.getTotalLength()}catch(e){}if(!L)return;gsap.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:1.1,ease:'power2.inOut',clearProps:'strokeDasharray,strokeDashoffset'})})}

/* ------------------------------------------------------------------
   Globe — the logo's meridian G, as a dotted planet (from version 3)
------------------------------------------------------------------ */
class Globe{
  constructor(canvas,o){this.c=canvas;this.x=canvas.getContext('2d');this.o=o;this.rot=o.rotate.slice();this.dots=null;this.land=null;
    this.arcs=(o.arcs||[]).map((a,i)=>({from:P[a[0]],to:P[a[1]],ip:d3.geoInterpolate(P[a[0]],P[a[1]]),i}));
    this.marks=(o.marks||[]).map(k=>P[k]);this.proj=d3.geoOrthographic().clipAngle(90).precision(.4);
    this.path=d3.geoPath(this.proj,this.x);this.grat=d3.geoGraticule().step([15,15])();this.t0=performance.now();this.visible=true;this.arcT=o.arcT??null;
    this.resize();addEventListener('resize',()=>this.resize());
    new IntersectionObserver(es=>{this.visible=es[0].isIntersecting},{rootMargin:'100px'}).observe(canvas);}
  resize(){const r=this.c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);this.w=r.width;this.h=r.height;if(!this.w)return;
    this.c.width=this.w*dpr;this.c.height=this.h*dpr;this.x.setTransform(dpr,0,0,dpr,0,0);this.R=Math.min(this.w,this.h)/2*.86;
    this.proj.scale(this.R).translate([this.w/2,this.h/2]);
    const g=this.x.createLinearGradient(this.w/2-this.R,this.h/2+this.R,this.w/2+this.R,this.h/2-this.R);
    g.addColorStop(0,'#F07800');g.addColorStop(.55,'#F6A900');g.addColorStop(1,'#C84208');this.grad=g;}
  setLand(land,dots){this.land=land;this.dots=dots;}
  lift(pt,s,alt){const p=this.proj(pt),cx=this.w/2,cy=this.h/2,k=1+alt*Math.sin(Math.PI*s);return[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k]}
  draw(now){const x=this.x;if(!this.w)return;x.clearRect(0,0,this.w,this.h);this.proj.rotate(this.rot);const center=[-this.rot[0],-this.rot[1]];
    const halo=x.createRadialGradient(this.w/2,this.h/2,this.R*.9,this.w/2,this.h/2,this.R*1.18);halo.addColorStop(0,'rgba(240,120,0,.16)');halo.addColorStop(1,'rgba(240,120,0,0)');
    x.fillStyle=halo;x.beginPath();x.arc(this.w/2,this.h/2,this.R*1.18,0,7);x.fill();
    const sp=x.createRadialGradient(this.w/2-this.R*.35,this.h/2-this.R*.4,this.R*.1,this.w/2,this.h/2,this.R);sp.addColorStop(0,'#FFFFFF');sp.addColorStop(1,'#F7F5F1');
    x.beginPath();this.path({type:'Sphere'});x.fillStyle=sp;x.fill();x.lineWidth=1.2;x.strokeStyle='rgba(37,33,30,.22)';x.stroke();
    x.beginPath();this.path(this.grat);x.lineWidth=.8;x.strokeStyle='rgba(200,66,8,.16)';x.stroke();
    x.fillStyle=this.grad;
    if(this.dots){const r=Math.max(1.1,this.R/260);for(const d of this.dots){if(d3.geoDistance(d,center)>1.52)continue;const p=this.proj(d);x.fillRect(p[0]-r,p[1]-r,r*2,r*2)}}
    else if(this.land){x.globalAlpha=.5;x.beginPath();this.path(this.land);x.fill();x.globalAlpha=1}
    const t=(now-this.t0)/1000;
    this.arcs.forEach(a=>{let prog=1,alpha=1;
      if(this.arcT===null){const ph=((t-a.i*1.1)%7+7)%7/7;prog=Math.min(1,ph/.32);alpha=ph>.82?1-(ph-.82)/.18:1;if(t<a.i*1.1)prog=0}else prog=this.arcT;
      if(prog<=0)return;const N=64,pts=[];
      for(let k=0;k<=N*prog;k++){const s=k/N,g=a.ip(s);if(d3.geoDistance(g,center)>1.62){pts.push(null);continue}pts.push(this.lift(g,s,.16))}
      x.lineWidth=2;x.strokeStyle=`rgba(37,33,30,${.55*alpha})`;x.beginPath();let pen=false;
      pts.forEach(p=>{if(!p){pen=false;return}pen?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);pen=true});x.stroke();
      const last=pts[pts.length-1];if(last&&prog<1){x.fillStyle=`rgba(240,120,0,${alpha})`;x.shadowColor='#F07800';x.shadowBlur=14;x.beginPath();x.arc(last[0],last[1],4.2,0,7);x.fill();x.shadowBlur=0}
      if(prog>=1&&d3.geoDistance(a.to,center)<1.5){const p=this.proj(a.to);x.fillStyle=`rgba(240,120,0,${alpha})`;x.beginPath();x.arc(p[0],p[1],4.5,0,7);x.fill();
        x.strokeStyle=`rgba(240,120,0,${alpha*.5})`;x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],4.5+((t*14)%14),0,7);x.stroke()}});
    this.marks.forEach((m,i)=>{if(d3.geoDistance(m,center)>1.5)return;const p=this.proj(m),on=this.o.active===i||this.o.active===undefined||(this.o.pair&&this.o.active===this.o.pair[0]&&i===this.o.pair[1]);
      x.fillStyle=on?'#F07800':'rgba(37,33,30,.55)';x.beginPath();x.arc(p[0],p[1],on?6:4.5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();
      if(on){x.strokeStyle='rgba(37,33,30,.35)';x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],6+((t*16)%18),0,7);x.stroke()}});}
}
let heroG=null,offG=null;
if(window.d3){
  heroG=new Globe(document.getElementById('heroGlobe'),{rotate:[25,-22],marks:['LOS','HOU','LON','YYZ'],arcs:[['LOS','HOU'],['LOS','LON'],['LOS','YYZ'],['HOU','LON'],['HOU','LOS'],['LON','LOS']]});
  offG=new Globe(document.getElementById('offGlobe'),{rotate:[-3.39,-6.45],marks:['LOS','HOU','LON','YYZ','ABV'],pair:[0,4],arcs:[['LOS','HOU'],['LOS','LON'],['LOS','YYZ']],arcT:1,active:0});
  (window.DKR_LAND?Promise.resolve(window.DKR_LAND):fetch(LAND_URL).then(r=>r.json())).then(t=>{const land=topojson.feature(t,t.objects.land);requestAnimationFrame(()=>{
    const w=720,h=360,c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=w;c.height=h;
    const path=d3.geoPath(d3.geoEquirectangular().scale(w/(2*Math.PI)).translate([w/2,h/2]),x);x.beginPath();path(land);x.fill();
    const img=x.getImageData(0,0,w,h).data,pts=[];
    for(let lat=-58;lat<=80;lat+=1.9){const step=1.9/Math.max(.25,Math.cos(lat*Math.PI/180));const py=Math.max(0,Math.min(h-1,((90-lat)/180*h)|0));
      for(let lon=-180;lon<180;lon+=step){const px=Math.max(0,Math.min(w-1,((lon+180)/360*w)|0));if(img[(py*w+px)*4+3]>16)pts.push([lon,lat])}}
    heroG.setLand(land,pts);offG.setLand(land,pts)})}).catch(()=>{});
  const loop=now=>{if(heroG.visible){if(!reduce)heroG.rot[0]=25+Math.sin(now/9000)*22;heroG.draw(now)}if(offG.visible)offG.draw(now);requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
}

/* ------------------------------------------------------------------
   MOTION
------------------------------------------------------------------ */
document.querySelectorAll('.lit').forEach(el=>{el.innerHTML=el.textContent.split(/(\s+)/).map(w=>/^\s+$/.test(w)?w:`<span class="wd">${w.split('').map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join('')});

if(window.gsap&&!reduce){
  gsap.registerPlugin(ScrollTrigger);
  let lenis=null;
  if(window.Lenis){lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1){e.preventDefault();lenis.scrollTo(id,{offset:-90})}}))}
  const lightUp=el=>gsap.fromTo(el.querySelectorAll('.ch'),{fontWeight:200,color:'#C84208'},{fontWeight:800,color:getComputedStyle(el).color,duration:.9,ease:'power2.out',stagger:.035});

  /* Icons draw themselves in as their block enters */
  ScrollTrigger.batch('svg.lucide',{start:'top 92%',once:true,onEnter:b=>b.forEach((s,i)=>setTimeout(()=>drawIcon(s),i*60))});

  /* Photo scan-reveal: a green scan line sweeps down while the image is uncovered */
  const scanReveal=(el,delay=0)=>{const img=el.querySelector('img'),scan=el.querySelector('.scan');const tl=gsap.timeline({delay});
    tl.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'power3.inOut'})
      .fromTo(img,{scale:1.25},{scale:1,duration:1.8,ease:'power3.out'},0);
    if(scan)tl.fromTo(scan,{top:'0%',opacity:1},{top:'100%',duration:1.3,ease:'power3.inOut'},0).to(scan,{opacity:0,duration:.3});
    return tl};

  /* Hero */
  gsap.set('.h-in',{opacity:0,y:28});gsap.set('.h-globe canvas',{opacity:0,scale:.86});gsap.set('.pin',{opacity:0,y:12});
  gsap.set('.ptile',{clipPath:'inset(0 0 100% 0)'});
  const tl=gsap.timeline({delay:.15,defaults:{ease:'expo.out'}});
  tl.to('.h-in',{opacity:1,y:0,duration:1.1,stagger:.1})
    .to('.h-globe canvas',{opacity:1,scale:1,duration:2},0)
    .add(lightUp(document.getElementById('heroLit')),.5)
    .add(()=>{document.querySelectorAll('.ptile').forEach((t,i)=>scanReveal(t,i*.25));moveInk(segBtns[0])},.9)
    .to('.pin',{opacity:1,y:0,duration:.8},1.8);
  gsap.to('.ptile.t1',{y:-14,duration:4,repeat:-1,yoyo:true,ease:'sine.inOut',delay:2.5});
  gsap.to('.ptile.t2',{y:12,duration:4.6,repeat:-1,yoyo:true,ease:'sine.inOut',delay:2.7});
  gsap.to('.ptile.t3',{y:-10,duration:4.2,repeat:-1,yoyo:true,ease:'sine.inOut',delay:2.9});
  gsap.to('.h-globe',{yPercent:10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  document.querySelectorAll('.lit:not(#heroLit)').forEach(el=>{gsap.set(el.querySelectorAll('.ch'),{fontWeight:200,color:'#C84208'});ScrollTrigger.create({trigger:el,start:'top 82%',once:true,onEnter:()=>lightUp(el)})});
  document.querySelectorAll('h2').forEach(h=>gsap.from(h,{y:36,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%',once:true}}));
  document.querySelectorAll('[data-count]').forEach(el=>{const v={n:+(el.dataset.from||0)};gsap.to(v,{n:+el.dataset.count,duration:2,ease:'power2.out',delay:.8,onUpdate:()=>el.textContent=Math.round(v.n)})});

  /* Services accordion enters as a staggered set of slats */
  gsap.from('.acc-it',{y:80,opacity:0,stagger:.07,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'#acc',start:'top 85%',once:true}});

  const mm=gsap.matchMedia();
  /* Sea → Land → Air: pinned colour walk through the logo gradient */
  mm.add('(min-width:901px)',()=>{
    const modes=gsap.utils.toArray('.mode'),navs=[...document.querySelectorAll('.modes-nav span')];
    gsap.set(modes,{autoAlpha:0});gsap.set(modes[0],{autoAlpha:1});
    const t=gsap.timeline({scrollTrigger:{trigger:'#modes',start:'top top',end:'+=2400',pin:true,scrub:.8,
      onUpdate:s=>{const i=Math.min(2,Math.floor(s.progress*2.999));navs.forEach((n,k)=>n.classList.toggle('on',k===i))}}});
    modes.forEach((m,i)=>{if(!i)return;const p=modes[i-1];
      t.to(p.querySelectorAll('.mode-copy > *'),{y:-50,autoAlpha:0,stagger:.04,duration:.5},'+=.4')
       .to(p.querySelector('.mode-photo'),{scale:.75,rotate:-12,autoAlpha:0,duration:.6},'<')
       .to(p.querySelector('.mode-word'),{xPercent:-30,autoAlpha:0,duration:.6},'<')
       .to('#modes',{backgroundColor:m.dataset.bg,duration:.7},'<')
       .set(p,{autoAlpha:0}).set(m,{autoAlpha:1})
       .from(m.querySelector('.mode-word'),{xPercent:30,autoAlpha:0,duration:.6})
       .from(m.querySelector('.mode-photo'),{scale:.75,rotate:12,autoAlpha:0,duration:.7},'<')
       .from(m.querySelector('.mode-photo .hud img'),{scale:1.4,duration:.9},'<')
       .from(m.querySelectorAll('.mode-copy > *'),{y:50,autoAlpha:0,stagger:.05,duration:.5},'<.1')});
    t.to({},{duration:.4});
    return ()=>gsap.set('#modes',{clearProps:'backgroundColor'});
  });

  /* ---- About: film reveal; truck drives down the route and lights each milestone ---- */
  gsap.from('.a12-film',{clipPath:'inset(14% 14% 14% 14% round 14px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.a12-film',start:'top 88%',once:true}});
  gsap.from('.about12-left > *:not(.a12-film):not(h2)',{y:30,opacity:0,stagger:.08,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.about12-left',start:'top 85%',once:true}});
  {const miles=[...document.querySelectorAll('.route12 .mile')],route=document.getElementById('route12'),mover=document.getElementById('mover12');
    gsap.set(miles,{opacity:.45});
    ScrollTrigger.create({trigger:route,start:'top 60%',end:'bottom 60%',scrub:.4,onUpdate:s=>{
      const h=route.offsetHeight-60-48;gsap.set('#rail12',{scaleY:s.progress});gsap.set(mover,{y:s.progress*h});
      const my=mover.getBoundingClientRect().top+24;
      miles.forEach(m=>{const r=m.getBoundingClientRect();const on=my>=r.top-10;if(on!==m.classList.contains('on')){m.classList.toggle('on',on);gsap.to(m,{opacity:on?1:.45,duration:.4});if(on)drawIcon(mover.querySelector('svg'))}})}});
    miles.forEach(m=>{const th=m.querySelector('.thumb');gsap.set(th,{clipPath:'inset(0 0 100% 0)'});ScrollTrigger.create({trigger:m,start:'top 88%',once:true,onEnter:()=>gsap.to(th,{clipPath:'inset(0 0 0% 0)',duration:1,ease:'power3.inOut'})})});}

  /* Offices: pinned — scrolling spins the globe Jacksonville → Byblos → Dubai (version 3 behaviour) */
  const offs=[...document.querySelectorAll('.office')],targets=[[-3.39,-6.45],[95.36,-29.76],[0.12,-51.51],[79.09,-43.84]];
  mm.add('(min-width:961px)',()=>{
    ScrollTrigger.create({trigger:'#offices',start:'top top',end:'+=1600',pin:true,scrub:.6,onUpdate:s=>{
      const p=s.progress*3,i=Math.min(2,Math.floor(p)),f=gsap.parseEase('power2.inOut')(Math.min(1,p-i));
      if(offG){const a=targets[i],b=targets[i+1];offG.rot=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
      const act=Math.round(s.progress*3);offs.forEach((o,k)=>o.classList.toggle('on',k===act));if(offG)offG.o.active=act}});
  });
  mm.add('(max-width:960px)',()=>{offs.forEach((o,k)=>ScrollTrigger.create({trigger:o,start:'top 70%',end:'bottom 40%',onToggle:s=>{if(s.isActive){offs.forEach(x=>x.classList.toggle('on',x===o));if(offG){offG.o.active=k;gsap.to(offG.rot,{0:targets[k][0],1:targets[k][1],duration:1.2,ease:'power2.inOut'})}}}}))});
  gsap.from('.office',{y:30,opacity:0,stagger:.12,duration:1,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.off-list',start:'top 85%',once:true}});

  gsap.from('.why-it',{y:50,opacity:0,stagger:.1,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.why-grid',start:'top 88%',once:true}});
  document.querySelectorAll('.why-it').forEach(c=>c.addEventListener('mouseenter',()=>drawIcon(c.querySelector('svg.lucide'))));
  /* ---- Values: pinned compass turns to each heading while the statement is read ---- */
  mm.add('(min-width:901px)',()=>{
    const items=gsap.utils.toArray('.v-item'),labels=[...document.querySelectorAll('#vLabels span')],hdg=document.getElementById('hdg');
    const names=['VISION','MISSION','VALUE'],heads=[0,120,240];const hd={v:0};
    gsap.set(items,{autoAlpha:0});gsap.set(items[0],{autoAlpha:1});
    const t=gsap.timeline({scrollTrigger:{trigger:'#values',start:'top top',end:'+=1800',pin:true,anticipatePin:1,scrub:.8,
      onUpdate:s=>{const i=Math.min(2,Math.floor(s.progress*3));labels.forEach((l,k)=>l.classList.toggle('on',k===i));
        hdg.textContent=`HEADING ${String(Math.round(hd.v)%360).padStart(3,'0')}° · ${names[i]}`}}});
    items.forEach((it,i)=>{
      if(i){t.to(items[i-1],{autoAlpha:0,y:-30,duration:.4}).to('#needle',{rotation:heads[i],duration:.8,ease:'power2.inOut',svgOrigin:'0 0'},'<').to(hd,{v:heads[i],duration:.8,ease:'power2.inOut'},'<').fromTo(it,{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.4},'<.3')}
      t.to(it.querySelectorAll('.w'),{opacity:1,stagger:.04,duration:.3,ease:'none'});
      t.to({},{duration:.4});
    });
    return ()=>gsap.set('.v-item',{clearProps:'all'});
  });
  gsap.to('#ticks',{rotation:360,svgOrigin:'0 0',duration:120,repeat:-1,ease:'none'});

  gsap.from('.tile',{y:60,opacity:0,stagger:.12,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.sup-grid',start:'top 88%',once:true}});
  gsap.to('.cta .bgimg',{yPercent:14,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'bottom top',scrub:true}});

  addEventListener('load',()=>{ScrollTrigger.refresh();moveInk(document.querySelector('#seg [aria-selected="true"]'));heroG&&heroG.resize();offG&&offG.resize()});
} else {
  document.querySelectorAll('.v-item p .w').forEach(w=>w.style.opacity=1);
  const modes=[...document.querySelectorAll('.mode')],mnavs=[...document.querySelectorAll('.modes-nav span')];
  const showM=k=>{modes.forEach((m,i)=>{m.style.opacity=i===k?'1':'0';m.style.visibility=i===k?'visible':'hidden';m.style.pointerEvents=i===k?'auto':'none'});mnavs.forEach((n,i)=>n.classList.toggle('on',i===k));const ms=document.getElementById('modes');if(ms&&modes[k])ms.style.backgroundColor=modes[k].dataset.bg};
  if(modes.length){showM(0);mnavs.forEach((n,i)=>{n.style.cursor='pointer';n.addEventListener('click',()=>showM(i))})}
  const vits=[...document.querySelectorAll('.v-item')],vlabs=[...document.querySelectorAll('#vLabels span')],hdg=document.getElementById('hdg');
  const vnames=['VISION','MISSION','VALUE'],vheads=['000','120','240'];
  const showV=k=>{vits.forEach((v,i)=>{v.style.opacity=i===k?'1':'0';v.style.visibility=i===k?'visible':'hidden';v.style.pointerEvents=i===k?'auto':'none'});vlabs.forEach((l,i)=>l.classList.toggle('on',i===k));if(hdg)hdg.textContent=`HEADING ${vheads[k]}° · ${vnames[k]}`;const nd=document.getElementById('needle');if(nd)nd.setAttribute('transform',`rotate(${vheads[k]})`)};
  if(vits.length){showV(0);vlabs.forEach((l,i)=>{l.style.cursor='pointer';l.addEventListener('click',()=>showV(i))})}
}
