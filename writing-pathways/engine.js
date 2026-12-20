// Writing pathway engine. Pathway.mount(element, data, {state, onstate}) draws one five-step lesson.
const Pathway=(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const N='#17204a',Y='#ffd65a',R='#e2725b',W='#fff',B='#5fa8dc',G='#3d9970';
const MOTIF={
house:`<path d="M22 54h86v56H22z" fill="${W}"/><path d="M12 58L65 16l53 42z" fill="${R}"/><path d="M54 76h22v34H54z" fill="${N}"/><path d="M30 66h16v16H30zM84 66h16v16H84z" fill="${B}"/>`,
city:`<path d="M10 50h28v60H10z" fill="${R}"/><path d="M42 18h30v92H42z" fill="${W}"/><path d="M76 38h22v72H76z" fill="${Y}"/><path d="M100 60h22v50h-22z" fill="${B}"/><path d="M49 28h6v8h-6zM60 28h6v8h-6zM49 46h6v8h-6zM60 46h6v8h-6zM49 64h6v8h-6zM60 64h6v8h-6zM82 48h10v6H82zM82 62h10v6H82zM17 62h14v6H17z" fill="${N}"/>`,
mail:`<rect x="12" y="38" width="106" height="72" rx="7" fill="${W}"/><path d="M14 44l51 38 51-38" fill="none" stroke="${R}" stroke-width="7"/><circle cx="108" cy="36" r="14" fill="${Y}"/>`,
boat:`<path d="M62 14v66H24z" fill="${W}"/><path d="M68 26v54h38z" fill="${Y}"/><path d="M10 86h110l-16 24H26z" fill="${R}"/>`,
frame:`<rect x="20" y="16" width="90" height="94" rx="4" fill="${Y}"/><rect x="30" y="26" width="70" height="74" fill="${B}"/><circle cx="65" cy="54" r="15" fill="#f3c6a5"/><path d="M38 100q4-28 27-28t27 28z" fill="${N}"/><path d="M50 52q0-18 15-18t15 18q-8-8-15-8t-15 8z" fill="#5b3a29"/>`,
office:`<path d="M65 14l54 28H11z" fill="${W}"/><path d="M20 46h90v8H20zM12 100h106v10H12z" fill="${W}"/><path d="M26 56h12v42H26zM48 56h12v42H48zM70 56h12v42H70zM92 56h12v42H92z" fill="${Y}"/>`,
scales:`<path d="M61 22h8v80h-8zM38 102h54v8H38z" fill="${N}"/><path d="M20 32h90v7H20z" fill="${N}"/><path d="M4 74h40a20 16 0 0 1-40 0z" fill="${R}"/><path d="M86 74h40a20 16 0 0 1-40 0z" fill="${Y}"/><path d="M24 38L6 74M24 38l18 36M106 38L88 74M106 38l18 36" stroke="${N}" stroke-width="2.5"/>`,
bridge:`<path d="M2 74h126v12H2z" fill="${N}"/><path d="M28 24h9v86h-9zM93 24h9v86h-9z" fill="${R}"/><path d="M2 74Q18 66 32 28q33 72 66 0 14 38 30 46" fill="none" stroke="${W}" stroke-width="5"/>`,
book:`<path d="M65 34C46 20 24 22 8 28v74c18-6 40-6 57 8z" fill="${W}"/><path d="M65 34c19-14 41-12 57-6v74c-18-6-40-6-57 8z" fill="#dfe9f7"/><path d="M18 44q18-4 36 4M18 60q18-4 36 4M76 48q18-8 36-4M76 64q18-8 36-4" fill="none" stroke="${R}" stroke-width="5"/>`,
pencil:`<path d="M24 84L88 20l22 22-64 64-28 6z" fill="${Y}"/><path d="M24 84l22 22-28 6z" fill="#f3c6a5"/><path d="M88 20l10-10 22 22-10 10z" fill="${R}"/>`};
const motif=(m,c)=>`<svg class="${c||''}" viewBox="0 0 130 112" aria-hidden="true">${MOTIF[m]||MOTIF.pencil}</svg>`;
const plain=s=>String(s||'').replace(/\{\w:([^}]*)\}/g,'$1');
const count=s=>(s.match(/[\p{L}\p{N}][\p{L}\p{N}’'.:-]*/gu)||[]).length;
const r=(s,f='i')=>{try{return new RegExp(s,f)}catch{return/(?!)/}}; // older phones skip a rule they cannot read
const AV='(?<!\\b(?:do|does|did|can|could|will|would|should|may|might|must|shall|let|make|not|if|that|whether|[a-z]+n[’\']t) )';
const COMMON=[
[r('^[a-z]','u'),'Start with a capital letter.'],
[r('(^|[^.\\p{L}\\p{N}])i(?![.\\p{L}\\p{N}])','u'),'Write “I” as a capital letter.'],
[r('[.!?] +[a-z]',''),'Start every sentence with a capital letter.'],
[r('\\bI (?:goes|gets|has|does|wakes|eats|drinks|studies|plays|watches|takes|helps|meets|works|wants|likes|lives|thinks|believes|agrees)\\b',''),'With “I”, use the verb without -s.'],
[r('\\bI(?: am|[’\']m) (?:go|get|have|do|eat|drink|study|play|watch|take|help|meet|work|want|like|live|agree|think|believe|disagree)\\b'),'Don’t use “am” before a simple verb (I agree, not I am agree).'],
[r(AV+'\\b(?:he|she) (?:have|go|like|live|work|want|do|play|study|help)\\b'),'With he or she, the verb needs -s (she has, he goes).'],
[r('\\b(?:we|they|you) (?:has|is|was|goes|likes|lives|works|wants)\\b'),'Check the verb after we, they or you.'],
[r('\\bdid(?:n[’\']t| not) (?:went|saw|took|had|was|were|came|gave|made|got|knew|thought|found|told|said|ate|felt|left|bought)\\b'),'After “didn’t”, use the simple verb (didn’t go).'],
[r('\\bthere is (?:many|several|two|three|four|five|six|some \\w+s\\b)'),'Use “there are” with more than one thing.'],
[r('\\b(?:can|could|should|must|will|would) to\\b'),'Don’t put “to” after can, could, should, must, will or would.'],
[r('\\b(?:informations|advices|homeworks|furnitures|equipments|knowledges|peoples lives)\\b'),'Information, advice and homework have no plural -s.'],
[r('\\bmore (?:better|worse|easier|bigger|smaller|cheaper|faster)\\b'),'Don’t use “more” with words like better or easier.'],
[r('\\b(?:discuss|discusses|discussed) about\\b'),'Say “discuss something”, without “about”.'],
[r('\\bin (?:the )?other hand\\b'),'The phrase is “on the other hand”.'],
[r('\\b(?:although|though)\\b[^.!?;]*, but\\b'),'Use “although” or “but”, not both.'],
[r('\\blook(?:ing)? forward to (?:hear|see|meet|receive)\\b'),'After “look forward to”, use -ing.'],
[r('\\b(?:dont|doesnt|didnt|cant|isnt|arent|wasnt|couldnt|wouldnt|im|ive)\\b'),'Add the apostrophe (don’t, can’t, I’m).'],
[r('\\bon (?:\\d{1,2}[:.]\\d\\d|\\d{1,2} ?(?:o[’\']?clock|[ap]\\.?m))'),'Use “at” with a clock time.'],
[r('\\b(?:in|at) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\b'),'Use “on” with days.'],
[r('\\ban university\\b'),'Say “a university”.'],
[r('\\b(?!(?:had|that)\\b)(\\w{2,}) \\1\\b'),'You wrote the same word twice.']];
const END=[r('[^.!?”"\')]$',''),'Finish with a full stop, question mark or exclamation mark.'];
const PRES=[r('\\b(?:my|his|her) (?:mother|father|brother|sister|uncle|aunt|cousin|friend|grandmother|grandfather|wife|husband) (?:have|go|like|live|work|play|study|help|cook|love)\\b'),'One person: the verb needs -s (my brother works).'];
const PAST=[r('\\b(?:yesterday|last (?:week|year|month|summer|winter|night)|ago),? (?:I|we|he|she|they) (?:go|am|is|are|have|has|see|take|visit|travel|goes|want|decide)\\b'),'This happened in the past. Use the past simple.'];
const SHORT=[r('\\b(?:\\w+n[’\']t|I[’\']m|I[’\']ve|I[’\']d|I[’\']ll|it[’\']s|they[’\']re|we[’\']re|you[’\']re|there[’\']s|that[’\']s)\\b'),'Avoid short forms such as don’t or I’m in formal writing.'];
function check(D,x,s){s=s.trim();if(!s)return[];let l=[...COMMON];if(!x.free)l.push(END);if(D.tense=='present')l.push(PRES);if(D.tense=='past')l.push(PAST);if(D.formal)l.push(SHORT);return l.filter(a=>a[0].test(s)).map(a=>a[1])}
const hits=(p,ws)=>ws.reduce((n,w)=>n+(p.match(/^\W+$/.test(w)?new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'):new RegExp('(?:^|[^\\p{L}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[’']/g,'[’\']')+'(?![\\p{L}])','giu'))||[]).length,0);
const names=['Read','Plan','Practise','Write','Check'];
function mount(root,D,o={}){
const blank=()=>({step:0,h:D.layers[0][0],notes:{},text:{},quiz:{},ticks:{},name:''}),KEY='wp-'+D.id;
let st=blank(),last='s-0',sure=0;
const el=document.createElement('div');el.className='wp';root.replaceChildren(el);const $=i=>el.querySelector('#'+i);
el.innerHTML=`<header class="sky"><div class="top"><h1>${esc(D.title)}</h1><p>Write it in five small steps.</p></div>${motif(D.motif,'mot')}<svg class="land" viewBox="0 0 900 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 78Q130 20 270 66T560 52T900 70V170H0z" fill="#6f8fb0" opacity=".55"/><path d="M0 92Q200 66 420 88T900 80V170H0z" fill="#3f6590"/><path d="M0 110Q240 90 480 106T900 100V170H0z" fill="#24407a"/><path d="M0 119Q225 111 450 115T900 112" fill="none" stroke="#f4d79a" stroke-width="7"/></svg><nav aria-label="Steps"></nav></header><main></main>`;
const save=()=>{o.onstate?.(st);if(!o.nosave)try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const X=D.sections,val=i=>(st.text[i]||'').trim();
const para=()=>{const a=X.map((x,i)=>val(i)).filter(Boolean);return a.join(D.join||' ')};
const head=(t,l)=>`<div><h2 id="h" tabindex="-1">${t}</h2><p class="lead">${l}</p></div>`;
const src=open=>D.source?`<details class="box" ${open?'open':''}><summary>${esc(D.source.title)}</summary><div class="src">${esc(D.source.text)}</div></details>`:'';
const model=()=>esc(D.model).replace(/\{(\w):([^}]*)\}/g,(m,k,s)=>`<mark class="${k==st.h?'on':''}">${s}</mark>`);
const views=[
()=>head('Read an example',esc(D.about))+`<div class="row">${D.layers.map(l=>`<button class="chip" id="h-${esc(l[0])}" data-h="${esc(l[0])}" aria-pressed="${st.h==l[0]}">${esc(l[1])}</button>`).join('')}</div><div class="box model">${model()}</div><div class="box"><h3>Now it is your turn</h3><p>${esc(D.task)}</p><p class="hint">Write ${D.max?`${D.goal} to ${D.max}`:`at least ${D.goal}`} words. Level ${esc(D.level)}.</p></div>`,
()=>head('Plan your ideas','Make short notes, not full sentences. Tap an idea to add it, or write your own.')+src(1)+X.map((x,i)=>`<div class="item"><label for="p-${i}">${esc(x.label)}</label><p class="hint">${esc(x.ask)}</p><input id="p-${i}" data-note="${i}" maxlength="300" value="${esc(st.notes[i])}"><div class="row ideas">${(x.ideas||[]).map((a,j)=>`<button id="d-${i}-${j}" data-idea="${i}" data-j="${j}">${esc(a)}</button>`).join('')}</div></div>`).join(''),
()=>head('Practise the language','Answer these quick questions. You will use this language in your writing.')+D.quiz.map((q,i)=>{const c=st.quiz[i],d=c!=null,ok=c==q[2];return`<div class="item q"><h3>${esc(q[0])}</h3><div class="row">${q[1].map((a,j)=>`<button id="q${i}-${j}" data-q="${i}" data-o="${j}" class="${d&&c==j?(ok?'r':'w'):''}" aria-pressed="${c==j}">${esc(a)}</button>`).join('')}</div><p aria-live="polite" class="${ok?'good':'bad'}">${d?(ok?'Correct. '+esc(q[3]):'Not yet. Try again.'):''}</p></div>`}).join(''),
()=>head('Write your text','Turn your notes into sentences. Tap a word at the bottom to add it.')+src(0)+X.map((x,i)=>`<div class="item"><label for="s-${i}">${esc(x.label)}</label>${st.notes[i]?`<p>Your notes: ${esc(st.notes[i])}</p>`:''}<textarea id="s-${i}" data-s="${i}" lang="en" rows="3" maxlength="3000">${esc(st.text[i])}</textarea><p class="hint">${x.start?`You can start: ${esc(x.start)}`:esc(x.ask)}</p><p class="bad" id="e-${i}" aria-live="polite">${check(D,x,val(i)).join(' ')}</p></div>`).join('')+`<p id="wc" class="hint"></p><div class="bank" role="group" aria-label="Useful words">${D.bank.map((w,i)=>`<button data-w="${i}">${esc(w)}</button>`).join('')}</div>`,
()=>{const p=para(),w=count(p),iss=X.flatMap((x,i)=>{const s=val(i),c=check(D,x,s);return s?(c.length?[[i,s.length>140?s.slice(0,140)+'…':s,c.join(' ')]]:[]):[[i,x.label,'This part is empty.']]}),more=[];
if(w<D.goal)more.push(`You have ${w} words. Try to write at least ${D.goal}. Add a reason, an example or a detail.`);if(D.max&&w>D.max)more.push(`You have ${w} words. Cut it to ${D.max} or fewer.`);
for(const n of D.need||[])if(hits(p,n[0])<n[1])more.push(n[2]);
return head('Check and finish','Read slowly, correct your text, then copy it and send it to your teacher.')+`<div class="box"><p class="para">${p?esc(p):'Your text will appear here when you write it.'}</p><p class="hint">${w} words</p></div><div class="item"><h3>Look again at these</h3>${iss.map(x=>`<div class="fix"><p>${esc(x[1])}<br><span class="bad">${x[2]}</span></p><button data-fix="${x[0]}">Fix it</button></div>`).join('')}${more.map(m=>`<p>${esc(m)}</p>`).join('')}${iss.length||more.length?'':'<p class="good">The page found no common mistakes.</p>'}<p class="hint">This page finds only some common mistakes. Check the rest yourself.</p></div><div><h3>My checklist</h3>${D.ticks.map((x,i)=>`<label class="tick"><input type="checkbox" id="k${i}" data-k="${i}" ${st.ticks[i]?'checked':''}>${esc(x)}</label>`).join('')}</div><div class="item"><label for="nm">Your name</label><input id="nm" maxlength="80" autocomplete="name" value="${esc(st.name)}"></div><div class="row"><button class="main" id="copy" ${p?'':'disabled'}>Copy my writing</button><button id="reset">Start again</button></div><p id="msg" aria-live="polite"></p><textarea id="out" readonly hidden rows="8" aria-label="Your text to copy"></textarea>`}];
const done=i=>[st.step>0,X.every((x,k)=>(st.notes[k]||'').trim()),D.quiz.every((q,k)=>st.quiz[k]==q[2]),X.every((x,k)=>val(k)),D.ticks.every((x,k)=>st.ticks[k])][i];
const wc=()=>{const e=$('wc');if(e)e.textContent=`${count(para())} words so far. Your goal is ${D.max?D.goal+' to '+D.max:'at least '+D.goal}.`};
const nav=()=>{el.querySelector('.sky').dataset.s=st.step;el.querySelector('.mot').style.left=10+st.step*20+'%';if(innerWidth<600)el.querySelector('.mot').style.left=[18,32,50,68,82][st.step]+'%';
el.querySelector('nav').innerHTML=names.map((n,i)=>`<button id="n${i}" data-go="${i}" class="${done(i)?'ok':''}" ${i==st.step?'aria-current="step"':''}><i>${i+1}</i>${n}</button>`).join('')};
const draw=id=>{el.querySelector('main').innerHTML=views[st.step]()+`<div class="foot">${st.step?`<button data-go="${st.step-1}">Back</button>`:'<span></span>'}${st.step<4?`<button class="main" data-go="${st.step+1}">Next: ${names[st.step+1]}</button>`:''}</div>`;nav();wc();save();if(id&&$(id))$(id).focus({preventScroll:id!='h'})};
const go=i=>{st.step=i;draw('h');el.scrollIntoView()};
const insert=(x,w)=>{const a=x.selectionStart??x.value.length,l=x.value.slice(0,a),z=x.value.slice(x.selectionEnd??a),ins=(l&&!/\s$/.test(l)?' ':'')+w+(/^\s/.test(z)?'':' ');x.value=l+ins+z;x.focus();x.setSelectionRange(a+ins.length,a+ins.length);x.dispatchEvent(new Event('input',{bubbles:true}))};
el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.go)go(+d.go);else if(d.h){st.h=d.h;draw(b.id)}
else if(d.idea){const x=$('p-'+d.idea),a=X[d.idea].ideas[d.j];if(!x.value.includes(a)){x.value=x.value.trim()?x.value.trim()+(/[,.?!]$/.test(x.value.trim())?' ':', ')+a:a;st.notes[d.idea]=x.value;nav();save()}}
else if(d.q){st.quiz[d.q]=+d.o;draw(b.id)}
else if(d.w)insert($(last)||$('s-0'),D.bank[d.w]);
else if(d.fix){st.step=3;draw();const x=$('s-'+d.fix);x.focus();x.scrollIntoView({block:'center'})}
else if(b.id=='copy'){const s=(st.name.trim()?st.name.trim()+'\n':'')+D.title+'\n\n'+para();try{await navigator.clipboard.writeText(s);$('msg').textContent='Copied. Now paste it in your message to your teacher.'}catch{const t=$('out');t.hidden=false;t.value=s;t.focus();t.select();$('msg').textContent='Select the text below and copy it.'}}
else if(b.id=='reset'){if(sure){sure=0;st=blank();go(0)}else{sure=1;b.textContent='Delete all my work?';setTimeout(()=>{sure=0;if($('reset'))$('reset').textContent='Start again'},4000)}}};
el.addEventListener('pointerdown',e=>{if(e.target.closest('.bank button')&&e.pointerType=='mouse')e.preventDefault()});
el.addEventListener('focusin',e=>{if(e.target.dataset.s&&e.target.tagName=='TEXTAREA')last=e.target.id});
el.addEventListener('input',e=>{const x=e.target,d=x.dataset;if(d.s&&x.tagName=='TEXTAREA'){st.text[d.s]=x.value;$('e-'+d.s).textContent='';wc();nav()}else if(d.note){st.notes[d.note]=x.value;nav()}else if(x.id=='nm')st.name=x.value;else if(d.k){st.ticks[d.k]=x.checked;nav()}save()});
el.addEventListener('focusout',e=>{const d=e.target.dataset;if(d?.s&&$('e-'+d.s))$('e-'+d.s).textContent=check(D,X[d.s],e.target.value).join(' ')});
let s=o.state;if(!s&&!o.nosave)try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(s?.text)st={...blank(),...s};draw()}
// returns a list of problems; empty means the data can be mounted
function problems(D){const e=[],str=(v,n)=>{if(typeof v!='string'||!v.trim())e.push(n+' is missing')};
for(const k of['title','level','task','about','model'])str(D?.[k],k);if(e.length)return e;
if(!(D.goal>0))e.push('word goal');for(const k of['layers','sections','quiz','bank','ticks'])if(!Array.isArray(D[k])||!D[k].length)e.push(k+' is empty');if(e.length)return e;
D.quiz.forEach((q,i)=>{if(!Array.isArray(q)||!q[0]||!Array.isArray(q[1])||q[1].length<2||!(q[2]>=0&&q[2]<q[1].length))e.push('question '+(i+1));else if(new Set(q[1]).size<q[1].length)e.push('question '+(i+1)+' repeats an option')});
D.sections.forEach((s,i)=>{if(!s?.label||!s.ask)e.push('part '+(i+1))});return e}
const file=(D,css,js)=>`<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(D.title)}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600&display=swap"><style>:root{color-scheme:light dark}body{margin:0}\n${css}</style></head><body><div id="app"></div><script type="application/json" id="pathway">${JSON.stringify(D).replace(/</g,'\\u003c')}<\/script><script>${js}\nPathway.mount(document.getElementById('app'),JSON.parse(document.getElementById('pathway').textContent));<\/script></body></html>`;
return{mount,problems,file,motif,plain,count,check,hits,esc,MOTIFS:Object.keys(MOTIF)}})();
if(typeof module!='undefined')module.exports=Pathway;
