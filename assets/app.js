/* NEXUS demo: retrieval over sample documents, answers assembled from the text, handoff when unsure.
   Bilingual: Arabic (default, RTL) and English. */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const S={get(k,d){try{const v=localStorage.getItem('nexus.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('nexus.'+k,JSON.stringify(v))}catch(e){}}};

let L=S.get('lang','ar'); if(L!=='ar'&&L!=='en')L='ar';

const T={
 en:{
  bar:'Working demo · retrieval over sample documents. Answers are sentences from those documents, not a language model.',
  tabChat:'Support chat',tabDocs:'Knowledge',tabHand:'Handoffs',
  agent:'NEXUS support agent',answersFrom:'answers from {n} documents',
  welcome:'Hello. I answer from this company\'s own documents: shipping, returns, warranty, payments, tracking and hours. Ask me something, or pick one below.',
  welcomeSmall:'Retrieval demo · no language model · answers are sentences from the documents',
  placeholder:'Ask a question…',send:'Send',how:'How this works',
  howText:'Every answer is retrieved from the documents in the knowledge tab and composed from their sentences. If nothing matches well enough, the question goes to a person instead of being guessed at.',
  answered:'Answered',handed:'Handed off',docsN:'Docs',reset:'Reset this conversation',
  handedToPerson:'Handed to a person',answeredFrom:'Answered from the knowledge base',
  strong:'strong match',partial:'partial match',weak:'weak match',
  cannot:'I could not answer that from our documents with confidence, so I am not going to guess. I have passed it to a person with your question.',
  bestMatch:'best match',kb:'Knowledge base',addDoc:'Add a document',title:'Title',tag:'Tag',text:'Text',
  phTitle:'Installation service',phTag:'Services',phBody:'Write the policy as plain sentences.',
  addToKb:'Add to knowledge base',kbHint:'A new document is searchable immediately: ask the chat a question that only it answers.',
  handedTitle:'Handed to a person',closed:'Closed',markAnswered:'Mark answered',
  emptyHand:'Nothing handed off yet. Ask something the documents do not cover.',
  whyHand:'Why hand off',
  whyHandText:'A support agent that invents an answer costs more than one that says it does not know. Anything below the confidence threshold, or outside the documents, becomes a ticket with the question and the best match it found.',
  resetDone:'Conversation reset',needBoth:'Title and text are required',docAdded:'Document added',langBtn:'العربية'
 },
 ar:{
  bar:'تجربة شغالة · بحث في مستندات نموذجية. الإجابات جُمل من المستندات دي، مش من موديل لغوي.',
  tabChat:'محادثة الدعم',tabDocs:'المعرفة',tabHand:'التحويلات',
  agent:'موظف دعم NEXUS',answersFrom:'بيرد من {n} مستند',
  welcome:'أهلاً. أنا بجاوب من مستندات الشركة نفسها: الشحن، الاسترجاع، الضمان، الدفع، التتبع والمواعيد. اسألني أي حاجة، أو اختار من اللي تحت.',
  welcomeSmall:'تجربة بحث · بدون موديل لغوي · الإجابات جُمل من المستندات',
  placeholder:'اكتب سؤالك…',send:'ابعت',how:'إزاي ده شغال',
  howText:'كل إجابة بتتجاب من المستندات اللي في تاب المعرفة وبتتجمّع من جُملها. لو مفيش حاجة مطابقة بدرجة كافية، السؤال بيروح لموظف بدل ما النظام يخمّن.',
  answered:'اتجاوب',handed:'اتحوّل',docsN:'مستندات',reset:'صفّر المحادثة دي',
  handedToPerson:'اتحوّل لموظف',answeredFrom:'اتجاوب من قاعدة المعرفة',
  strong:'تطابق قوي',partial:'تطابق جزئي',weak:'تطابق ضعيف',
  cannot:'ماعرفتش أجاوب على ده من مستنداتنا بثقة، فمش هخمّن. حوّلت السؤال لموظف مع سؤالك.',
  bestMatch:'أقرب تطابق',kb:'قاعدة المعرفة',addDoc:'أضف مستند',title:'العنوان',tag:'التصنيف',text:'النص',
  phTitle:'خدمة التركيب',phTag:'خدمات',phBody:'اكتب السياسة في جُمل واضحة.',
  addToKb:'ضيف لقاعدة المعرفة',kbHint:'المستند الجديد بيتشاف في البحث على طول: اسأل المحادثة سؤال محدش غير المستند ده بيجاوبه.',
  handedTitle:'اتحوّل لموظف',closed:'مقفول',markAnswered:'علّمه اتجاوب',
  emptyHand:'مفيش حاجة اتحوّلت لسه. اسأل عن حاجة المستندات مش بتغطيها.',
  whyHand:'ليه بنحوّل',
  whyHandText:'موظف دعم بيألف إجابة بيكلّف أكتر من واحد بيقول مش عارف. أي حاجة تحت حد الثقة، أو برة المستندات، بتتحوّل تذكرة فيها السؤال وأقرب تطابق لقاه النظام.',
  resetDone:'المحادثة اتصفّرت',needBoth:'العنوان والنص مطلوبين',docAdded:'المستند اتضاف',langBtn:'English'
 }
};
function t(k,v){let s=(T[L]&&T[L][k])!==undefined?T[L][k]:k;if(v)for(const key in v)s=s.replace('{'+key+'}',v[key]);return s}
function loc(){return L==='ar'?'ar-EG':'en-US'}
function num(n){return Number(n).toLocaleString(loc())}
function doc(d){return (L==='ar'&&d.ar)?d.ar:d.en}
function setLang(l){L=l;S.set('lang',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';render()}

/* ---- text normalisation for Arabic + English ---- */
const STOP=new Set('a an the and or of to in on for is are was were do does did i my me you your we our it its if at by with from this that these those can could would should will shall be been being have has had not no yes how what when where who why which about as than then there here so such'.split(' '));
const STOP_AR=new Set('من في على عن الى إلى ال هل ما ماذا كام بكام لو أن ان هو هي هما بتاع بتاعتكم عندكم ممكن أقدر اقدر أنا انا انت مع أو او ثم كان كانت دي ده دا كل بعد قبل ليه ازاي إزاي لكن بس برضه كمان فيه فيها مفيش مش'.split(' '));
function norm(s){
  return String(s).toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g,'')
    .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
    .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
    .replace(/\u0624/g,'\u0648').replace(/\u0626/g,'\u064A')
    .replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-0x0660))
    .replace(/[\u06F0-\u06F9]/g,c=>String(c.charCodeAt(0)-0x06F0));
}
function toks(s){
  return norm(s).match(/[\u0621-\u064A0-9a-z]+/g)?.filter(w=>{
    if(w.length<2)return false;
    if(STOP.has(w)||STOP_AR.has(w))return false;
    if(/^[\u0621-\u064A]+$/.test(w)&&w.length>3&&w.startsWith('\u0627\u0644'))w=w.slice(2);
    return w.length>1;
  })||[];
}

function docs(){let d=S.get('docs',null);if(!d||!d.length||!d[0].en){d=JSON.parse(JSON.stringify(DOCS));S.set('docs',d)}return d}
function saveDocs(d){S.set('docs',d)}
function messages(){return S.get('messages',[])}
function saveMessages(m){S.set('messages',m)}
function tickets(){return S.get('tickets',[])}
function saveTickets(x){S.set('tickets',x)}

/* ---- retrieval ---- */
function chunks(){
  const out=[];
  docs().forEach(d=>{
    const loc=doc(d);
    (loc.body.match(/[^.!?؟]+[.!?؟]/g)||[loc.body]).forEach(s=>{
      const tx=s.trim(); if(tx.length<12) return;
      out.push({doc:d.id,title:loc.title,tag:loc.tag,text:tx,terms:toks(tx).concat(toks(loc.title),toks(loc.tag))});
    });
  });
  return out;
}
function index(){
  const cs=chunks();
  const df={};cs.forEach(c=>{new Set(c.terms).forEach(x=>df[x]=(df[x]||0)+1)});
  const N=cs.length;
  cs.forEach(c=>{
    const tf={};c.terms.forEach(x=>tf[x]=(tf[x]||0)+1);
    c.vec={};let nm=0;
    for(const x in tf){const w=(1+Math.log(tf[x]))*Math.log(1+N/(df[x]||1));c.vec[x]=w;nm+=w*w}
    c.norm=Math.sqrt(nm)||1;
  });
  return {cs,df,N};
}
function answer(q){
  const {cs,df,N}=index();
  const qt=toks(q).filter(x=>df[x]); if(!qt.length) return {text:null,conf:0,sources:[]};
  const uniq=[...new Set(qt)];
  const priceQ=/how much|cost|price|fee|charge|pay\b|\u0643\u0627\u0645|\u0633\u0639\u0631|\u062a\u0643\u0644\u0641\u0647|\u0631\u0633\u0648\u0645|\u062c\u0646\u064a\u0647|\u0645\u062c\u0627\u0646/i.test(q);
  cs.forEach(c=>{
    let matched=0,idfsum=0;
    uniq.forEach(x=>{
      if(c.vec[x]){matched++;idfsum+=Math.log(1+N/df[x]);return}
      const pre=x.slice(0,4);
      for(const k in c.vec){if(k.slice(0,4)===pre){matched++;idfsum+=Math.log(1+N/df[k])*0.45;break}}
    });
    const coverage=matched/uniq.length;
    const len=Math.max(2,Math.sqrt(c.terms.length));
    c.sim=(idfsum/len)*coverage*(0.6+0.4*coverage);
    if(priceQ&&/EGP|fee|cost|free|price|charge|\u062c\u0646\u064a\u0647|\u0631\u0633\u0648\u0645|\u0645\u062c\u0627\u0646|\u0633\u0639\u0631|\u062a\u0643\u0644\u0641\u0647/i.test(c.text)) c.sim*=1.9;
    const tt=toks(c.title+' '+c.tag);
    let tm=0; uniq.forEach(x=>{ if(tt.some(k=>k===x||k.slice(0,4)===x.slice(0,4))) tm++; });
    if(tt.length) c.sim*=(1+0.9*(tm/uniq.length));
  });
  cs.sort((a,b)=>b.sim-a.sim);
  const best=cs[0];
  const conf=Math.round(Math.min(0.95,best.sim*3.4)*100);
  if(!best||conf<22) return {text:null,conf,sources:[]};
  const support=[best].concat(cs.slice(1).filter(c=>c.doc===best.doc&&c.sim>best.sim*0.8).slice(0,1));
  const seen={};const sources=[];
  support.forEach(c=>{ if(seen[c.title]) return; seen[c.title]=1;
    sources.push({title:c.title,tag:c.tag,strength:conf>=60?t('strong'):conf>=40?t('partial'):t('weak')}); });
  return {text:support.map(c=>c.text).join(' '),conf,sources};
}

/* ---- ui ---- */
function nav(active){
  return `<header class="hdr"><div class="wrap hdr__in">
    <div class="logo"><svg viewBox="0 0 64 64"><g fill="none" stroke="#7C5CFF" stroke-width="6"><circle cx="32" cy="32" r="22"/></g><g fill="#fff"><circle cx="32" cy="32" r="6"/></g></svg>NEXUS</div>
    <div class="tabs">
      <button class="tab ${active==='chat'?'on':''}" data-tab="chat">${t('tabChat')}</button>
      <button class="tab ${active==='docs'?'on':''}" data-tab="docs">${t('tabDocs')} (${num(docs().length)})</button>
      <button class="tab ${active==='hand'?'on':''}" data-tab="hand">${t('tabHand')} (${num(tickets().filter(x=>!x.done).length)})</button>
    </div>
    <button class="lang" id="langBtn">${t('langBtn')}</button>
  </div></header>`;
}
function chatView(){
  const ms=messages();
  return `<div class="layout">
    <div>
      <div class="chat">
        <div class="chat__top"><span class="dot"></span><b style="color:#fff;font-size:13.5px">${t('agent')}</b><span class="hint" style="margin-inline-start:auto">${t('answersFrom',{n:num(docs().length)})}</span></div>
        <div class="chat__body" id="body">
          ${ms.length?ms.map(m=>m.role==='user'?`<div class="msg msg--user">${esc(m.text)}</div>`:`<div class="msg msg--bot">${m.html}
            ${m.sources&&m.sources.length?`<div class="sources">${m.sources.map(s=>`<div class="src"><b>${s.title}</b><span>· ${s.tag} · ${s.strength}</span></div>`).join('')}</div>`:''}
            <small>${m.handoff?t('handedToPerson'):t('answeredFrom')} · ${tm(m.time)}</small></div>`).join(''):`
            <div class="msg msg--bot">${t('welcome')}<small>${t('welcomeSmall')}</small></div>`}
        </div>
        <div class="chat__foot">
          <textarea id="q" placeholder="${t('placeholder')}"></textarea>
          <button class="btn btn--primary" id="send">${t('send')}</button>
        </div>
      </div>
      <div class="sugg" style="margin-top:12px">${SUGGESTED[L].map(s=>`<button data-ask="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    </div>
    <div>
      <div class="card">
        <h3>${t('how')}</h3>
        <p class="hint">${t('howText')}</p>
        <div class="kpi" style="margin-top:14px">
          <div><span>${t('answered')}</span><b>${num(ms.filter(m=>m.role==='bot'&&!m.handoff&&m.sources).length)}</b></div>
          <div><span>${t('handed')}</span><b>${num(tickets().length)}</b></div>
          <div><span>${t('docsN')}</span><b>${num(docs().length)}</b></div>
        </div>
        <button class="btn btn--ghost btn--sm" id="reset">${t('reset')}</button>
      </div>
    </div>
  </div>`;
}
function docsView(){
  return `<div class="layout" style="grid-template-columns:1fr .8fr">
    <div class="card"><h3>${t('kb')}</h3>
      ${docs().map(d=>{const x=doc(d);return `<div class="doc"><h4>${esc(x.title)}<span class="tag">${esc(x.tag)}</span></h4><p>${esc(x.body)}</p></div>`}).join('')}
    </div>
    <div class="card"><h3>${t('addDoc')}</h3>
      <div class="field"><label>${t('title')}</label><input id="dTitle" placeholder="${t('phTitle')}"></div>
      <div class="field"><label>${t('tag')}</label><input id="dTag" placeholder="${t('phTag')}"></div>
      <div class="field"><label>${t('text')}</label><textarea id="dBody" rows="6" placeholder="${t('phBody')}"></textarea></div>
      <button class="btn btn--primary" id="addDoc">${t('addToKb')}</button>
      <p class="hint" style="margin-top:10px">${t('kbHint')}</p>
    </div>
  </div>`;
}
function handView(){
  const ts=tickets();
  return `<div class="layout" style="grid-template-columns:1fr .8fr">
    <div class="card"><h3>${t('handedTitle')}</h3>
      ${ts.length?ts.map(x=>`<div class="ticket"><b>${esc(x.q)}</b><div class="meta">${tm(x.time)} · ${t('bestMatch')} ${num(x.conf)}% ${x.done?'· '+t('answered'):''}</div>
        <div style="margin-top:8px">${x.done?`<span class="conf">${t('closed')}</span>`:`<button class="btn btn--ghost btn--sm" data-done="${x.id}">${t('markAnswered')}</button>`}</div></div>`).join(''):`<div class="empty">${t('emptyHand')}</div>`}
    </div>
    <div class="card"><h3>${t('whyHand')}</h3>
      <p class="hint">${t('whyHandText')}</p></div>
  </div>`;
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function time(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function tm(s){if(!s||L!=='ar')return s||'';return s.split(':').map(x=>Number(x).toLocaleString('ar-EG',{minimumIntegerDigits:2,useGrouping:false})).join(':')}
function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),1800)}

let tab='chat';
function render(){
  const html=tab==='docs'?docsView():tab==='hand'?handView():chatView();
  $('#app').innerHTML=`<div class="demo"><b>NEXUS</b> · ${t('bar')}</div>${nav(tab)}<div class="wrap">${html}</div><div class="toast" id="toast"></div>`;
  if($('#langBtn'))$('#langBtn').onclick=()=>setLang(L==='ar'?'en':'ar');
  $$('.tab').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
  if(tab==='chat'){
    const body=$('#body'); if(body) body.scrollTop=body.scrollHeight;
    const ask=(q)=>{
      if(!q.trim())return;
      const ms=messages();
      ms.push({role:'user',text:q,time:time()});
      const a=answer(q);
      if(a.text){
        ms.push({role:'bot',html:esc(a.text),sources:a.sources,time:time()});
      }else{
        const tk={id:'t'+Date.now(),q:q,conf:a.conf,time:time(),done:false};
        const ts=tickets();ts.unshift(tk);saveTickets(ts);
        ms.push({role:'bot',handoff:true,html:`${t('cannot')} <span class="conf low">${t('bestMatch')} ${num(a.conf)}%</span>`,time:time()});
      }
      saveMessages(ms);render();
    };
    if($('#send'))$('#send').onclick=()=>{const v=$('#q').value;ask(v)};
    if($('#q'))$('#q').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask($('#q').value)}});
    $$('[data-ask]').forEach(b=>b.onclick=()=>ask(b.dataset.ask));
    if($('#reset'))$('#reset').onclick=()=>{saveMessages([]);saveTickets([]);render();toast(t('resetDone'))};
  }
  if(tab==='docs'&&$('#addDoc'))$('#addDoc').onclick=()=>{
    const ti=$('#dTitle').value.trim(),tg=$('#dTag').value.trim()||(L==='ar'?'مخصص':'Custom'),bd=$('#dBody').value.trim();
    if(!ti||!bd){toast(t('needBoth'));return}
    const d=docs();d.push({id:'d'+Date.now(),en:{title:ti,tag:tg,body:bd},ar:{title:ti,tag:tg,body:bd}});saveDocs(d);toast(t('docAdded'));render()};
  $$('[data-done]').forEach(b=>b.onclick=()=>{const ts=tickets();const x=ts.find(y=>y.id===b.dataset.done);if(x)x.done=true;saveTickets(ts);render()});
}
document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
render();
