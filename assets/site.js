/* =====================================================================
   DKR Services — shared script for every inner page
   (header + services menu, mobile drawer, searchable dropdowns,
    office clocks, forms, and the scroll animations from the home page)
   ===================================================================== */
document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const YR=new Date().getFullYear();
const COUNTRIES=["Afghanistan","Albania","Algeria","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahrain","Bangladesh","Belgium","Benin","Bolivia","Bosnia and Herzegovina","Brazil","Bulgaria","Burkina Faso","Cambodia","Cameroon","Canada","Chile","China","Colombia","Congo","Costa Rica","Côte d'Ivoire","Croatia","Cyprus","Czech Republic","Denmark","Dominican Republic","Ecuador","Egypt","El Salvador","Estonia","Ethiopia","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Guatemala","Guinea","Haiti","Honduras","Hungary","India","Indonesia","Iraq","Ireland","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyzstan","Latvia","Lebanon","Liberia","Libya","Lithuania","Madagascar","Malaysia","Mali","Malta","Mauritania","Mexico","Moldova","Mongolia","Montenegro","Morocco","Mozambique","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Macedonia","Norway","Oman","Pakistan","Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saudi Arabia","Senegal","Serbia","Sierra Leone","Singapore","Slovakia","Slovenia","Somalia","South Africa","South Korea","Spain","Sri Lanka","Sudan","Sweden","Switzerland","Syria","Tajikistan","Tanzania","Thailand","Togo","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];
const BRANDS=["Alfa Romeo","Audi","BMW","Cadillac","Chevrolet","Dodge","Dodge Ram","Fiat","Ford","GMC","Honda","Hyundai","Infiniti","Jaguar","Jeep","Kia","Land Rover","Lexus","Maserati","Mazda","Mercedes","Mini Cooper","Mitsubishi","Nissan","Porsche","Subaru","Toyota","Volkswagen","Volvo"];
const opt=(v,l=v)=>`<option value="${v}">${l}</option>`;
document.querySelectorAll('select.countries').forEach(s=>{const ph=s.dataset.ph||'Select country';s.innerHTML=opt('',ph)+COUNTRIES.map(c=>opt(c)).join('')});
document.querySelectorAll('select.brands').forEach(s=>s.innerHTML=opt('','Select brand')+BRANDS.map(b=>opt(b)).join(''));
document.querySelectorAll('select.years').forEach(s=>s.innerHTML=opt('','Select year')+Array.from({length:30},(_,i)=>opt(YR+1-i)).join(''));
document.querySelectorAll('.yr').forEach(e=>e.textContent=YR);

/* ---------- Icon draw-in ---------- */
function drawIcon(svg){if(!svg||!window.gsap||reduce)return;svg.querySelectorAll('path,line,circle,rect,polyline,polygon,ellipse').forEach(p=>{let L=0;try{L=p.getTotalLength()}catch(e){}if(!L)return;
  gsap.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:1.1,ease:'power2.inOut',clearProps:'strokeDasharray,strokeDashoffset'})})}

/* ---------- Header: services menu + sliding pill ---------- */
const MEGA=[['Air & Sea Express','3–7 & 12–15 day global cargo','plane','a-fly','service-roro.html'],['Container Shipping','Full 20\' and 40\' ocean containers','container','a-pop','service-container-shipping.html'],['Consolidated Cargo','Share boxes, barrels & foodstuffs','boxes','a-pop','service-consolidated-container.html'],['Inland & Haulage','Lagos 2hr, Abuja 24hr, US & UK','truck','a-drive','service-inland-shipping.html'],['Customs & Brokers','Import & export clearance','file-check-2','a-pop','service-customs-broker.html'],['USA → Nigeria Cargo','Houston TX · 3–7d & RORO freight','globe','a-pulse','shipping-from-usa-to-nigeria.html'],['Nigeria → USA Cargo','Thursday air from ₦9,000/kg','plane','a-fly','shipping-from-nigeria-to-usa.html'],['UK ↔ Nigeria Hub','London E13 · fast air & sea','ship','a-bob','shipping-from-uk-to-nigeria.html'],['Canada ↔ Nigeria','Pickering ON · ₦15,000/kg air','package','a-pop','shipping-from-nigeria-to-canada.html'],['Book or Track Cargo','Online booking & live waybill lookup','radar','a-spin','tracking.html']];
function paintMenu(items){const grid=document.getElementById('megaGrid');if(!grid||grid.querySelector('.mi'))return;
  grid.insertAdjacentHTML('beforeend',items.map(([t,d,ic,a,u])=>`<a class="mi" href="${u}"><span class="ic"><i data-lucide="${ic}" class="${a}"></i></span><span><b>${t}</b><small>${d}</small></span></a>`).join(''));
  const mega=document.getElementById('mega');
  if(mega&&!mega.querySelector('.mega-feat')){mega.insertAdjacentHTML('beforeend','<div class="mega-feat"><img src="assets/media/roro-vessel.jpg" alt="DKR Express cargo vessel" loading="lazy" decoding="async"/><span class="k">On Time, Every Time</span><h4>Ship between Nigeria, USA, UK &amp; Canada.</h4><p>3–7 day express air cargo, RORO &amp; containers with zero hidden fees.</p><a href="rate-quote.html" class="btn btn-g">Get a rate <i data-lucide="arrow-right"></i></a></div>');}
  const drawer=document.getElementById('drawerSvcs');if(drawer&&!drawer.querySelector('a'))drawer.innerHTML=items.map(([t,,,,u])=>`<a href="${u}">${t}</a>`).join('')+'<a href="services.html">All services</a><a href="blog.html">Shipping Blog</a>';
  if(window.lucide)lucide.createIcons()}
paintMenu(MEGA);
(function(){const hdr=document.getElementById('hdr');if(!hdr||!document.getElementById('navList'))return;
  const ul=document.getElementById('navList'),pill=document.getElementById('navPill'),btn=document.getElementById('megaBtn');
  const items=[...ul.querySelectorAll('a,button')],cur=ul.querySelector('[aria-current="page"]');let hot=null;
  const moveTo=el=>{items.forEach(i=>i.classList.toggle('hot',i===el));if(!el){pill.style.opacity=0;return}
    const r=el.getBoundingClientRect(),u=ul.getBoundingClientRect();pill.style.width=r.width+'px';pill.style.transform=`translateX(${r.left-u.left}px)`;pill.style.opacity=1};
  items.forEach(i=>{i.addEventListener('mouseenter',()=>{hot=i;moveTo(i)});i.addEventListener('focus',()=>moveTo(i))});
  ul.addEventListener('mouseleave',()=>{hot=null;if(!hdr.classList.contains('mega-open'))moveTo(cur)});
  setTimeout(()=>moveTo(cur),300);addEventListener('resize',()=>moveTo(hdr.classList.contains('mega-open')?btn:cur));
  let t;const open=o=>{clearTimeout(t);hdr.classList.toggle('mega-open',o);btn.setAttribute('aria-expanded',o);if(o){moveTo(btn);document.querySelectorAll('#mega svg.lucide').forEach((s,i)=>setTimeout(()=>drawIcon(s),i*40))}else moveTo(hot||cur)};
  btn.addEventListener('mouseenter',()=>open(true));btn.addEventListener('click',()=>open(!hdr.classList.contains('mega-open')));
  const mega=document.getElementById('mega');mega.addEventListener('mouseenter',()=>clearTimeout(t));
  [btn,mega].forEach(el=>el.addEventListener('mouseleave',()=>{t=setTimeout(()=>open(false),220)}));
  mega.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  ul.querySelectorAll('a').forEach(a=>a.addEventListener('mouseenter',()=>{if(hdr.classList.contains('mega-open'))open(false)}));
  /* switch to the burger menu if the full bar can't fit */
  const bar=hdr.querySelector('.bar');
  const fit=()=>{hdr.classList.remove('compact');const nav=bar.querySelector('.nav');if(bar.scrollWidth>bar.clientWidth+1||ul.scrollWidth>nav.clientWidth+1)hdr.classList.add('compact')};
  fit();addEventListener('resize',fit);addEventListener('load',fit);document.fonts&&document.fonts.ready.then(fit);
  const li=hdr.querySelector('.logo img');li&&li.addEventListener('load',fit);
  /* drawer */
  const bg=document.getElementById('burger'),dr=document.getElementById('drawer');
  bg.addEventListener('click',()=>{const o=bg.getAttribute('aria-expanded')!=='true';bg.setAttribute('aria-expanded',o);dr.classList.toggle('open',o)});
  dr.addEventListener('click',e=>{if(e.target.closest('a')){bg.setAttribute('aria-expanded','false');dr.classList.remove('open')}});
})();
if(window.lucide)lucide.createIcons();

/* ---------- Quote builder: searchable dropdowns ---------- */
const MODELS={"Audi":["A3","A4","A5","A6","A8","Q3","Q5","Q7","Q8","e-tron"],"BMW":["2 Series","3 Series","4 Series","5 Series","7 Series","X1","X3","X5","X6","X7"],"Cadillac":["CT4","CT5","Escalade","XT4","XT5","XT6"],"Chevrolet":["Camaro","Colorado","Equinox","Malibu","Silverado","Suburban","Tahoe","Traverse"],"Dodge":["Challenger","Charger","Durango","Ram 1500"],"Fiat":["500","500X"],"Ford":["Bronco","Edge","Escape","Expedition","Explorer","F-150","Fusion","Mustang","Ranger"],"GMC":["Acadia","Canyon","Sierra","Terrain","Yukon"],"Honda":["Accord","Civic","CR-V","HR-V","Odyssey","Pilot"],"Hyundai":["Elantra","Kona","Palisade","Santa Fe","Sonata","Tucson"],"Infiniti":["Q50","Q60","QX50","QX60","QX80"],"Jaguar":["E-Pace","F-Pace","F-Type","XF"],"Jeep":["Cherokee","Compass","Gladiator","Grand Cherokee","Renegade","Wrangler"],"Kia":["Forte","K5","Seltos","Sorento","Sportage","Telluride"],"Land Rover":["Defender","Discovery","Range Rover","Range Rover Evoque","Range Rover Sport","Range Rover Velar"],"Lexus":["ES","GX","IS","LX","NX","RX"],"Mazda":["CX-30","CX-5","CX-9","Mazda3","Mazda6","MX-5"],"Mercedes":["C-Class","CLA","E-Class","G-Class","GLC","GLE","GLS","S-Class"],"Mini Cooper":["Clubman","Countryman","Hardtop"],"Mitsubishi":["Eclipse Cross","Outlander","Outlander Sport"],"Nissan":["Altima","Armada","Frontier","Maxima","Murano","Pathfinder","Rogue","Sentra"],"Porsche":["911","Cayenne","Macan","Panamera","Taycan"],"Subaru":["Ascent","Crosstrek","Forester","Impreza","Outback","WRX"],"Toyota":["4Runner","Camry","Corolla","Highlander","Land Cruiser","Prius","RAV4","Sequoia","Tacoma","Tundra"],"Volkswagen":["Atlas","Golf","Jetta","Passat","Tiguan"],"Volvo":["S60","S90","XC40","XC60","XC90"],"Maserati":["Ghibli","Grecale","Levante","Quattroporte"],"Alfa Romeo":["Giulia","Stelvio","Tonale"]};
const combos={};
(function(){
  const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const esc=t=>t.replace(/[\u0300-\u036f]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const chev='<svg class="cb-chev" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5l4 4 4-4"/></svg>';
  const tick='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7.5l3 3 6-6.5"/></svg>';
  let uid=0;
  function make(sel){
    const free=sel.id==='f4b'||sel.hasAttribute('data-free'),id='cb'+(++uid),ph=(sel.options[0]&&sel.options[0].value===''?sel.options[0].text:'Select');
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
  document.querySelectorAll('.builder select, select[data-search]').forEach(make);
  document.addEventListener('pointerdown',e=>{document.querySelectorAll('.combo.open').forEach(c=>{if(!c.contains(e.target))c.__close()})});
  /* brand → models */
  const brand=document.getElementById('f4a'),model=document.getElementById('f4b');
  if(brand&&model)brand.addEventListener('change',()=>{const m=MODELS[brand.value]||[];model.innerHTML='<option value="">Select model</option>'+m.map(x=>`<option>${x}</option>`).join('');model.value='';combos.f4b.sync()});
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



/* ---------- Office clocks (contact page) ---------- */
function clocks(){document.querySelectorAll('[data-tz]').forEach(el=>{const tz=el.dataset.tz,d=new Date();
  const b=el.querySelector('.clock b');if(!b)return;b.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:tz}).format(d);
  const p=new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'numeric',hour12:false,timeZone:tz}).formatToParts(d);
  const wd=p.find(x=>x.type==='weekday').value,h=+p.find(x=>x.type==='hour').value%24,open=!['Sat','Sun'].includes(wd)&&h>=9&&h<17;
  const s=el.querySelector('.clock span');s.classList.toggle('open',open);s.querySelector('em').textContent=open?'Open now':'Closed'})}
clocks();setInterval(clocks,20000);

/* ---------- Forms: friendly required-field check (design only — no data is sent) ---------- */
function checkForm(f){const bad=[];f.querySelectorAll('.err').forEach(x=>x.classList.remove('err'));
  f.querySelectorAll('[required]').forEach(el=>{if(el.closest('[hidden]'))return;
    const empty=el.type==='checkbox'?!el.checked:el.type==='radio'?!f.querySelector(`[name="${el.name}"]:checked`):!String(el.value).trim();
    const badMail=el.type==='email'&&el.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value);
    if(empty||badMail){bad.push(el);(el.closest('.combo')||el.closest('.check')||el).classList.add('err')}});
  return bad}
function note(f,msg,ok){const n=f.querySelector('.form-note');if(!n)return;n.classList.toggle('ok',!!ok);n.querySelector('span').textContent=msg}
function focusBad(el){(el.closest('.combo')?el.closest('.combo').querySelector('.cb-in'):el.type==='checkbox'?el:el).focus()}
document.querySelectorAll('form.gl-form').forEach(f=>{f.noValidate=true;f.addEventListener('submit',async e=>{e.preventDefault();
  const bad=checkForm(f);if(bad.length){note(f,'Please complete the highlighted fields.');focusBad(bad[0]);return}
  if(f.dataset.send){
    const btn=f.querySelector('button');if(btn)btn.disabled=true;
    note(f,'Sending your message to customers.dkrexpressltd@gmail.com…');
    const payload={
      name:(f.querySelector('#c-name')||{}).value||'',
      email:(f.querySelector('#c-email')||{}).value||'',
      phone:(f.querySelector('#c-phone')||{}).value||'',
      subject:(f.querySelector('#c-topic')||{}).value||'Website Inquiry',
      office:(f.querySelector('#c-office')||{}).value||'Any',
      ref:(f.querySelector('#c-ref')||{}).value||'',
      message:(f.querySelector('#c-msg')||{}).value||''
    };
    const ac=typeof AbortController!=='undefined'?new AbortController():null;
    const timer=ac?setTimeout(()=>ac.abort(),4500):null;
    try{
      if(location.protocol.startsWith('http')){
        const res=await fetch('https://formsubmit.co/ajax/customers.dkrexpressltd@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(Object.assign({_subject:`DKR Contact: ${payload.subject}`,_template:'table'},payload)),signal:ac?ac.signal:undefined});
        if(res.ok){
          f.reset();
          f.querySelectorAll('.combo').forEach(c=>{const sel=c.querySelector('select'),inp=c.querySelector('.cb-in');if(sel)sel.value='';if(inp)inp.value='';c.classList.remove('has')});
          note(f,f.dataset.ok||'Thank you. Your message has been emailed to customers.dkrexpressltd@gmail.com.',true);
          if(btn)btn.disabled=false;
          return;
        }
      }
      const mailto=`mailto:customers.dkrexpressltd@gmail.com?subject=${encodeURIComponent('DKR Inquiry: '+payload.subject)}&body=${encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nOffice: ${payload.office}\nRef: ${payload.ref}\n\n${payload.message}`)}`;
      window.location.href=mailto;
      note(f,'Opened your email app to complete delivery to customers.dkrexpressltd@gmail.com.',true);
    }catch(err){note(f,'Please confirm via email (customers.dkrexpressltd@gmail.com) or WhatsApp (+234 802 992 5645).')}
    finally{if(timer)clearTimeout(timer);if(btn)btn.disabled=false}
    return}
  if(f.dataset.done){const box=document.querySelector(f.dataset.done);if(box){f.hidden=true;box.hidden=false;window.lucide&&lucide.createIcons();box.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})}}
  else note(f,f.dataset.ok||'Thank you — we received your request.',true)})});

/* password show / hide */
document.querySelectorAll('.eye').forEach(b=>b.addEventListener('click',()=>{const i=b.parentElement.querySelector('input');const show=i.type==='password';i.type=show?'text':'password';
  b.setAttribute('aria-label',show?'Hide password':'Show password');b.innerHTML=`<i data-lucide="${show?'eye-off':'eye'}"></i>`;window.lucide&&lucide.createIcons()}));
/* password strength (sign up): 6+ characters, upper, lower, number, special */
document.querySelectorAll('[data-pw]').forEach(i=>{const box=i.closest('.fld'),meter=box.querySelector('.pw-meter'),rules=box.querySelectorAll('.pw-rules li');
  const test={len:v=>v.length>=6,up:v=>/[A-Z]/.test(v),low:v=>/[a-z]/.test(v),num:v=>/\d/.test(v),sp:v=>/[^A-Za-z0-9]/.test(v)};
  i.addEventListener('input',()=>{const v=i.value;let n=0;rules.forEach(li=>{const ok=test[li.dataset.r](v);li.classList.toggle('ok',ok);n+=ok});
    meter.dataset.s=v?Math.max(1,Math.round(n/5*4)):0})});
document.querySelectorAll('[data-match]').forEach(i=>i.addEventListener('input',()=>{const o=document.querySelector(i.dataset.match);i.setCustomValidity(i.value&&o.value!==i.value?'mismatch':'')}));

/* sign up: two short steps */
(function(){const f=document.getElementById('signupForm');if(!f)return;const panes=[...f.querySelectorAll('.su-pane')],bars=[...document.querySelectorAll('.auth-steps span')],lbl=document.querySelector('.auth-steps em');
  const show=k=>{panes.forEach((p,j)=>p.hidden=j!==k);bars.forEach((b,j)=>b.classList.toggle('on',j<=k));lbl.textContent=`Step ${k+1} of ${panes.length}`;
    const first=panes[k].querySelector('input:not([type=checkbox]),.cb-in');first&&setTimeout(()=>first.focus(),60)};
  f.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{const bad=checkForm(f);if(bad.length){note(f,'Please complete the highlighted fields.');focusBad(bad[0]);return}note(f,'Step 1 saved. Now secure your account.',true);show(1)}));
  f.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>show(0)));
  f.addEventListener('submit',e=>{const p=document.getElementById('su-pass'),c=document.getElementById('su-pass2');
    const rulesOk=[...f.querySelectorAll('.pw-rules li')].every(li=>li.classList.contains('ok'));
    if(p.value&&!rulesOk){e.preventDefault();e.stopImmediatePropagation();p.classList.add('err');note(f,'Your password needs all five requirements.');p.focus();return}
    if(c.value&&c.value!==p.value){e.preventDefault();e.stopImmediatePropagation();c.classList.add('err');note(f,'The two passwords do not match.');c.focus()}},true);
  /* country → a few cities; any city can also be typed */
  const CITIES={"United States":["Atlanta","Baltimore","Boston","Chicago","Dallas","Houston","Jacksonville","Los Angeles","Miami","New York","Newark","Orlando","Savannah","Tampa"],"Lebanon":["Beirut","Byblos (Jbeil)","Jounieh","Saida","Tripoli","Tyre","Zahle"],"United Arab Emirates":["Abu Dhabi","Ajman","Dubai","Sharjah"],"Nigeria":["Abuja","Lagos","Port Harcourt"],"Ghana":["Accra","Kumasi","Tema"],"Benin":["Cotonou","Porto-Novo"],"Jordan":["Amman","Aqaba","Irbid"],"Iraq":["Baghdad","Basra","Erbil"],"Saudi Arabia":["Dammam","Jeddah","Riyadh"],"Kuwait":["Kuwait City"],"Qatar":["Doha"],"Oman":["Muscat","Sohar"],"Egypt":["Alexandria","Cairo"],"Georgia":["Batumi","Poti","Tbilisi"],"Cyprus":["Limassol","Nicosia"],"Turkey":["Istanbul","Mersin"]};
  const co=document.getElementById('su-country'),ci=document.getElementById('su-city');
  co.addEventListener('change',()=>{ci.innerHTML='<option value="">Select city</option>'+(CITIES[co.value]||[]).map(c=>`<option>${c}</option>`).join('');ci.value='';combos['su-city']&&combos['su-city'].sync()});
})();

/* rate quote wizard: service → details → contact → done */
(function(){const w=document.getElementById('wizard');if(!w)return;const panes=[...w.querySelectorAll('.wiz-pane')],dots=[...document.querySelectorAll('.wiz-steps span')];let k=0;
  const go=n=>{k=n;panes.forEach((p,j)=>p.hidden=j!==n);dots.forEach((d,j)=>{d.classList.toggle('on',j===n);d.classList.toggle('done',j<n)});
    if(n===1){const s=w.querySelector('[name=svc]:checked').value;w.querySelectorAll('[data-svc-fields]').forEach(g=>g.hidden=g.dataset.svcFields!==s);document.getElementById('wzSvc').textContent=s}
    if(n===3){const sum=document.getElementById('wzSum');const rows=[['Service',w.querySelector('[name=svc]:checked').value]];
      w.querySelectorAll('[data-sum]').forEach(el=>{if(el.closest('[data-svc-fields][hidden]'))return;const v=el.tagName==='SELECT'?(el.selectedOptions[0]&&el.value?el.selectedOptions[0].text:''):el.value;if(v)rows.push([el.dataset.sum,v])});
      sum.innerHTML=rows.map(([a,b])=>`<div><span>${a}</span><b>${b.replace(/</g,'&lt;')}</b></div>`).join('')}
    window.scrollTo({top:w.getBoundingClientRect().top+scrollY-130,behavior:reduce?'auto':'smooth'});window.lucide&&lucide.createIcons()};
  w.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.go;
    if(n>k){const pane=panes[k];const bad=[];pane.querySelectorAll('.err').forEach(x=>x.classList.remove('err'));
      pane.querySelectorAll('[required]').forEach(el=>{if(el.closest('[hidden]'))return;const empty=el.type==='radio'?!pane.querySelector(`[name="${el.name}"]:checked`):el.type==='checkbox'?!el.checked:!String(el.value).trim();
        const badMail=el.type==='email'&&el.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value);if(empty||badMail){bad.push(el);(el.closest('.combo')||el.closest('.check')||el).classList.add('err')}});
      const nt=pane.querySelector('.form-note');if(bad.length){if(nt){nt.classList.remove('ok');nt.querySelector('span').textContent=pane.dataset.msg||'Please complete the highlighted fields.'}focusBad(bad[0]);return}}
    go(n)}));
})();

/* custom clearance: show a result card once all four fields are chosen */
(function(){const f=document.getElementById('clearForm');if(!f)return;const r=document.getElementById('clearResult');
  const upd=()=>{const v=['f4a','f4b','f4c','f4d'].map(id=>document.getElementById(id).value);const ready=v.every(Boolean);r.classList.toggle('ready',ready);
    r.querySelector('b').textContent=ready?`${v[0]} ${v[1]} ${v[2]} → ${v[3]}`:'Your estimate will appear here';
    r.querySelector('p').textContent=ready?'Connect this form to your customs rates to show the duties, fees and documents for this vehicle.':'Select brand, model, year and country to view results.'};
  f.addEventListener('change',upd);f.addEventListener('submit',e=>{e.preventDefault();const bad=checkForm(f);if(bad.length){note(f,'Select brand, model, year and country to view results.');focusBad(bad[0]);return}upd();note(f,'Details selected — see the result below.',true)})})();

/* import: checklist progress */
(function(){const l=document.getElementById('docList');if(!l)return;const bar=document.getElementById('docBar'),cnt=document.getElementById('docCount'),all=l.querySelectorAll('input');
  const upd=()=>{const n=[...all].filter(i=>i.checked).length;bar.style.width=(n/all.length*100)+'%';cnt.textContent=`${n} of ${all.length} ready`};l.addEventListener('change',upd);upd()})();

/* privacy policy: highlight the section being read */
(function(){const toc=document.querySelectorAll('.toc a');if(!toc.length)return;const secs=[...toc].map(a=>document.querySelector(a.getAttribute('href')));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);toc.forEach((a,j)=>a.classList.toggle('on',j===i))}}),{rootMargin:'-30% 0px -60% 0px'});secs.forEach(s=>s&&io.observe(s))})();

/* sign in: note when coming from "Book Now" */
(function(){const n=document.getElementById('returnNote');if(!n)return;const r=new URLSearchParams(location.search).get('return');if(r){n.hidden=false;n.querySelector('span.t').textContent=r==='booknow'?'Sign in to book a shipment. You will return to Book Now after signing in.':'Sign in to continue to the member area.'}})();

/* ---------- Motion (same language as the home page) ---------- */
document.querySelectorAll('.lit').forEach(el=>{el.innerHTML=el.textContent.split(/(\s+)/).map(w=>/^\s+$/.test(w)?w:`<span class="wd">${w.split('').map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join('')});
if(window.gsap&&window.ScrollTrigger&&!reduce){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){const lenis=new Lenis({lerp:.1});window.__lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-110})}}))}
  const lightUp=el=>gsap.fromTo(el.querySelectorAll('.ch'),{fontWeight:200,color:'#C84208'},{fontWeight:800,color:getComputedStyle(el).color,duration:.9,ease:'power2.out',stagger:.03});
  const heroLit=document.querySelector('.phero .lit, .auth-box .lit');
  document.querySelectorAll('.lit').forEach(el=>{if(el===heroLit)return;gsap.set(el.querySelectorAll('.ch'),{fontWeight:200,color:'#C84208'});ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>lightUp(el)})});
  ScrollTrigger.batch('svg.lucide',{start:'top 94%',once:true,onEnter:b=>b.forEach((s,i)=>setTimeout(()=>drawIcon(s),i*40))});
  const scanReveal=(el,delay=0)=>{const img=el.querySelector('img'),scan=el.querySelector('.scan');const tl=gsap.timeline({delay});
    tl.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'power3.inOut'});if(img)tl.fromTo(img,{scale:1.25},{scale:1,duration:1.8,ease:'power3.out'},0);
    if(scan)tl.fromTo(scan,{top:'0%',opacity:1},{top:'100%',duration:1.3,ease:'power3.inOut'},0).to(scan,{opacity:0,duration:.3});return tl};
  /* page intro */
  const intro=gsap.timeline({delay:.1,defaults:{ease:'expo.out'}});
  intro.from('.phero .crumbs, .phero h1, .phero .lead, .phero-actions, .phero-stats, .auth-box > *',{y:28,opacity:0,duration:1.1,stagger:.08});
  if(heroLit)intro.add(lightUp(heroLit),.35);
  const pm=document.querySelector('.phero-media');if(pm){intro.add(scanReveal(pm),.3);gsap.from('.phero-media .chip',{y:20,opacity:0,duration:.9,delay:1.2,ease:'power3.out'})}
  const art=document.querySelector('.auth-art');if(art)gsap.from('.auth-art > *:not(img):not(.c):not(.scan)',{y:30,opacity:0,duration:1.1,stagger:.08,delay:.2,ease:'expo.out'});
  /* blocks fade up as they enter */
  ScrollTrigger.batch('[data-reveal]',{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1,stagger:.08,ease:'power3.out',overwrite:true})});
  document.querySelectorAll('.sec h2:not(.lit)').forEach(h=>gsap.from(h,{y:30,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%',once:true}}));
  document.querySelectorAll('.cta .bgimg').forEach(i=>gsap.to(i,{yPercent:12,ease:'none',scrollTrigger:{trigger:i.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  addEventListener('load',()=>ScrollTrigger.refresh());
}else{document.querySelectorAll('[data-reveal]').forEach(e=>{e.style.opacity=1;e.style.transform='none'})}
const revealed=new WeakSet(document.querySelectorAll('[data-reveal]'));
function showReveals(nodes){nodes.forEach(e=>{e.style.opacity=1;e.style.transform='none'})}
function armReveals(nodes){
  if(!nodes.length)return;
  if(window.gsap&&window.ScrollTrigger&&!reduce){
    ScrollTrigger.batch(nodes,{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1,stagger:.08,ease:'power3.out',overwrite:true})});
    ScrollTrigger.refresh();
  }else showReveals(nodes);
}
new MutationObserver(records=>{
  const added=[];
  records.forEach(rec=>rec.addedNodes.forEach(node=>{
    if(node.nodeType!==1)return;
    if(node.matches&&node.matches('[data-reveal]'))added.push(node);
    node.querySelectorAll&&node.querySelectorAll('[data-reveal]').forEach(el=>added.push(el));
  }));
  armReveals(added.filter(el=>!revealed.has(el)&&revealed.add(el)));
}).observe(document.documentElement,{childList:true,subtree:true});

document.querySelectorAll('button[aria-haspopup="dialog"]').forEach(b=>{b.addEventListener('click',()=>{location.href=b.textContent.toLowerCase().includes('talk')?'contact-us.html':'rate-quote.html';});});