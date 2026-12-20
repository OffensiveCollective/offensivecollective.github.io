'use strict';
const byId=id=>document.getElementById(id);
const all=s=>Array.from(document.querySelectorAll(s));
const i18n={
  es:{
    skip:'Saltar al contenido',projects:'Proyectos',docs:'Documentación',updates:'Novedades',faq:'Preguntas',contact:'Contacto',search:'Buscar',language:'Idioma',menu:'Menú',tagline:'Seguridad de código abierto',
    lead:'Creamos herramientas de código abierto para equipos de Red Team e investigamos cómo usar IA en pruebas de seguridad autorizadas.',
    explore:'Ver proyectos',earth:'Globo ilustrativo. Gíralo con las flechas del teclado.',pause:'Pausar animación',play:'Reproducir animación',drag:'Arrastra para girar',
    allProjects:'Todos los proyectos',pending:'En preparación',origin:'Proyecto original de BitterSecurity · Apache 2.0',availability:'El repositorio de Offensive Collective aún no está disponible.',
    summary:'Pruebas de penetración asistidas por IA para evaluaciones autorizadas.',fork:'Offensive Collective mantiene esta versión derivada de',repo:'Repositorio',guides:'Leer las guías',
    manual:'Guía de ARTEX',join:'Colaborar con ARTEX',report:'Informar de una vulnerabilidad en privado',news:'Nuevo perfil de la organización',all:'Todas las versiones',
    questions:'Preguntas frecuentes',q1:'¿Quién puede usar ARTEX?',a1:'Los equipos de seguridad pueden usar ARTEX en sistemas propios o cuando tengan autorización expresa. Definan el alcance antes de iniciar las pruebas.',
    q2:'¿Cómo puedo participar?',a2:'Consulta la guía de colaboración. Puedes mejorar las traducciones, aclarar la documentación o proponer un cambio para su revisión.',
    q3:'¿Dónde informo de un problema de seguridad?',a3:'Utiliza el canal privado de la política de seguridad. Evita compartir información sensible en incidencias públicas o en el chat.',
    talk:'Escríbenos por correo para hablar de colaboraciones y licencias. Sigue las novedades del proyecto en Telegram.',top:'Volver arriba ↑',close:'Cerrar',nothing:'Sin resultados. Prueba otra palabra.',hint:'Buscar proyectos, guías y novedades…'
  },
  pt:{
    skip:'Ir para o conteúdo',projects:'Projetos',docs:'Documentação',updates:'Novidades',faq:'Dúvidas',contact:'Contato',search:'Pesquisar',language:'Idioma',menu:'Menu',tagline:'Segurança de código aberto',
    lead:'Criamos ferramentas de código aberto para equipes de Red Team e pesquisamos o uso de IA em testes de segurança autorizados.',
    explore:'Ver projetos',earth:'Globo ilustrativo. Use as setas do teclado para girar.',pause:'Pausar animação',play:'Reproduzir animação',drag:'Arraste para girar',
    allProjects:'Todos os projetos',pending:'Em preparação',origin:'Projeto original da BitterSecurity · Apache 2.0',availability:'O repositório da Offensive Collective ainda não está disponível.',
    summary:'Testes de intrusão com apoio de IA para avaliações autorizadas.',fork:'A Offensive Collective mantém esta versão derivada de',repo:'Repositório',guides:'Ler os guias',
    manual:'Guia do ARTEX',join:'Contribuir com o ARTEX',report:'Relatar uma vulnerabilidade em particular',news:'Novo perfil da organização',all:'Todas as versões',
    questions:'Perguntas frequentes',q1:'Quem pode usar o ARTEX?',a1:'Equipes de segurança podem usar o ARTEX em sistemas próprios ou com autorização explícita. Defina o escopo antes de iniciar os testes.',
    q2:'Como posso participar?',a2:'Consulte o guia de contribuição. Você pode melhorar as traduções, esclarecer a documentação ou enviar uma alteração para revisão.',
    q3:'Onde informo um problema de segurança?',a3:'Use o canal privado indicado na política de segurança. Evite publicar informações sensíveis em issues públicas ou no chat.',
    talk:'Envie um e-mail para tratar de colaborações e licenças. Acompanhe as novidades do projeto no Telegram.',top:'Voltar ao topo ↑',close:'Fechar',nothing:'Nenhum resultado. Tente outra palavra.',hint:'Pesquisar projetos, guias e novidades…'
  },
  en:{pause:'Pause animation',play:'Play animation',hint:'Search projects, guides and updates…'}
};
// Use the same public cards for the navigation and local search.
const projectMenu=byId('projectMenu');
const projects=all('#projects article[id]').map(card=>{
  const name=byId(card.getAttribute('aria-labelledby')).textContent;
  const link=document.createElement('a');
  link.href='#'+card.id;
  link.textContent=name;
  const badge=card.querySelector('.badge');
  if(badge){
    const meta=document.createElement('small');
    meta.textContent=badge.textContent;
    if(badge.dataset.t)meta.dataset.t=badge.dataset.t;
    link.append(meta);
  }
  projectMenu.querySelector('.project-list').append(link);
  return {card,name};
});
for(const el of all('[data-t]'))i18n.en[el.dataset.t]=el.textContent;
for(const el of all('[data-label]'))i18n.en[el.dataset.label]=el.getAttribute('aria-label');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lang='en',running=!reduced.matches;
const motion=byId('motion'),languages=byId('languages');
function updateMotion(){
  motion.classList.toggle('paused',!running);
  motion.setAttribute('aria-label',i18n[lang][running?'pause':'play']);
  motion.title=motion.getAttribute('aria-label');
}
function translate(code){
  lang=['en','es','pt'].includes(code)?code:'en';
  document.documentElement.lang=lang==='pt'?'pt-BR':lang;
  languages.value=lang;
  byId('lang').textContent=lang.toUpperCase();
  const t=i18n[lang];
  for(const el of all('[data-t]'))el.textContent=t[el.dataset.t];
  for(const el of all('[data-label]'))el.setAttribute('aria-label',t[el.dataset.label]);
  for(const el of all('[data-doc]'))el.href=el.href.replace(/README_[A-Z]{2}/,'README_'+lang.toUpperCase());
  for(const el of all('time'))el.textContent=new Date(el.dateTime+'T12:00:00Z').toLocaleDateString(lang==='en'?'en-GB':document.documentElement.lang,{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'});
  byId('query').placeholder=t.hint;
  document.title='Offensive Collective — '+t.tagline;
  updateMotion();
}
languages.onchange=()=>{
  translate(languages.value);
  try{localStorage.setItem('oc-language',lang)}catch{}
};
let stored;
try{stored=localStorage.getItem('oc-language')}catch{}
translate(stored);
const menu=byId('menu'),links=byId('links');
function expand(open){
  if(!open)projectMenu.open=false;
  links.classList.toggle('expanded',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>expand(!links.classList.contains('expanded'));
document.addEventListener('click',e=>{
  if(menu.contains(e.target)||e.target.closest('#projectMenu summary'))return;
  if(!links.contains(e.target)||e.target.closest('a'))expand(false);
});
document.addEventListener('focusin',e=>{
  if(!projectMenu.contains(e.target))projectMenu.open=false;
  if(!links.contains(e.target)&&!menu.contains(e.target))expand(false);
});
matchMedia('(max-width:1120px)').addEventListener('change',()=>expand(false));
const finder=byId('finder'),q=byId('query'),results=byId('results');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function find(){
  const terms=normalize(q.value).trim().split(/\s+/);
  const hits=[
    ...projects.map(({card,name})=>['projects','#'+card.id,card.textContent,name]),
    ['docs','#docs','ARTEX '+i18n[lang].manual],['updates','#updates','ARTEX v1.0.2 '+i18n[lang].news],['join','#docs','contribute colaboración contribuição'],['report','#docs','security seguridad segurança'],['questions','#faq','FAQ'],['contact','#contact','email Telegram offensivecollective@protonmail.com']
  ];
  results.replaceChildren();
  hits.forEach(([key,link,extra,name])=>{
    const title=i18n[lang][key]+(name?' · '+name:'');
    if(!terms.every(word=>normalize(title+' '+extra).includes(word)))return;
    const a=document.createElement('a');a.textContent=title;a.href=link;
    a.onclick=()=>{finder.close();const target=byId(link.slice(1));target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView()};
    results.append(a);
  });
  byId('empty').hidden=results.childElementCount>0;
}
byId('search').onclick=()=>{expand(false);q.value='';find();finder.showModal();q.focus()};
byId('close').onclick=()=>finder.close();
q.oninput=find;
q.onkeydown=e=>{if(e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();const a=results.firstElementChild;if(a)e.key==='Enter'?a.click():a.focus()}};
results.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();const el=e.key==='ArrowUp'?e.target.previousElementSibling||q:e.target.nextElementSibling;if(el)el.focus()}};
finder.onclick=e=>{if(e.target===finder){const r=finder.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)finder.close()}};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&projectMenu.open){
    projectMenu.open=false;
    projectMenu.querySelector('summary').focus();
    return;
  }
  if(e.key==='Escape'&&links.classList.contains('expanded')){expand(false);menu.focus()}
  if(!finder.open&&!e.altKey&&(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))){e.preventDefault();byId('search').click()}
});
function ribbon(){
  const ctx=byId('ribbon').getContext('2d');ctx.scale(2,2);
  for(let i=0;i<80;i++){
    ctx.beginPath();ctx.strokeStyle='rgba(239,33,66,'+(.78-i/119)+')';ctx.lineWidth=.85;
    for(let j=0;j<=650;j+=3){let v=j/650;ctx.lineTo(j,118+Math.sin(v*7+i*.023)*66+i*.84+Math.cos(v*9+i*.021)*26)}
    ctx.stroke();
  }
}
ribbon();
const earth=byId('earth'),ctx=earth.getContext('2d');
const scale=Math.min(2,Math.max(1,window.devicePixelRatio||1));
earth.width=Math.round(700*scale);earth.height=Math.round(600*scale);ctx.scale(scale,scale);
const draw=makeGlobe(ctx);
let lon=-17,lat=22,t=650,last=0,frame=0,seen=true,start=null;
const render=()=>draw(lon,lat,t);
function tick(now){
  frame=0;
  if(!running||document.hidden||!seen||start)return;
  if(now-last>48){
    const dt=Math.min(now-last,90);last=now;t+=dt;lon+=dt*.00165;render();
  }
  animate();
}
function animate(){if(!frame&&running&&seen&&!document.hidden&&!start)frame=requestAnimationFrame(tick)}
function setRunning(value){running=value;updateMotion();animate()}
motion.onclick=()=>setRunning(!running);
reduced.addEventListener('change',e=>setRunning(!e.matches));
document.addEventListener('visibilitychange',animate);
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;animate()}).observe(earth);
function clamp(n){return Math.max(-70,Math.min(70,n))}
earth.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  start=[e.clientX,e.clientY,lon,lat];earth.setPointerCapture(e.pointerId);
};
earth.onpointermove=e=>{
  if(!start||!e.isPrimary)return;
  const factor=150/earth.clientWidth;
  lon=start[2]-(e.clientX-start[0])*factor;
  lat=clamp(start[3]+(e.clientY-start[1])*factor);
  render();
};
earth.onlostpointercapture=earth.onpointercancel=earth.onpointerup=()=>{start=null;animate()};
earth.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))return;
  e.preventDefault();
  if(e.key===' ')setRunning(!running);
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')lon+=e.key==='ArrowLeft'?-8:8;
  else lat=clamp(lat+(e.key==='ArrowUp'?8:-8));
  render();
};
render();animate();
