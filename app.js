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
    if(kind==='character'&&item.id==='vulas')article.classList.add('vulas-index-card');
    const id=document.createElement('div');id.className='file-id';id.textContent=(kind==='character'?'ENTITY':'LOCATION')+' // '+item.id.toUpperCase();article.append(id);
    const name=document.createElement('h3');name.textContent=item.name;if(kind==='character'&&item.id==='vulas'){name.classList.add('vulas-index-name');name.dataset.text=item.name;}article.append(name);
    const affiliation=document.createElement('span');affiliation.className='tiny';affiliation.textContent=item.universe+(item.type?' • '+item.type:'');article.append(affiliation);
    const desc=document.createElement('p');desc.textContent=item.summary;article.append(desc);
    const foot=document.createElement('div');foot.className='card-foot';
    const tag=document.createElement('span');tag.className='tag '+item.status;tag.textContent=labelFor(item.status);foot.append(tag);
    const more=document.createElement('button');more.type='button';more.className='more';more.textContent=(kind==='character'&&item.id==='vulas')?'OPEN CASE TERMINAL ↗':'OPEN BRIEF ↗';
    more.addEventListener('click',()=>{if(kind==='character'&&item.id==='vulas'){window.location.assign('vulas.html');return;}showModal(item.name,item.detail,{tags:[item.universe,item.type||'Character',labelFor(item.status)],legacy:item.legacy});log('OPEN '+kind.toUpperCase()+' BRIEF :: '+item.id.toUpperCase()+'...');});
    foot.append(more);article.append(foot);return article;
  }
  function setupDirectory(kind) {
    const grid=byId('directory-grid');if(!grid)return;
    const items=kind==='character'?characters:locations;
    items.forEach(item=>grid.appendChild(makeCard(item,kind)));
    const input=byId('directory-search');const filter=byId('universe-filter');const count=byId('directory-count');const empty=byId('directory-empty');
    const vals=[...new Set(items.map(i=>i.universe))].sort((a,b)=>a.localeCompare(b));
    for(const v of vals){const o=document.createElement('option');o.value=v;o.textContent=v;filter.appendChild(o);}
    const params=new URLSearchParams(location.search);const query=params.get('search');if(query)input.value=query;
    function render(){const q=input.value.trim().toLowerCase();const uni=filter.value;let shown=0;
      for(const item of items){const match=(!uni||item.universe===uni)&&(!q||[item.name,item.summary,item.universe,item.type||'',item.related||''].join(' ').toLowerCase().includes(q));byId(item.id).hidden=!match;if(match)shown++;}
      count.textContent=shown+' / '+items.length+' records';empty.hidden=shown!==0;
    }
    input.addEventListener('input',render);filter.addEventListener('change',render);render();
  }
  setupDirectory(page==='characters'?'character':page==='locations'?'location':null);

  const searchBackdrop=byId('search-backdrop');
  function openSearch(){if(!searchBackdrop)return;searchBackdrop.hidden=false;byId('global-search').value='';displayQuickResults('');byId('global-search').focus();}
  function closeSearch(){if(searchBackdrop)searchBackdrop.hidden=true;}
  document.querySelectorAll('[data-open-search]').forEach(el=>el.addEventListener('click',openSearch));
  byId('search-close')?.addEventListener('click',closeSearch);
  searchBackdrop?.addEventListener('click',e=>{if(e.target===searchBackdrop)closeSearch();});
  function displayQuickResults(query){const container=byId('quick-results');container.replaceChildren();let n=0;
    for(const [items,kind,path] of [[characters,'ENTITY','characters.html'],[locations,'LOCATION','locations.html']]){
      for(const r of items){if(query&&![r.name,r.summary,r.universe].join(' ').toLowerCase().includes(query.toLowerCase()))continue;
        const a=document.createElement('a');a.href=(kind==='ENTITY'&&r.id==='vulas')?'vulas.html':path+'?search='+encodeURIComponent(r.name);const title=document.createElement('span');title.textContent=r.name;const detail=document.createElement('em');detail.textContent=kind+' / '+r.universe;a.append(title,detail);container.append(a);n++;if(n>=8)return;}
    }
    if(!n){const p=document.createElement('p');p.textContent='No matching preview records.';container.append(p);}
  }
  byId('global-search')?.addEventListener('input',e=>displayQuickResults(e.target.value.trim()));
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}});

  const terminal=byId('sys-terminal');const terminalBody=byId('terminal-body');const queue=[];let typing=false;
  if(window.matchMedia('(max-width: 530px)').matches){terminal.classList.add('minimized');byId('terminal-minimize').setAttribute('aria-expanded','false');}
  function log(text){queue.push(text);if(!typing)typeNext();}
  function typeNext(){if(!queue.length){typing=false;return;}typing=true;const str=queue.shift();if(!terminalBody){typing=false;return;}
    const line=document.createElement('div');line.className='code-line';const prefix=document.createElement('span');prefix.className='prompt';prefix.textContent='> ';const content=document.createElement('span');line.append(prefix,content);terminalBody.append(line);let i=0;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){content.textContent=str;terminalBody.scrollTop=terminalBody.scrollHeight;typeNext();return;}
    const step=()=>{content.textContent=str.slice(0,++i);terminalBody.scrollTop=terminalBody.scrollHeight;if(i<str.length)setTimeout(step,14);else setTimeout(typeNext,160);};step();
  }
  byId('terminal-minimize')?.addEventListener('click',()=>{terminal.classList.toggle('minimized');const open=!terminal.classList.contains('minimized');byId('terminal-minimize').setAttribute('aria-expanded',String(open));});
  byId('terminal-replay')?.addEventListener('click',()=>{safeStore.set('glitchspace.boot','');startBoot(true);});
  const initialLog={home:['DASHBOARD READY...','CHARACTER + LOCATION INDEXES AVAILABLE...'],characters:['MOUNTING CHARACTER ARCHIVES...','ENTITY RECORDS READY FOR PREVIEW...'],locations:['MOUNTING LOCATION ARCHIVES...','GEOGRAPHIC RECORDS READY FOR PREVIEW...'],connections:['CONNECTION MATRIX MODULE NOT YET INSTALLED...'],restricted:['RESTRICTED FILES MODULE NOT YET INSTALLED...']};

  const entry=byId('page-entry');
  const entryConfig={
    home:{title:'OVERVIEW',path:'/ARCHIVE/OVERVIEW',command:'LOAD DASHBOARD',check:'VERIFY ARCHIVE INDEX'},
    characters:{title:'CHARACTER ARCHIVES',path:'/ARCHIVE/CHARACTERS',command:'OPEN ENTITY REGISTRY',check:'VERIFY ENTITY RECORDS'},
    locations:{title:'LOCATION ARCHIVES',path:'/ARCHIVE/LOCATIONS',command:'OPEN LOCATION REGISTRY',check:'VERIFY LOCATION RECORDS'},
    connections:{title:'CONNECTION MATRIX',path:'/ARCHIVE/CONNECTIONS',command:'OPEN MATRIX INTERFACE',check:'CHECK MODULE AVAILABILITY'},
    restricted:{title:'RESTRICTED FILES',path:'/ARCHIVE/RESTRICTED',command:'REQUEST FILE ACCESS',check:'CHECK MODULE AVAILABILITY'}
  };
  let entryVersion=0;
  function finishEntry(){
    entryVersion++;
    if(entry)entry.hidden=true;
    (initialLog[page]||initialLog.home).forEach(log);
  }
  function startEntry(){
    if(!entry||window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishEntry();return;}
    const config=entryConfig[page]||entryConfig.home;
    byId('entry-title').textContent=config.title;
    byId('entry-path').textContent=config.path;
    const lines=byId('entry-code');lines.replaceChildren();
    entry.hidden=false;
    const version=++entryVersion;
    const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const run=async()=>{
      for(const command of [config.command+'...',config.check+'...']){
        if(version!==entryVersion)return;
        const line=document.createElement('div');lines.append(line);
        for(let i=1;i<=command.length;i++){
          if(version!==entryVersion)return;
          line.textContent=command.slice(0,i);
          await sleep(14);
        }
        await sleep(140);
      }
      await sleep(170);
      if(version===entryVersion)finishEntry();
    };
    run();
  }
  byId('entry-skip')?.addEventListener('click',finishEntry);

  const boot=byId('boot');let bootVersion=0;
  function finishBoot(){bootVersion++;if(boot)boot.hidden=true;safeStore.set('glitchspace.boot','yes');(initialLog[page]||initialLog.home).forEach(log);}
  function startBoot(force=false){if(!boot)return startEntry();const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(safeStore.get('glitchspace.boot')==='yes'&&!force){startEntry();return;}
    if(reduced){finishBoot();return;}
    boot.hidden=false;const content=byId('boot-lines');content.replaceChildren();const lines=['INITIALISING GLITCHSPACE.SYS...','MOUNTING ENTITY REGISTRY...','MOUNTING LOCATION ARCHIVES...','LOADING PXL NODE...','LINK ESTABLISHED...'];const version=++bootVersion;
    const run=async()=>{for(const l of lines){if(version!==bootVersion)return;const d=document.createElement('div');content.append(d);for(let n=0;n<=l.length;n++){if(version!==bootVersion)return;d.textContent=l.slice(0,n);await new Promise(resolve=>setTimeout(resolve,19));}await new Promise(resolve=>setTimeout(resolve,180));}await new Promise(resolve=>setTimeout(resolve,280));if(version===bootVersion)finishBoot();};run();
  }
  byId('boot-skip')?.addEventListener('click',finishBoot);
  startBoot();

  const bubble=byId('pxl-bubble');
  byId('pxl-toggle')?.addEventListener('click',()=>{bubble.hidden=!bubble.hidden;if(!bubble.hidden)log('PXL NODE RESPONDING...');});
  byId('pxl-close')?.addEventListener('click',()=>bubble.hidden=true);
  document.querySelectorAll('[data-placeholder]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showModal('MODULE NOT YET BUILT','This interface has been reserved for a later development phase. The current prototype links only to real, available archive screens.',{tags:['PLANNED MODULE']});}));
})();
