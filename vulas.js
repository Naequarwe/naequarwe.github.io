/* GLITCHSPACE.SYS — fictional, source-led Vulas case terminal.
 * Corrupted glyphs represent missing information, not actual text in another language.
 */
(() => {
  'use strict';
  const byId=id=>document.getElementById(id);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alphabet=Array.from('ヰヱヲカナミリヌレモメフサシツテトコヤラワギЖФЯШЦЧΨΞΣΔ');
  const corruptNodes=Array.from(document.querySelectorAll('[data-corrupt]'));
  const garble=length=>Array.from({length},()=>alphabet[Math.floor(Math.random()*alphabet.length)]).join('');
  const shiftGlyphs=()=>{
    if(document.hidden||reduced||document.body.classList.contains('v-stable'))return;
    for(const node of corruptNodes){
      if(Math.random()<0.68)node.textContent=garble(Number(node.dataset.length)||10);
    }
  };
  if(!reduced)setInterval(shiftGlyphs,760);
  const overlay=byId('v-boot');
  const lines=byId('v-boot-lines');
  let sequence=0;
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  let burstTimer;
  function signalBurst(){
    if(reduced||document.body.classList.contains('v-stable'))return;
    clearTimeout(burstTimer);
    document.body.classList.remove('v-burst');
    void document.body.offsetWidth;
    document.body.classList.add('v-burst');
    burstTimer=setTimeout(()=>document.body.classList.remove('v-burst'),170);
  }
  const stabilise=byId('v-stabilise');
  stabilise?.addEventListener('click',()=>{
    const stable=document.body.classList.toggle('v-stable');
    document.body.classList.remove('v-burst');
    stabilise.setAttribute('aria-pressed',String(stable));
    stabilise.textContent=stable?'RESTORE INTERFERENCE':'STABILISE SIGNAL';
  });
  function writeLog(){
    const log=byId('v-log-lines');
    if(!log)return;
    log.replaceChildren();
    for(const line of ['> OPEN ENTITY / VULAS PARK...','> SOURCE / LEGACY CASE STUDY...','> RECOVERY MODE / SAFE LOAD...','> DECODER STATUS / INCOMPATIBLE ENCODING...','> RECOVERED FRAGMENTS / PARTIAL DATA...']){
      const el=document.createElement('div');el.textContent=line;log.append(el);
    }
  }
  function closeTerminal(){
    sequence++;
    overlay.hidden=true;
    overlay.classList.remove('v-boot-error','v-boot-safe');
    document.body.classList.remove('v-burst');
    writeLog();
    byId('v-replay')?.focus({preventScroll:true});
  }
  async function openTerminal(){
    sequence++;
    const runId=sequence;
    lines.replaceChildren();
    overlay.classList.remove('v-boot-error','v-boot-safe');
    overlay.hidden=false;
    signalBurst();
    const skip=byId('v-boot-skip');
    if(reduced){closeTerminal();return;}
    skip.focus({preventScroll:true});
    const cmds=[
      'ESTABLISHING ISOLATED CASE TERMINAL...',
      'REQUESTING ENTITY RECORD / 001...',
      'RECORD DATA CORRUPTION…',
      'ATTEMPTING LOAD IN SAFE MODE…',
      'SAFE MODE SUCCESSFUL…',
      'CHARACTER ENCODING MISMATCH // '+garble(8)+'...',
      'RECOVERING DATA...'
    ];
    for(let step=0;step<cmds.length;step++){
      if(runId!==sequence)return;
      const cmd=cmds[step];
      // The first four messages are all damaged. Safe mode restores a stable
      // display; the encoding mismatch that follows is informational, not another failure.
      if(step===2){
        overlay.classList.add('v-boot-error');
        signalBurst();
      }else if(step===3){
        signalBurst();
      }else if(step===4){
        overlay.classList.remove('v-boot-error');
        overlay.classList.add('v-boot-safe');
        document.body.classList.remove('v-burst');
      }
      const div=document.createElement('div');
      if(step<4)div.classList.add('v-boot-glitched-line');
      if(step===2)div.classList.add('v-boot-corruption-line');
      const visible=document.createElement('span');
      visible.className='v-terminal-text';
      div.appendChild(visible);
      lines.appendChild(div);
      for(let i=1;i<=cmd.length;i++){
        if(runId!==sequence)return;
        visible.textContent=cmd.slice(0,i);
        if(step<4)visible.dataset.text=visible.textContent;
        await sleep(13);
      }
      await sleep(step===2?280:step===4?260:140);
    }
    await sleep(260);
    if(runId===sequence)closeTerminal();
  }
  byId('v-boot-skip')?.addEventListener('click',closeTerminal);
  byId('v-replay')?.addEventListener('click',openTerminal);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!overlay.hidden)closeTerminal();
  });
  openTerminal();
})();
