/* GLITCHSPACE.SYS — Public early-access build 0.1
 * No framework, external requests, or third-party services required.
 * Registry summaries are editorial placeholders; not a substitute for canonical dossiers.
 */
(() => {
  'use strict';
  const characters = [
    {id:'tezla',name:'Tezla Park',universe:'Original',status:'working',summary:'Foundational original character. His origin and abilities are being reconciled.',detail:'Tezla Park is one of the foundational characters in the archive. His expanded origin dossier is being prepared.',legacy:'https://naequarwe.github.io/Case%20studies/Cases/Tezla_Park.html'},
    {id:'vulas',name:'Vulas Park',universe:'Multiverse',status:'restricted',summary:'Multiple fictional incarnations and incompatible case observations.',detail:'A multi-record entity with several separate fictional incarnations. The original website contains a firstborn vampire case study; other incarnations will retain independent continuity.',legacy:'https://naequarwe.github.io/Case%20studies/Cases/Vulas_Park.html'},
    {id:'lucky',name:'Major Lucky',universe:'Star Wars',status:'working',summary:'Original clone trooper character. Dossier awaits canon review.',detail:'Major Lucky is a clone-trooper original character set within the Star Wars universe. This record has not yet been fully reconciled.'},
    {id:'ghost',name:'Ghost / Unit 07',universe:'Need for Speed',status:'working',summary:'Rockport racer who later served as a police officer.',detail:'Ghost has a defined racer-era blue Corvette C6 and police-era black C6.R. His full lore and chronology will be added to the individual dossier.'},
    {id:'naequarwe',name:'Naequarwe',universe:'The Elder Scrolls',status:'legacy',summary:'Bosmeri vampire, archer and protector of forests near Falkreath.',detail:'The original folio identifies Naequarwe as a Bosmeri vampire from Eldenroot. The older Dragonborn case study will be consolidated here.',legacy:'https://naequarwe.github.io/Case%20studies/Cases/Dragonborn.html'},
    {id:'aldair',name:'Aldair',universe:'Riftbound',status:'working',summary:'Second conduit, bearing the weight of the Rift’s imbalance.',detail:'Aldair is central to Riftbound and must retain his own narrative importance. His dossier will be composed from approved story canon.'},
    {id:'wraith',name:'Max / Wraith',universe:'Riftbound',status:'working',summary:'Aldair and Irgid’s son. Precision Rift manoeuvres; future conduit.',detail:'Max, nicknamed Wraith, focuses on exact Rift manoeuvres. Unlike Aldair, his relationship to Rift energy is marked by accumulating fatigue. His backstory is being reworked.'},
    {id:'glitch',name:'Glitch',universe:'GlitchOut Co.',status:'working',summary:'Cyber-fox companion and assistant from Glitch-Core.',detail:'Glitch is a distinct cyber-fox assistant. Future Glitch-Core integration is planned, but is not required for this static archive.'},
    {id:'pxl',name:'PXL Node',universe:'GlitchSpace',status:'working',summary:'The archive’s small robotic-cat navigation companion.',detail:'PXL Node is the GlitchSpace-native guide, visually related to Pixel but separate from the assistant and from Glitch.'},
    {id:'shadow',name:'Shadow',universe:'Borderlands',status:'working',summary:'Original Vault Hunter, also called the Containment Specialist.',detail:'Shadow is the Borderlands original character previously discussed. His full combat role and history need a canonical dossier.'},
    {id:'celgal',name:'Celgal Sharpshooter',universe:'Warframe',status:'legacy',summary:'Tenno precision operative, associated with Limbo (Limina).',detail:'Celgal’s uploaded profile establishes the Drifter name Axiom, a precision-control combat doctrine and conditional reactivation status.'},
    {id:'vaelis',name:'Vaelis Thorne',universe:'Dungeons & Dragons',status:'working',summary:'Tabletop original character. Source details to be recovered.',detail:'Vaelis Thorne comes from the Dungeons & Dragons character work. His verified dossier is still being assembled.'}
  ];
  const locations = [
    {id:'rockport',name:'Rockport',universe:'Need for Speed',type:'City / setting',status:'legacy',summary:'Central setting for Ghost’s racer-era and subsequent police career.',detail:'Rockport is the principal city associated with Ghost’s Most Wanted-era story. Additional districts and story events will be linked after canon review.',related:'Ghost / Unit 07'},
    {id:'eldenroot',name:'Eldenroot',universe:'The Elder Scrolls',type:'City',status:'legacy',summary:'Recorded birthplace of Naequarwe in Valenwood.',detail:'Naequarwe’s original folio identifies Eldenroot as his birthplace and describes his early life and archery training there.',related:'Naequarwe'},
    {id:'falkreath',name:'Falkreath Forests',universe:'The Elder Scrolls',type:'Woodland region',status:'legacy',summary:'The forests near Falkreath where Naequarwe became a protector.',detail:'According to his original folio, Naequarwe lived in a magically shaped tree dwelling near Falkreath and protected the surrounding forest.',related:'Naequarwe'},
    {id:'skyrim',name:'Skyrim',universe:'The Elder Scrolls',type:'Province',status:'legacy',summary:'Province reached by Naequarwe after leaving Valenwood.',detail:'The original folio follows Naequarwe from Eldenroot to Skyrim, including his work as an Imperial scout and forest protector.',related:'Naequarwe'},
    {id:'valenwood',name:'Valenwood',universe:'The Elder Scrolls',type:'Province',status:'legacy',summary:'Homeland of Naequarwe and the Green Pact traditions he follows.',detail:'Naequarwe’s birthplace of Eldenroot is in Valenwood. His original folio describes a continuing commitment to the Green Pact.',related:'Naequarwe'}
  ];
  const byId = id => document.getElementById(id);
  const page = document.body.dataset.page || 'home';
  const labelFor = s => s==='restricted'?'CLASSIFIED':s==='legacy'?'SOURCE FILE':s==='pending'?'PENDING':'IN DEVELOPMENT';
  const safeStore = {get(key){try{return sessionStorage.getItem(key);}catch{return null;}},set(key,v){try{sessionStorage.setItem(key,v);}catch{}}};

  function showModal(title, body, opts={}) {
    const backdrop=byId('modal-backdrop');if(!backdrop)return;
    byId('modal-title').textContent=title;
    byId('modal-description').textContent=body;
    const meta=byId('modal-meta');meta.replaceChildren();
    for(const t of (opts.tags||[])){const span=document.createElement('span');span.className='tag'+(t==='CLASSIFIED'?' restricted':'');span.textContent=t;meta.appendChild(span);}
    const link=byId('modal-link');
    if(opts.legacy){link.href=opts.legacy;link.hidden=false;}else{link.hidden=true;link.removeAttribute('href');}
    backdrop.hidden=false;document.body.style.overflow='hidden';byId('modal-close').focus();
  }
  function closeModal(){const backdrop=byId('modal-backdrop');if(!backdrop)return;backdrop.hidden=true;document.body.style.overflow='';}
  byId('modal-close')?.addEventListener('click',closeModal);
  byId('modal-backdrop')?.addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeSearch();}});

  function makeCard(item,kind) {
    const article=document.createElement('article');article.className='dossier-card';article.id=item.id;
    const id=document.createElement('div');id.className='file-id';id.textContent=(kind==='character'?'ENTITY':'LOCATION')+' // '+item.id.toUpperCase();article.append(id);
    const name=document.createElement('h3');name.textContent=item.name;article.append(name);
    const affiliation=document.createElement('span');affiliation.className='tiny';affiliation.textContent=item.universe+(item.type?' • '+item.type:'');article.append(affiliation);
    const desc=document.createElement('p');desc.textContent=item.summary;article.append(desc);
    const foot=document.createElement('div');foot.className='card-foot';
    const tag=document.createElement('span');tag.className='tag '+item.status;tag.textContent=labelFor(item.status);foot.append(tag);
    const more=document.createElement('button');more.type='button';more.className='more';more.textContent='OPEN BRIEF ↗';
    more.addEventListener('click',()=>{showModal(item.name,item.detail,{tags:[item.universe,item.type||'Character',labelFor(item.status)],legacy:item.legacy});log('OPEN '+kind.toUpperCase()+' BRIEF :: '+item.id.toUpperCase()+'...');});
    foot.append(more);article.append(foot);return article;
  }
  function setupDirectory(kind) {
    const grid=byId('directory-grid');if(!grid)return;
    const items=kind==='character'?characters:locations;
    items.forEach(item=>grid.appendChild(makeCard(item,kind)));
    const input=byId('directory-search');const filter=byId('universe-filter');const count=byId('directory-count');const empty=byId('directory-empty');
    const vals=[...new Set(items.map(i=>i.universe))].sort((a,b)=>a.localeCompare(b));
    for(const v of vals){const o=document.createElement('option');o.value=v;o.textContent=v;filter.appendChild(o);}
