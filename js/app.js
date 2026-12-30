{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=window.TUH_BASE,ALL=window.TUH_I18N,LANGS=Object.keys(ALL);
let LG='ca',T=ALL.ca;
const t=(k,o={})=>(T.ui[k]??ALL.ca.ui[k]).replace(/\{(\w)\}/g,(_,x)=>o[x]);
const S=()=>B.names.map((n,i)=>({n,i:T.svc[i][0],x:B.items[i].map((m,j)=>[m,T.svc[i][1][j]])}));
const renderGrid=()=>{document.getElementById('grid').innerHTML=S().map((s,i)=>`<article class="card${i==0?' feat':''}" tabindex="0" data-i="${i}" aria-label="${esc(t('cardAria',{s:s.n}))}"><span class="n">${esc(t('area',{n:i+1}))}</span><h3>${esc(s.n)}</h3><p class="intro">${esc(s.i)}</p>
<div class="more">${esc(t('more',{n:s.x.length}))}</div><ul class="sr">${s.x.map(x=>`<li>${esc(x[0])}: ${esc(x[1])}</li>`).join('')}</ul></article>`).join('')};
document.body.insertAdjacentHTML('beforeend','<div id="dim"></div><div id="pop" role="dialog" aria-modal="true"><button class="x" type="button" aria-label="Tancar" id="px">×</button><div class="pi"></div></div>');
{
const pop=document.getElementById('pop'),dim=document.getElementById('dim'),pi=pop.querySelector('.pi');
let cur=null,tm=0,closing=0;
const box=r=>{pop.style.left=r.left+'px';pop.style.top=r.top+'px';pop.style.width=r.width+'px';pop.style.height=r.height+'px'};
const open=card=>{
 if(cur===card)return;if(cur)shut(true);
 clearTimeout(closing);cur=card;const s=S()[card.dataset.i];
 pi.innerHTML=`<span class="n">${esc(t('area',{n:+card.dataset.i+1}))}</span><h3>${esc(s.n)}</h3><p class="intro">${esc(s.i)}</p><ul>${s.x.map(x=>`<li><b>${esc(x[0])}</b>${esc(x[1])}</li>`).join('')}</ul>`;
 const r=card.getBoundingClientRect(),w=Math.min(1000,innerWidth-(innerWidth<600?24:32));
 pop.style.transition='none';pop.className='';pop.style.display='block';
 pop.style.width=w+'px';pop.style.height='auto';
 const hh=Math.min(pi.scrollHeight+2,innerHeight-(innerWidth<600?24:40));
 box(r);pop.offsetWidth;pop.style.transition='';
 card.classList.add('away');dim.classList.add('on');
 requestAnimationFrame(()=>{box({left:(innerWidth-w)/2,top:(innerHeight-hh)/2,width:w,height:hh});pop.classList.add('full')});
};
const shut=now=>{
 if(!cur)return;const card=cur;cur=null;
 pop.classList.remove('full');dim.classList.remove('on');
 if(now){pop.style.display='none';card.classList.remove('away');return}
 box(card.getBoundingClientRect());
 closing=setTimeout(()=>{card.classList.remove('away');if(!cur)pop.style.display='none'},460);
};
const grid=document.getElementById('grid');
let byHover=false;
grid.addEventListener('pointerover',e=>{if(e.pointerType!='mouse')return;const c=e.target.closest('.card');if(!c||cur)return;clearTimeout(tm);tm=setTimeout(()=>{byHover=true;open(c)},140)});
grid.addEventListener('pointerout',e=>{if(!cur&&!e.relatedTarget?.closest?.('.card'))clearTimeout(tm)});
document.addEventListener('pointermove',e=>{if(!cur||!byHover||e.pointerType!='mouse')return;const r=pop.getBoundingClientRect(),c=cur.getBoundingClientRect(),inn=b=>e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;if(!inn(r)&&!inn(c))shut()});
grid.addEventListener('click',e=>{const c=e.target.closest('.card');if(c&&!cur){byHover=false;open(c)}});
grid.addEventListener('keydown',e=>{const c=e.target.closest('.card');if(c&&(e.key=='Enter'||e.key==' ')){e.preventDefault();open(c);pop.querySelector('.x').focus()}});
dim.addEventListener('click',()=>shut());
pop.querySelector('.x').addEventListener('click',()=>{const c=cur;shut();c?.focus()});
addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
addEventListener('scroll',()=>{if(cur&&byHover)shut(true)},{passive:true});
addEventListener('resize',()=>shut(true));
window.tuhShut=()=>shut(true);
}
document.getElementById('chips').innerHTML=B.names.map((n,i)=>`<label><input type="checkbox" id="sv${i}" value="${esc(n)}">${esc(n)}</label>`).join('');
const renderWhy=()=>{document.getElementById('why').innerHTML=T.why.map((w,i)=>`<div class="row"><span>0${i+1}</span><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`).join('')};
const renderFaq=()=>{document.getElementById('qa').innerHTML=T.faq.map(q=>`<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')};
{const nv=document.querySelector('nav'),mb=document.getElementById('mb');
mb.addEventListener('click',()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
document.getElementById('mm').addEventListener('click',e=>{if(e.target.closest('a')){nv.classList.remove('open');mb.setAttribute('aria-expanded','false')}});}
const emA=document.getElementById('em'),EM=emA.dataset.u+'@'+emA.dataset.d;
emA.href='mailto:'+EM;emA.querySelector('span').textContent=EM;
const f=document.getElementById('f'),v=id=>document.getElementById(id).value.trim();
let body='';
f.addEventListener('submit',e=>{e.preventDefault();
 const er=document.getElementById('err');
 if(!v('nom')||!v('tel')){er.textContent=t('e.req');return}
 if(!/^[+0-9 ().-]{6,20}$/.test(v('tel'))){er.textContent=t('e.tel');return}
 if(v('mail')&&!/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(v('mail'))){er.textContent=t('e.mail');return}
 for(const k of ['empresa','nom','tel','mail','msg']){const el=document.getElementById(k);if(el.value.length>el.maxLength){er.textContent=t('e.long');return}}
 document.getElementById('err').textContent='';
 const sv=[...f.querySelectorAll('#chips input:checked')].map(c=>c.value);
 body=`${t('m.company')}: ${v('empresa')||'-'}\n${t('m.name')}: ${v('nom')}\n${t('m.phone')}: ${v('tel')}\n${t('m.mail')}: ${v('mail')||'-'}\n${t('m.svc')}: ${sv.join(', ')||'-'}\n\n${v('msg')}`;
 document.getElementById('mailto').href='mailto:'+EM+'?subject='+encodeURIComponent((t('subj')+' · '+(v('empresa')||v('nom'))).replace(/[\r\n]+/g,' ').slice(0,120))+'&body='+encodeURIComponent(body);
 document.getElementById('ok').classList.add('show');
});
document.getElementById('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(body);e.target.textContent=t('copied')}catch(_){e.target.textContent=t('copyfail')}});

const pick=()=>{
 const q=new URLSearchParams(location.search).get('lang');if(LANGS.includes(q))return q;
 try{const s=localStorage.getItem('tuhlab-lang');if(LANGS.includes(s))return s}catch(_){}
 for(const l of navigator.languages||[navigator.language||'']){const b=String(l).toLowerCase().split('-')[0];if(LANGS.includes(b))return b}
 return 'en';
};
const setLang=(l,save)=>{
 LG=l;T=ALL[l];window.tuhShut?.();
 document.documentElement.lang=l;document.title=t('title');
 document.querySelector('meta[name=description]')?.setAttribute('content',t('desc'));
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t);
 for(const e of document.querySelectorAll('[data-th]'))e.innerHTML=t(e.dataset.th);
 for(const e of document.querySelectorAll('[data-ta]'))e.setAttribute('aria-label',t(e.dataset.ta));
 document.getElementById('px').setAttribute('aria-label',t('close'));
 document.getElementById('copy').textContent=t('ok.copy');
 renderGrid();renderWhy();renderFaq();
 document.getElementById('lang').value=l;
 if(save)try{localStorage.setItem('tuhlab-lang',l)}catch(_){}
};
document.getElementById('lang').addEventListener('change',e=>setLang(e.target.value,true));
setLang(pick());
}

