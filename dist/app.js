const icons={
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  phone:'<path d="m8 3 3 5-2.5 2.5a14 14 0 0 0 5 5L16 13l5 3-1 4c-1 3-8 0-12-4S1 5 4 4z"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  chevron:'<path d="m7 10 5 5 5-5"/>',
  bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
  'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="m5 12 4 4 10-10"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
  microscope:'<path d="m9 3 5 3-5 9-5-3 5-9ZM8 15l-1 2M14 9c7 0 9 11-1 11H6M4 22h16M14 20v2"/>',
  heart:'<path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-5 5 8 15 8 15S25 10 20 5Z"/><path d="M3 12h5l2-4 3 8 2-4h6"/>',
  drop:'<path d="M12 2S4 11 4 15a8 8 0 0 0 16 0c0-4-8-13-8-13Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
  kidney:'<path d="M8 3C2 3 1 16 6 20c4 3 8-3 5-6-2-2-4 0-3-4 1-4 2-7 0-7ZM16 3c6 0 7 13 2 17-4 3-8-3-5-6 2-2 4 0 3-4-1-4-2-7 0-7Z"/>',
  liver:'<path d="M3 11c2-5 7-6 13-6 4 0 6 3 5 6-1 3-5 2-8 5-4 4-11 5-10-5Z"/><path d="M15 5c-2 4 0 7-2 11"/>',
  shield:'<path d="m12 3 8 3v6c0 6-8 10-8 10s-8-4-8-10V6l8-3Z"/><path d="M8 12h8M12 8v8"/>',
  flower:'<path d="M12 9C7 1 3 5 7 11c-8-1-8 5 0 5-2 8 5 9 5 1 5 8 10 3 5-2 8-2 6-8-1-5 3-7-3-9-4-1Z"/>',
  fullbody:'<circle cx="12" cy="4" r="2"/><path d="M8 22v-7L5 9h14l-3 6v7M8 9V7h8v2M12 15v7"/>',
  file:'<path d="M14 2H5v20h14V7l-5-5ZM14 2v6h5M8 12h8M8 16h8"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  home:'<path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5M17 3v5M3 11h18M8 15h2M14 15h2M8 18h2"/>',
  headset:'<path d="M4 14v-3a8 8 0 0 1 16 0v6c0 4-4 5-8 5M4 12H2v7h5v-7H4ZM20 12h2v7h-5v-7h3Z"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.shield}</svg>`;}
function renderIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});}
renderIcons();
const categories=[['Full body checkup','fullbody'],['Diabetic care','drop'],['Cardiac care','heart'],['Kidney care','kidney'],['Liver care','liver'],['General wellness','shield'],['Specialised care','flower']];
const categoryIcon=Object.fromEntries(categories);
// Helpers are shared by the hero and catalogue so search stays in sync.
function setSearchValue(value){
  document.querySelector('#search').value=value;
  document.querySelector('#catalogue-search').value=value;
}
function updateSearch(value,navigate=false){
  setSearchValue(value);
  const term=value.trim().toLowerCase();
  if(term){
    const packagesMatch=catalogue.packages.some(item=>matches(item,term));
    const testsMatch=catalogue.tests.some(item=>matches(item,term));
    if(!packagesMatch&&testsMatch&&activeTab!=='tests')setTab('tests',true);
    else if(packagesMatch&&!testsMatch&&activeTab!=='packages')setTab('packages',true);
  }
  limit=6;
  renderCards();
  if(navigate)qs('#catalogue').scrollIntoView({behavior:scrollBehavior()});
}
function renderConcerns(){
  qs('#concern-list').innerHTML=categories.map(([name,symbol])=>{
    const prices=catalogue.packages.filter(item=>item.category===name).map(item=>item.price);
    const price=prices.length?`<span class="concern-price">From ${money(Math.min(...prices))}</span>`:'';
    return `<button class="concern" data-category="${name}"><span class="concern-icon">${icon(symbol)}</span><span class="concern-name">${name==='Specialised care'?'More health checks':name}</span>${price}</button>`;
  }).join('');
}
function updateSelectionDock(){
  const items=selection.map(id=>allItems().find(item=>item.id===id)).filter(Boolean);
  qs('#selection-dock').hidden=!items.length;
  qs('#dock-count').textContent=`${items.length} ${items.length===1?'health check':'health checks'} selected`;
  qs('#dock-total').textContent=`${money(items.reduce((total,item)=>total+item.price,0))} estimated total`;
}
function closeDialog(dialog){
  if(!dialog.open||dialog.dataset.closing)return;
  if(motionPreference.matches||!dialog.animate){dialog.close();return;}
  dialog.dataset.closing='true';
  const end=dialog.classList.contains('drawer')?'translateX(35px)':'translateY(12px) scale(.98)';
  const animation=dialog.animate([{opacity:1,transform:'none'},{opacity:0,transform:end}],{duration:180,easing:'ease-in'});
  animation.finished.catch(()=>{}).finally(()=>{
    if(dialog.open)dialog.close();
    delete dialog.dataset.closing;
  });
}
const qs=s=>document.querySelector(s);
const money=n=>'₹'+n.toLocaleString('en-IN');
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior=()=>motionPreference.matches?'auto':'smooth';
let revealObserver;
let catalogue={packages:[],tests:[]},activeTab='packages',limit=6,selection=[],centre='Bhimavaram',toastTimer;
try{const stored=JSON.parse(localStorage.getItem('medstrings-selection')||'[]');if(Array.isArray(stored))selection=stored.filter(x=>typeof x==='string');const saved=localStorage.getItem('medstrings-centre');if(['Bhimavaram','Malkipuram'].includes(saved))centre=saved;}catch{}
qs('#current-location').textContent=centre;qs('#location-button').setAttribute('aria-label','Choose centre, current: '+centre);
qs('#year').textContent=new Date().getFullYear();
const allItems=()=>[...catalogue.packages,...catalogue.tests];
function persist(){try{localStorage.setItem('medstrings-selection',JSON.stringify(selection));localStorage.setItem('medstrings-centre',centre);}catch{}}
function toast(message){qs('#toast').textContent=message;qs('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>qs('#toast').classList.remove('show'),2400);}
function toggleItem(id){if(selection.includes(id)){selection=selection.filter(x=>x!==id);toast('Removed from your selection');}else{selection.push(id);toast('Added to your selection');}persist();updateSelection();if(!motionPreference.matches&&qs('#bag-count').animate)qs('#bag-count').animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:330,easing:'ease-out'});}
function updateSelection(){updateSelectionDock();document.querySelectorAll('.add-button').forEach(button=>{const added=selection.includes(button.dataset.add);const item=allItems().find(x=>x.id===button.dataset.add);button.classList.toggle('added',added);button.setAttribute('aria-pressed',String(added));button.setAttribute('aria-label',(added?'Remove ':'Add ')+(item?.name||''));button.innerHTML=icon(added?'check':'plus')+'<span class="add-label">'+(added?'Added':'Add')+'</span>';});qs('#bag-count').textContent=selection.length;qs('#bag-button').setAttribute('aria-label',`Open selected tests, ${selection.length} items`);if(qs('#bag-dialog').open)renderBag();if(qs('#details-dialog').open){const b=qs('#details-content [data-add]');if(b){const yes=selection.includes(b.dataset.add);b.textContent=yes?'Remove from selection':'Add to selection';}}}
function categoryOptions(){const values=activeTab==='packages'?categories.map(x=>x[0]):[...new Set(catalogue.tests.map(x=>x.category))];qs('#category').replaceChildren(...['All categories',...values].map((c,i)=>{const option=document.createElement('option');option.value=i?c:'';option.textContent=c;return option;}));}
function setTab(tab,keepQuery=false){activeTab=tab;limit=6;qs('#category').value='';categoryOptions();document.querySelectorAll('[data-tab]').forEach(b=>{const yes=b.dataset.tab===tab;b.setAttribute('aria-selected',yes);b.tabIndex=yes?0:-1;});qs('#results-panel').setAttribute('aria-labelledby',tab+'-tab');qs('#level-filter').hidden=tab==='tests';qs('.catalogue-section .text-link').href=tab==='tests'?'assets/test-pricelist.pdf':'assets/wellness-packages.pdf';qs('.catalogue-section .text-link').innerHTML=icon('download')+(tab==='tests'?' Download test price list':' Download package list');qs('#mobile-level-toggle').hidden=tab==='tests';if(!keepQuery)setSearchValue('');renderCards();}
function matches(item,term){const text=(item.name+' '+item.category+' '+item.id+' '+item.level).toLowerCase();return term.split(/\s+/).every(word=>text.includes(word));}
function filteredItems(){const term=qs('#search').value.trim().toLowerCase(),category=qs('#category').value,budget=Number(qs('#budget').value),levels=[...document.querySelectorAll('[name=level]:checked')].map(x=>x.value);let items=catalogue[activeTab].filter(x=>matches(x,term)&&(!category||x.category===category)&&(!budget||x.price<budget)&&(activeTab==='tests'||!levels.length||levels.includes(x.level)));const sort=qs('#sort').value;if(sort==='price-low')items.sort((a,b)=>a.price-b.price);if(sort==='price-high')items.sort((a,b)=>b.price-a.price);if(sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name));if(sort==='recommended'&&activeTab==='packages'){const preferred=['MW-G01','MW-D02','MW-P01','MW-C02','MW-K01','MW-L01'];items.sort((a,b)=>(preferred.includes(a.id)?preferred.indexOf(a.id):100)-(preferred.includes(b.id)?preferred.indexOf(b.id):100));}return items;}
function renderCards(animate=true,start=0){const items=filteredItems();qs('#result-count').textContent=`${items.length} ${activeTab==='packages'?'wellness package':'individual test'}${items.length===1?'':'s'}${items.length===catalogue[activeTab].length?' to explore':' found'}`;const term=qs('#search').value.trim();qs('#search-term').textContent=term?`Search: “${term}”`:'';const grid=qs('#cards-grid');grid.setAttribute('aria-busy','false');grid.innerHTML='';items.slice(0,limit).forEach((item,index)=>{const card=document.createElement('article');card.className='package-card';if(animate&&index>=start&&!motionPreference.matches){card.classList.add('card-enter');card.style.setProperty('--card-delay',Math.min(index-start,5)*45+'ms');card.addEventListener('animationend',()=>card.classList.remove('card-enter'),{once:true});}card.dataset.level=item.level;card.innerHTML=`<div class="card-top"><span class="card-symbol">${icon(categoryIcon[item.category]||'microscope')}</span><span class="level-pill">${item.level}</span></div><h3><button class="card-title" data-details="${item.id}"></button></h3><p class="card-category"></p><div class="card-bottom"><div class="price-group"><span class="price-label">${activeTab==='tests'?'MRP':'Package price'}</span><span class="card-price">${money(item.price)}</span></div><button class="add-button ${selection.includes(item.id)?'added':''}" data-add="${item.id}" aria-label="${selection.includes(item.id)?'Remove':'Add'} ${item.name}" aria-pressed="${selection.includes(item.id)}">${icon(selection.includes(item.id)?'check':'plus')}<span class="add-label">${selection.includes(item.id)?'Added':'Add'}</span></button></div>`;card.querySelector('.card-title').textContent=item.name;card.querySelector('.card-category').textContent=item.category;grid.append(card);});if(!items.length){grid.innerHTML='<div class="empty-results"><h3>Let’s try another search.</h3><p>No matches for these filters. Try a test name or reset your filters.</p><button class="button outline" id="empty-reset">Reset filters</button></div>';}qs('#show-more').hidden=items.length<=limit;qs('#show-more').textContent=`Show more ${activeTab==='packages'?'packages':'tests'} (${items.length-limit} more)`;document.querySelectorAll('.concern').forEach(b=>b.classList.toggle('selected',b.dataset.category===qs('#category').value));}
function reset(){setSearchValue('');qs('#category').value='';qs('#budget').value='0';qs('#sort').value='recommended';document.querySelectorAll('[name=level]').forEach(x=>x.checked=false);limit=6;renderCards();}
function openDetails(id){const item=allItems().find(x=>x.id===id);if(!item)return;const isPackage=id.startsWith('MW');qs('#details-content').innerHTML=`<span class="drawer-eyebrow">${isPackage?'Wellness package':'Diagnostic test'} · ${item.id}</span><h2 class="detail-name"></h2><div class="detail-meta"><span class="detail-category"></span><span>${item.level}</span></div><div class="detail-price">${money(item.price)}</div><div class="detail-info"><strong>${isPackage?'A health check chosen around you.':'Know before your appointment.'}</strong><p>${isPackage?'This package is part of the Medstrings MW wellness series. Our care team can walk you through the tests included and help you decide whether it meets your needs.':'Our care team can confirm sample requirements, preparation and availability for this test.'}</p></div><p class="drawer-note">Please confirm ${isPackage?'test inclusions, ':''}fasting requirements, collection options and report turnaround time with our care team before booking.</p><button class="button primary" data-add="${item.id}">${selection.includes(id)?'Remove from selection':'Add to selection'}</button><a class="button outline" href="tel:+919491650505">Ask our care team</a><p class="drawer-note">Listed price from the Medstrings ${isPackage?'wellness package':'test'} rate card. Your booking is confirmed directly by the care team.</p>`;qs('.detail-name').textContent=item.name;qs('.detail-category').textContent=item.category;qs('#details-dialog .drawer-header>span').textContent=isPackage?'Package details':'Test details';qs('#details-dialog').showModal();}
function renderBag(){const items=selection.map(id=>allItems().find(x=>x.id===id)).filter(Boolean);const root=qs('#bag-content');if(!items.length){root.innerHTML=`<div class="bag-empty">${icon('bag')}<h3>A healthy start awaits.</h3><p>Add a test or wellness package to start your enquiry.</p><button class="button primary" data-close="bag-dialog">Explore the catalogue</button></div>`;return;}root.innerHTML='<div class="bag-items"></div>';items.forEach(item=>{const el=document.createElement('article');el.className='bag-item';el.innerHTML=`<div><h3></h3><small>${item.id} · ${item.level}</small></div><div><strong>${money(item.price)}</strong><button class="remove-button" data-add="${item.id}">Remove</button></div>`;el.querySelector('h3').textContent=item.name;root.firstChild.append(el);});const total=items.reduce((n,x)=>n+x.price,0);const summary=document.createElement('div');summary.innerHTML=`<div class="bag-total"><span>Estimated total</span><span>${money(total)}</span></div><p class="bag-location">Preferred centre: ${centre}</p><p class="drawer-note">Ready for your next step? Contact the Medstrings care team to confirm availability, any collection charges and your appointment.</p><a class="button primary" href="tel:+919491650505">Call to book · 94916 50505</a><a class="button whatsapp-button" id="whatsapp-enquiry" target="_blank" rel="noopener">Continue on WhatsApp</a><p class="drawer-note">This starts an enquiry. No payment is taken here, and an appointment is confirmed only by the care team.</p>`;root.append(summary);const message=`Hello Medstrings, I would like to enquire about booking at ${centre}:\n\n${items.map(x=>`${x.name} (${x.id}) — ${money(x.price)}`).join('\n')}\n\nEstimated total: ${money(total)}. Please confirm availability, preparation and collection options.`;qs('#whatsapp-enquiry').href='https://wa.me/919491650505?text='+encodeURIComponent(message);}
function searchAndNavigate(){updateSearch(qs('#search').value,true);}
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.dataset.add){toggleItem(button.dataset.add);return;}if(button.dataset.details){openDetails(button.dataset.details);return;}if(button.dataset.close){closeDialog(qs('#'+button.dataset.close));return;}if(button.dataset.tab){setTab(button.dataset.tab,true);return;}if(button.dataset.search){setSearchValue(button.dataset.search);qs('#category').value='';qs('#budget').value='0';document.querySelectorAll('[name=level]').forEach(x=>x.checked=false);searchAndNavigate();return;}if(button.dataset.category){setTab('packages');qs('#category').value=button.dataset.category;renderCards();qs('#catalogue').scrollIntoView({behavior:scrollBehavior()});return;}if(button.dataset.location){centre=button.dataset.location;qs('#current-location').textContent=centre;qs('#location-button').setAttribute('aria-label','Choose centre, current: '+centre);persist();qs('#location-dialog').close();toast('Preferred centre: '+centre);return;}if(button.id==='empty-reset')reset();});
qs('#search-form').addEventListener('submit',event=>{event.preventDefault();searchAndNavigate();});
['#search','#catalogue-search'].forEach(selector=>qs(selector).addEventListener('input',event=>updateSearch(event.target.value)));
qs('#catalogue-search').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();updateSearch(event.target.value,true);}});
['#category','#budget','#sort'].forEach(s=>qs(s).addEventListener('change',()=>{limit=6;renderCards();}));
qs('#level-filter').addEventListener('change',()=>{limit=6;renderCards();});qs('#reset-filters').addEventListener('click',reset);
qs('#show-more').addEventListener('click',()=>{const start=limit;limit+=9;renderCards(true,start);});
qs('#bag-button').addEventListener('click',()=>{renderBag();qs('#bag-dialog').showModal();});qs('#location-button').addEventListener('click',()=>qs('#location-dialog').showModal());
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog(dialog);}}));
document.querySelector('.tabs').addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const tab=event.key==='Home'?'packages':event.key==='End'?'tests':activeTab==='packages'?'tests':'packages';setTab(tab,true);qs('#'+tab+'-tab').focus();}});
renderConcerns();
fetch('catalogue.json').then(response=>{if(!response.ok)throw new Error('Catalogue unavailable');return response.json();}).then(data=>{catalogue=data;selection=selection.filter(id=>allItems().some(x=>x.id===id));persist();categoryOptions();renderConcerns();renderCards();updateSelection();}).catch(()=>{qs('#cards-grid').setAttribute('aria-busy','false');qs('#result-count').textContent='The catalogue could not be loaded.';qs('#cards-grid').innerHTML='<div class="empty-results"><h3>Our care team is here to help.</h3><p>Please call for package details and test prices.</p><a class="button primary" href="tel:+919491650505">Call 94916 50505</a></div>';});
