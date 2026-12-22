{
const S=[{"n": "Strategy & Consulting", "i": "Analitzem el teu negoci i definim cap on ha d'anar.", "x": [["Marketing Strategy", "Desenvolupament d'estratègies de màrqueting."], ["Business Consulting", "Assessorament estratègic empresarial."], ["Market Research", "Investigació i anàlisi del mercat."], ["Competitor Analysis", "Estudi de competidors i posicionament."], ["Brand Positioning", "Definició del posicionament de marca."], ["Growth Strategy", "Planificació d'estratègies de creixement."], ["International Expansion", "Estratègies d'expansió a nous mercats."], ["Customer Experience (CX)", "Optimització de l'experiència del client."], ["Marketing Audit", "Auditoria de les accions de màrqueting actuals."], ["Business Development", "Identificació de noves oportunitats de negoci."]]}, {"n": "Branding & Identity", "i": "Donem forma a una marca amb identitat pròpia.", "x": [["Brand Strategy", "Essència, valors i personalitat de marca."], ["Brand Identity", "Creació de la identitat visual corporativa."], ["Logo Design", "Disseny de logotips i símbols."], ["Rebranding", "Renovació i actualització de marques."], ["Visual Identity", "Colors, tipografies i elements gràfics."], ["Brand Guidelines", "Manuals d'identitat i normes d'aplicació."], ["Art Direction", "Direcció artística i conceptual."], ["Packaging Design", "Disseny d'envasos i presentació de productes."], ["Graphic Design", "Disseny gràfic i publicitari."], ["Personal Branding", "Creació i desenvolupament de marques personals."], ["Brand Naming", "Creació de noms comercials i marques."]]}, {"n": "Creative & Production", "i": "Creem el contingut que fa parlar de la teva marca.", "x": [["Photography", "Fotografia corporativa, comercial i de producte."], ["Video Production", "Vídeos publicitaris i corporatius."], ["Content Creation", "Contingut per a plataformes digitals."], ["Reels & Short-form Video", "Vídeos curts per a xarxes socials."], ["Creative Direction", "Conceptualització i direcció de projectes creatius."], ["Copywriting", "Redacció de textos comercials i publicitaris."], ["Graphic Design", "Peces gràfiques i materials visuals."], ["Campaign Production", "Producció de campanyes publicitàries."], ["Editing & Post-production", "Edició de vídeo, fotografia i retoc."], ["UGC Production", "Contingut generat per creadors per a marques."], ["Product Styling", "Direcció estètica i preparació visual de productes."]]}, {"n": "Digital Marketing", "i": "Fem que la teva marca es vegi i connecti online.", "x": [["Social Media Management", "Gestió integral de xarxes socials."], ["Social Media Strategy", "Planificació i estratègia de continguts."], ["Community Management", "Gestió de comunitats i interacció amb clients."], ["Content Marketing", "Estratègies de contingut de valor."], ["SEO", "Posicionament orgànic als cercadors."], ["SEM", "Posicionament i publicitat als cercadors."], ["Email Marketing", "Newsletters i campanyes de correu electrònic."], ["Influencer Marketing", "Col·laboracions amb creadors i influencers."], ["Public Relations (PR)", "Comunicació i relacions públiques."], ["Online Reputation Management", "Gestió de la reputació digital."], ["Affiliate Marketing", "Estratègies de màrqueting d'afiliació."]]}, {"n": "Advertising & Growth", "i": "Convertim la inversió en clients i resultats.", "x": [["Paid Advertising", "Planificació i gestió de publicitat de pagament."], ["Meta Ads", "Campanyes a Instagram i Facebook."], ["Google Ads", "Campanyes de cerca, display i vídeo."], ["Lead Generation", "Captació de contactes comercials."], ["Conversion Rate Optimization", "Optimització de conversions (CRO)."], ["Sales Funnel Development", "Processos de conversió i venda."], ["Performance Marketing", "Campanyes orientades al rendiment."], ["Retargeting", "Recuperació d'usuaris interessats."], ["Customer Acquisition", "Estratègies d'adquisició de clients."], ["Marketing Analytics", "Mesura i anàlisi dels resultats."], ["Retention Marketing", "Fidelització i retenció de clients."]]}, {"n": "Technology & Development", "i": "Construïm les eines digitals que fan créixer el negoci.", "x": [["Web Design", "Disseny de pàgines web corporatives."], ["Web Development", "Programació i desenvolupament web."], ["E-commerce Development", "Creació de botigues online."], ["UX/UI Design", "Experiència i interfície d'usuari."], ["Custom Software Development", "Programari a mida."], ["Mobile App Development", "Desenvolupament d'aplicacions mòbils."], ["CRM Implementation", "Sistemes de gestió de clients."], ["Marketing Automation", "Automatització de processos de màrqueting."], ["AI Solutions", "Integració de solucions d'intel·ligència artificial."], ["Web Maintenance", "Manteniment, actualització i seguretat web."], ["API Integrations", "Connexió entre plataformes i sistemes digitals."], ["Business Process Automation", "Automatització de processos empresarials."]]}];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.getElementById('grid').innerHTML=S.map((s,i)=>`<article class="card${i==0?' feat':''}" tabindex="0" data-i="${i}" aria-label="${esc(s.n)}: veure els serveis"><span class="n">Àrea ${i+1} de 6</span><h3>${esc(s.n)}</h3><p class="intro">${esc(s.i)}</p>
<div class="more">Veure els ${s.x.length} serveis</div><ul class="sr">${s.x.map(x=>`<li>${esc(x[0])}: ${esc(x[1])}</li>`).join('')}</ul></article>`).join('');
document.body.insertAdjacentHTML('beforeend','<div id="dim"></div><div id="pop" role="dialog" aria-modal="true"><button class="x" type="button" aria-label="Tancar">×</button><div class="pi"></div></div>');
{
const pop=document.getElementById('pop'),dim=document.getElementById('dim'),pi=pop.querySelector('.pi');
let cur=null,tm=0,closing=0;
const box=r=>{pop.style.left=r.left+'px';pop.style.top=r.top+'px';pop.style.width=r.width+'px';pop.style.height=r.height+'px'};
const open=card=>{
 if(cur===card)return;if(cur)shut(true);
 clearTimeout(closing);cur=card;const s=S[card.dataset.i];
 pi.innerHTML=`<span class="n">Àrea ${+card.dataset.i+1} de 6</span><h3>${esc(s.n)}</h3><p class="intro">${esc(s.i)}</p><ul>${s.x.map(x=>`<li><b>${esc(x[0])}</b>${esc(x[1])}</li>`).join('')}</ul>`;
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
}
document.getElementById('chips').innerHTML=S.map((s,i)=>`<label><input type="checkbox" id="sv${i}" value="${esc(s.n)}">${esc(s.n)}</label>`).join('');
const W=[["Visió global","Entenem el negoci en conjunt per desenvolupar solucions coherents i alineades amb els seus objectius."],["Estratègia personalitzada","Cada projecte parteix d'una anàlisi pròpia. No apliquem solucions genèriques."],["Creativitat amb propòsit","Cada element visual i cada acció tenen una funció: comunicar millor, diferenciar-se i generar valor."],["Solucions integrals","Connectem identitat corporativa, màrqueting, comunicació i desenvolupament digital en una mateixa direcció."],["Relacions a llarg termini","Construïm relacions professionals basades en la confiança, la implicació i l'evolució constant."]];
document.getElementById('why').innerHTML=W.map((w,i)=>`<div class="row"><span>0${i+1}</span><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('');
const Q=[["Amb quin tipus d'empreses treballeu?","Treballem amb empreses, emprenedors i marques que busquen una visió estratègica, presència digital i estratègia de creixement."],["Oferiu serveis individuals o només paquets integrals?","Oferim totes dues opcions. Pots contractar un servei concret o desenvolupar una solució integral que connecti diferents àrees del negoci."],["Com comença un projecte amb vosaltres?","Comencem amb una primera conversa per conèixer el negoci, entendre les necessitats i definir els objectius. A partir d'aquí, preparem una proposta personalitzada."],["Quin és el cost dels vostres serveis?","Cada projecte és diferent. El pressupost es defineix segons l'abast, l'objectiu i la complexitat. Preparem propostes adaptades a cada necessitat."],["Oferiu serveis de manteniment mensual?","Sí. Alguns serveis es poden desenvolupar mitjançant un seguiment continu, especialment en màrqueting, contingut i gestió digital."],["Desenvolupeu pàgines web i programes a mida?","Sí. Desenvolupem projectes digitals, des de pàgines web corporatives i comerços electrònics fins a solucions de programari adaptades a les necessitats de cada empresa."],["Treballeu amb empreses internacionals?","Sí. Tenim una visió internacional i podem desenvolupar projectes amb empreses de diferents mercats i ubicacions."],["Com feu el seguiment dels projectes?","Mantenim una comunicació directa i constant amb el client, compartint l'evolució del projecte, els avenços i els resultats."],["Quant temps es necessita per desenvolupar un projecte?","Depèn del tipus de servei i de la seva complexitat. Abans de començar, establim un calendari amb les diferents fases i terminis previstos."],["Puc contractar diversos serveis a la vegada?","Per descomptat. Podem coordinar diferents àrees de treball perquè tot segueixi una mateixa estratègia i identitat."],["Quina és la vostra manera de treballar?","Combinem visió global, estratègia, creativitat, contingut i desenvolupament digital. L'objectiu és transformar cada necessitat en una proposta personalitzada i fer evolucionar la marca amb coherència, identitat i valor."]];
document.getElementById('qa').innerHTML=Q.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
{const nv=document.querySelector('nav'),mb=document.getElementById('mb');
mb.addEventListener('click',()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
document.getElementById('mm').addEventListener('click',e=>{if(e.target.closest('a')){nv.classList.remove('open');mb.setAttribute('aria-expanded','false')}});}
const emA=document.getElementById('em'),EM=emA.dataset.u+'@'+emA.dataset.d;
emA.href='mailto:'+EM;emA.querySelector('span').textContent=EM;
const f=document.getElementById('f'),v=id=>document.getElementById(id).value.trim();
let body='';
f.addEventListener('submit',e=>{e.preventDefault();
 const er=document.getElementById('err');
 if(!v('nom')||!v('tel')){er.textContent="Omple el nom i el telèfon, si us plau.";return}
 if(!/^[+0-9 ().-]{6,20}$/.test(v('tel'))){er.textContent="Revisa el telèfon: només números, espais i el signe +.";return}
 if(v('mail')&&!/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(v('mail'))){er.textContent="Revisa el correu electrònic.";return}
 for(const k of ['empresa','nom','tel','mail','msg']){const el=document.getElementById(k);if(el.value.length>el.maxLength){er.textContent="Algun camp és massa llarg.";return}}
 document.getElementById('err').textContent='';
 const sv=[...f.querySelectorAll('#chips input:checked')].map(c=>c.value);
 body=`Empresa: ${v('empresa')||'-'}\nNom: ${v('nom')}\nTelèfon: ${v('tel')}\nCorreu: ${v('mail')||'-'}\nServeis: ${sv.join(', ')||'-'}\n\n${v('msg')}`;
 document.getElementById('mailto').href='mailto:'+EM+'?subject='+encodeURIComponent(('Nou projecte · '+(v('empresa')||v('nom'))).replace(/[\r\n]+/g,' ').slice(0,120))+'&body='+encodeURIComponent(body);
 document.getElementById('ok').classList.add('show');
});
document.getElementById('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(body);e.target.textContent='Copiat ✓'}catch(_){e.target.textContent='No s\'ha pogut copiar'}});
}
