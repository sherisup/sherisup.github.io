// Replays the "generate me 10 meta creatives" flow on the captured Ryze UI. Press R to replay.
(function(){
document.documentElement.style.visibility='hidden';
const CFG=Object.assign({statics:'../statics'},window.DEMO_CFG||{});
const EXT=CFG.ext||(location.hostname.endsWith('vercel.app')?'.jpg':'.png');
const UP=CFG.upload||'img/upload.png', META=CFG.meta||'img/meta.svg', ADSM=CFG.adsmanager||'../adsmanager/live.html?animate=1', COUNT=CFG.count||10, UNIT=Object.assign({kpi:'Purchases',per:'sales'},CFG.unit||{});
document.querySelectorAll('[data-slot="sidebar-gap"]').forEach(g=>g.style.setProperty('width',CFG.narrow?'3rem':'16rem','important'));
if(CFG.narrow){const sb=document.querySelector('[data-slot="sidebar"]'); if(sb){sb.dataset.state='collapsed'; sb.dataset.collapsible='icon'}}
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const byText=(txt,sel='*')=>$$(sel).find(e=>e.children.length===0&&e.textContent.trim()===txt)||$$(sel).find(e=>e.textContent.trim()===txt);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const CIRCLE='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>';
const SPIN='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-circle mt-0.5 size-3.5 shrink-0 text-brand animate-spin" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';
const CHECK='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

// --- locate pieces
const bubbleText=byText('generate me 10 meta creatives'); const bubble=bubbleText.closest('.justify-end');
const toolsSpan=$$('span').find(e=>/^Used \d+ tools/.test(e.textContent.trim())&&e.children.length===0); const toolsWrap=toolsSpan.closest('button').parentElement;
const creativesTitle=$$('div').find(e=>e.textContent.trim()==='10 Meta feed creatives'&&e.children.length===0); const creativesBlock=creativesTitle.parentElement;
const contentDiv=toolsWrap.parentElement; const parts=[...contentDiv.children]; const rest=[];parts.filter(p=>p!==toolsWrap&&p!==creativesBlock).forEach(p=>p.remove());
const cards=$$('img[alt]',creativesBlock).filter(i=>i.alt).map(i=>i.closest('button').parentElement);
const h1=$('header h1'); const title=h1.textContent;
const tasksH3=$$('h3').find(h=>h.textContent.trim()==='Tasks'); const tasksHeader=tasksH3.closest('[data-slot="collapsible-trigger"]').parentElement;
const tasksCounter=$$('span,div',tasksHeader).find(e=>e.children.length===0&&/^\d+\/\d+$/.test(e.textContent.trim()));
const tasksPanel=document.getElementById(tasksH3.closest('[data-slot="collapsible-trigger"]').getAttribute('aria-controls'));
const taskRows=$$('svg.lucide-check',tasksPanel).map(s=>s.parentElement);
const genH3=$$('h3').find(h=>h.textContent.trim()==='Generations'); const genHeader=genH3.closest('[data-slot="collapsible-trigger"]').parentElement;
const genCounter=$$('span,div',genHeader).find(e=>e.children.length===0&&/^\d+$/.test(e.textContent.trim()));
const genPanel=document.getElementById(genH3.closest('[data-slot="collapsible-trigger"]').getAttribute('aria-controls'));
const thumbs=$$('img',genPanel).map(i=>i.closest('button')||i.parentElement);
const genGrid=thumbs[0].parentElement;
const ta=$('textarea');
let empty=document.createElement('p'); empty.className='text-small text-muted-foreground'; empty.textContent='Creatives and reports you generate will show up here.';
// skeleton for a card while "rendering"
function skeleton(card){const img=$('img,video',card); const sk=document.createElement('div'); sk.className='w-full animate-pulse bg-muted'; sk.style.aspectRatio='4/5'; sk.dataset.sk='1'; img.style.display='none'; img.parentElement.insertBefore(sk,img); const meta=img.closest('div.group, div[class*=rounded]')||card; return ()=>{sk.remove(); img.style.display=''; img.style.opacity='0'; img.style.transition='opacity .5s'; requestAnimationFrame(()=>img.style.opacity='1')}}


async function useLiked(){
  if(CFG.analytics) return buildAnalytics();
  try{
    const [likes,ads]=await Promise.all([fetch(CFG.statics+'/likes.json').then(r=>r.json()),fetch(CFG.statics+'/ads.json').then(r=>r.json())]);
    if(!likes.length) return;
    while(cards.length<likes.length){const c=cards[cards.length-1].cloneNode(true); cards[0].parentElement.appendChild(c); cards.push(c)}
    const meta=id=>{const a=ads.find(x=>x.id===id)||{}; const h=(a.h||id).replace(/\n/g,' ').replace(/\.$/,''); const theme=id.replace(/^\d+-/,'').replace(/-/g,' '); return {h,theme}};
    cards.forEach((c,i)=>{const id=likes[i%likes.length]; let img=$('img',c); const isVid=/^clip-/.test(id); if(isVid){const v=document.createElement('video'); v.src=CFG.statics+'/out/'+id+'.mp4'; v.muted=true; v.loop=true; v.autoplay=true; v.playsInline=true; v.preload='auto'; v.poster=CFG.statics+'/out/'+id.replace('clip-','presenter-')+EXT; v.className=img.className; v.style.display='block'; v.style.width='100%'; v.style.aspectRatio='9/16'; v.style.objectFit='contain'; v.style.background=CFG.bg||'#000'; img.replaceWith(v); img=v} else {img.src=CFG.statics+'/out/'+id+EXT; img.alt=meta(id).h}
      const txt=[...c.querySelectorAll('div,span,p')].filter(e=>e.children.length===0&&e.textContent.trim());
      if(txt[0]) txt[0].textContent=meta(id).h; if(txt[1]) txt[1].textContent=(isVid?'9:16 · video':'4:5 · '+meta(id).theme)});
    thumbs.forEach((t,i)=>{const id=likes[i%likes.length]; const img=$('img',t); if(img){img.src=CFG.statics+'/out/'+(/^clip-/.test(id)?id.replace('clip-','presenter-'):id)+EXT; img.alt=meta(id).h}});
    {const n=likes.length; if(creativesTitle) creativesTitle.textContent=n+' Meta feed creatives'; const pm=pushBlock.querySelector('.text-xs'); if(pm) pm.textContent=n+' creatives ready · 4:5 · ad account 7,006'}
  }catch(e){console.warn('liked swap failed',e)}
}

// --- upload step pieces
const composer=ta.closest('form')||ta.parentElement.parentElement;
const plusBtn=$$('button',composer).find(b=>b.querySelector('svg.lucide-plus'));
const chip=document.createElement('div'); chip.className='flex gap-2 px-3 pt-3'; chip.innerHTML='<div class="relative size-16 overflow-hidden rounded-md border border-border bg-background"><img src="'+UP+'" class="size-full object-cover" alt="product"><button type="button" class="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-foreground/80 text-background"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>';
const bubbleImg=document.createElement('img'); bubbleImg.src=UP; bubbleImg.alt='product'; bubbleImg.className='mb-1 w-44 rounded-[14px] border border-border';
const ctxP=$$('p,div').find(e=>e.children.length===0&&/Files and images you attach/.test(e.textContent)); const ctxWrap=ctxP&&ctxP.parentElement;
const ctxThumb=thumbs[0].cloneNode(true); $('img',ctxThumb).src=UP; $('img',ctxThumb).alt='product'; const ctxGrid=genGrid.cloneNode(false); ctxGrid.appendChild(ctxThumb);
const ctxCounter=(()=>{const h=$$('h3').find(h=>h.textContent.trim()==='Context'); const hd=h&&h.closest('[data-slot="collapsible-trigger"]'); return hd&&$$('span,div',hd.parentElement).find(e=>e.children.length===0&&/^\d+$/.test(e.textContent.trim()))})();
function resetUpload(){chip.remove(); bubbleImg.remove(); ctxGrid.remove(); if(ctxP&&ctxWrap&&!ctxWrap.contains(ctxP)) ctxWrap.appendChild(ctxP); if(ctxCounter) ctxCounter.textContent='0'}
async function upload(){
  if(CFG.noUpload) return;
  if(plusBtn){plusBtn.style.transition='transform .15s'; plusBtn.style.transform='scale(.85)'; await sleep(80); plusBtn.style.transform=''}
  await sleep(220);
  const taBox=ta.parentElement; taBox.insertBefore(chip,taBox.firstChild);
  if(ctxP&&ctxWrap){ctxP.remove(); ctxWrap.appendChild(ctxGrid); if(ctxCounter) ctxCounter.textContent='1'}
  await sleep(450);
}

const pushBlock=document.createElement('div'); pushBlock.className='not-prose mt-4 flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3';
pushBlock.innerHTML='<div class="flex items-center gap-3"><img src="'+META+'" alt="Meta" class="h-5 w-auto"><div class="min-w-0"><div class="text-sm font-semibold text-foreground">Meta Ads</div><div class="text-xs text-muted-foreground">10 creatives ready · 4:5 · ad account 7,006</div></div></div><button type="button" id="pushMeta" class="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-brand-dark px-4 text-sm font-semibold text-white transition-colors hover:opacity-90"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>'+(window.DEMO_CFG&&window.DEMO_CFG.analytics?'Apply changes':'Push to Meta')+'</button>';
function resetPush(){pushBlock.remove(); const b=pushBlock.querySelector('#pushMeta'); b.innerHTML=b.innerHTML.replace('Pushed','Push to Meta'); b.disabled=false; b.classList.remove('bg-emerald-600')}
pushBlock.addEventListener('click',e=>{const b=e.target.closest('#pushMeta'); if(!b) return; b.disabled=true; b.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>Pushing…'; setTimeout(()=>{b.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Pushed · '+COUNT+' ads in Draft'; b.classList.add('bg-emerald-600'); b.disabled=false; b.onclick=()=>{location.href=ADSM}},1600)});


async function buildAnalytics(){
  const items=(CFG.items||[]).map(it=>Object.assign({},it,{m:CFG.statics+'/out/'+it.id+EXT}));
  const spend=items.reduce((a,b)=>a+b.spend,0), purch=items.reduce((a,b)=>a+b.purch,0), rev=items.reduce((a,b)=>a+b.spend*b.roas,0);
  const fmt=n=>'$'+n.toLocaleString('en-US');
  creativesTitle.textContent='Creative performance · last 7 days · '+items.length+' creatives';
  const kpi=document.createElement('div'); kpi.className='not-prose grid grid-cols-4 gap-3 mb-4'; kpi.dataset.kpi='1';
  [['Spend',fmt(spend)],['Revenue',fmt(Math.round(rev))],['Blended ROAS',(rev/spend).toFixed(1)+'x'],[UNIT.kpi,purch.toLocaleString('en-US')]].forEach(([k,v])=>{const d=document.createElement('div'); d.className='rounded-lg border border-border bg-background px-4 py-3'; d.innerHTML=`<div class="text-xs text-muted-foreground">${k}</div><div class="text-xl font-semibold text-foreground">${v}</div>`; kpi.appendChild(d)});
  const grid=cards[0].parentElement; grid.parentElement.insertBefore(kpi,grid);
  const tpl=cards[0].cloneNode(true); cards.forEach(c=>c.remove()); cards.length=0;
  items.forEach((it,i)=>{const c=tpl.cloneNode(true); let img=$('img',c); const isVid=/\.mp4$/.test(it.m);
    if(isVid){const v=document.createElement('video'); v.src=it.m; v.muted=true; v.loop=true; v.autoplay=true; v.playsInline=true; v.preload='auto'; v.poster=it.p; v.className=img.className; v.style.display='block'; v.style.width='100%'; v.style.aspectRatio='4/5'; v.style.objectFit='cover'; img.replaceWith(v)} else {img.src=it.m; img.alt=it.n}
    const txt=[...c.querySelectorAll('div,span,p')].filter(e=>e.children.length===0&&e.textContent.trim());
    if(txt[0]) txt[0].textContent=(i+1)+'. '+it.n;
    if(txt[1]){txt[1].innerHTML=`<span class="font-semibold ${it.roas>=3?'text-emerald-600':it.roas>=2?'text-foreground':'text-red-500'}">${it.roas.toFixed(1)}x ROAS</span> · CTR ${it.ctr}% · ${fmt(it.spend)} · ${it.purch} ${UNIT.per} · hook ${it.hook}%`; txt[1].classList.remove('text-muted-foreground'); txt[1].style.whiteSpace='normal'}
    grid.appendChild(c); cards.push(c)});
  thumbs.forEach((t,i)=>{const it=items[i%items.length]; const img=$('img',t); if(img){img.src=it.p||it.m; img.alt=it.n}});
}

// one-line layout for the creatives
if(CFG.video||CFG.analytics){if(CFG.video&&!CFG.analytics) creativesTitle.textContent='12 video ads'; const pm=pushBlock.querySelector('.text-xs'); if(pm) pm.textContent=CFG.analytics?'Scale top 4 · pause bottom 3 · ad account 7,006':'12 video ads ready · 9:16 · ad account 7,006'}
const grid=cards[0].parentElement; grid.className='grid grid-cols-'+(CFG.cols||2)+' gap-3';
if(CFG.wide){document.querySelectorAll('.max-w-3xl').forEach(e=>{e.classList.remove('max-w-3xl'); e.style.maxWidth=CFG.wide})}
if(CFG.noPanel){const h=$$('h2').find(e=>e.textContent.trim()==='Assets'); let el=h; for(let i=0;i<3&&el;i++) el=el.parentElement; if(el) el.style.display='none'}
cards.forEach(c=>{c.style.flex='';c.style.width=''});
function reset(){
  if(CFG.prompt) bubbleText.textContent=CFG.prompt; if(CFG.title) h1.textContent=CFG.title;
  document.documentElement.style.visibility='';
  bubble.style.display='none'; parts.forEach(p=>p.style.display='none'); cards.forEach(c=>c.style.display='none');
  h1.textContent='New chat'; tasksCounter&&(tasksCounter.textContent='0/'+taskRows.length);
  taskRows.forEach(r=>{r.querySelector('svg').outerHTML=CIRCLE; const t=r.querySelector('span'); t.classList.remove('line-through','text-muted-foreground'); t.classList.add('text-foreground')});
  thumbs.forEach(t=>t.style.display='none'); genCounter&&(genCounter.textContent='0'); genGrid.parentElement.insertBefore(empty,genGrid);
  ta.value=''; window.scrollTo(0,0); resetUpload(); resetPush();
}
async function typeIn(text){for(let i=1;i<=text.length;i++){ta.value=text.slice(0,i); await sleep(6+Math.random()*10)}}
function setTask(i,state){const r=taskRows[i]; const svg=r.querySelector('svg'); svg.outerHTML=state==='spin'?SPIN:state==='done'?CHECK:CIRCLE; const t=r.querySelector('span'); if(state==='done'){t.classList.add('line-through','text-muted-foreground');t.classList.remove('text-foreground')}}
async function run(){
  reset(); await sleep(450); await upload();
  await typeIn(CFG.prompt||'generate me 10 meta creatives'); await sleep(250); ta.value=''; chip.remove(); if(!CFG.noUpload) bubbleText.parentElement.insertBefore(bubbleImg,bubbleText); bubble.style.display=''; await sleep(300);
  setTask(0,'spin'); toolsSpan.textContent=CFG.analytics?'Pulled 7 days from Meta Ads':'Used 3 tools, fetched 2 pages'; toolsWrap.style.display=''; await sleep(700);
  setTask(0,'done'); tasksCounter&&(tasksCounter.textContent='1/'+taskRows.length); setTask(1,'spin'); toolsSpan.textContent='Used 6 tools, fetched 2 pages'; await sleep(300);
  creativesBlock.style.display=''; empty.remove(); let n=0;
  for(let i=0;i<cards.length;i++){cards[i].style.display=''; const done=skeleton(cards[i]); toolsSpan.textContent=`Used ${7+i} tools, fetched 2 pages`; await sleep(340+Math.random()*160); done(); {const v=$('video',cards[i]); if(v) v.play().catch(()=>{})} if(thumbs[i]){thumbs[i].style.display=''; n++; genCounter&&(genCounter.textContent=String(n))} cards[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'}); await sleep(105)}
  for(let i=cards.length;i<thumbs.length;i++){thumbs[i].style.display=''; n++; genCounter&&(genCounter.textContent=String(n)); toolsSpan.textContent=`Used ${Math.min(17,7+i)} tools, fetched 2 pages`; await sleep(120)}
  setTask(1,'done'); tasksCounter&&(tasksCounter.textContent='2/'+taskRows.length); setTask(2,'spin'); await sleep(1200);
  setTask(2,'done'); tasksCounter&&(tasksCounter.textContent=taskRows.length+'/'+taskRows.length); toolsSpan.textContent='Used 17 tools, fetched 2 pages'; h1.textContent=CFG.title||title; creativesBlock.appendChild(pushBlock); pushBlock.scrollIntoView({behavior:'smooth',block:'nearest'}); await sleep(600); for(const p of rest){p.style.display=''; await sleep(910)} window.scrollTo(0,document.body.scrollHeight);
}
window.addEventListener('keydown',e=>{if(e.key==='r'||e.key==='R')run()});
window.ryzeDemo=run; useLiked().catch(()=>{}).then(()=>{try{reset()}catch(e){document.documentElement.style.visibility=''} setTimeout(run,600)});
})();
