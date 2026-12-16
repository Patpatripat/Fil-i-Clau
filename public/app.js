/* Fil i Clau · web estática bilingüe (ES / VA).
   Los productos, precios, tamaños, maderas y envíos están en catalogo.json (se comparte con el servidor de pagos). */
const KEY='f7bdba79-f66e-4777-8c2a-1d479ec1b21b',MAIL='contact@filiclau.com',IG='https://www.instagram.com/fil_i_clau/';

const T={es:{home:'Inicio',cols:'Colecciones',contact:'Contacto',cart:'Carrito',colsh:'Nuestras colecciones',nav:'Especial Navidad',tag:'Hilos que conectan',hero_t:'Arte en hilorama hecho a mano',hero_s:'Cuadros personalizados para llenar rincones especiales.',hero_b:'Ver colecciones',feat:'Piezas destacadas',all:'Todas',from:'Desde',
how:'¿Cómo funciona?',h1:'Elige tu diseño',h1t:'Busca en las colecciones el cuadro que te guste.',h2:'Personalízalo',h2t:'Elige tamaño, nombre, colores y extras.',h3:'Paga online',h3t:'Pago seguro al hacer el pedido, sin dar datos bancarios.',h4:'Recíbelo en casa',h4t:'Tardamos 15 días como mínimo, según la pieza.',
fondo:'Color del cuadrado de fondo',fondoh:'Toca el color que prefieras',what:'¿Qué es el hilorama?',faq:'FAQ',faqt:'Preguntas frecuentes',tarifas:'Consultar tarifas de envío',a0:'El hilorama es una técnica artesanal en la que se tensan hilos entre clavos que siguen una silueta en una base de madera para crear figuras y diseños diferentes.',a0b:'Hoy, detrás de cada hilo hay una historia que contar. Cada cuadro se hace a mano, uno a uno, y se personaliza para ti.',abm:'Conoce nuestra historia',
hist:'Nuestra historia',histsub:'Hilos que cuentan historias',
s1:'Fil i Clau nace de un hobby que, casi por casualidad, se convirtió en una forma de expresar emociones, conectar con las personas y crear recuerdos únicos.',
s2:'Todo empezó con un cuadro para decorar mi propia casa y más tarde, haciendo creaciones sencillas para regalar a personas especiales. Sin conocer previamente la técnica, descubrí el hilorama y fui haciendo pequeños encargos que me animaron a lanzar este proyecto.',
s3:'Elegí Fil i Clau porque significa «hilo y clavo» en valenciano. Un nombre que guarda un significado muy especial: un homenaje a mi hermana Claudia y a La Terreta, la tierra de donde vengo.',
ess:'Nuestra esencia',v1:'Artesanía',v1t:'El valor del tiempo y los pequeños detalles.',v2:'Conexión',v2t:'Hilos que unen personas, emociones y recuerdos.',v3:'Singularidad',v3t:'Creaciones únicas, porque cada historia también lo es.',v4:'Alegría',v4t:'Color, creatividad y emoción en cada pieza.',
size:'Tamaño',sP:'Pequeño',sM:'Mediano',sG:'Grande',sXG:'Muy grande',led:'Añadir luz LED',ledi:'Incluye luz LED',ledl:'Luz LED',wood:'Tipo de madera',design:'Diseño',
nmq:'¿Qué nombre quieres que aparezca?',addn:'Añadir nombre',addt:'Añadir tabla con nombre debajo',ini1:'Iniciales que deben aparecer',ini2:'Iniciales que aparecerán',ini3:'Iniciales que quieres que aparezcan',exq:'¿Quieres añadir fecha u otro elemento?',exl:'¿Qué quieres añadir?',elq:'¿Qué elementos quieres que aparezcan?',elh:'Indica cuántos de cada uno',nm:'Nombre que quieres que aparezca',dt:'¿Qué detalle te gustaría que apareciera?',dtn:'Se elegirá un diseño del detalle que sea gráficamente sencillo para garantizar un buen resultado en la técnica de hilorama.',font:'Tipografía',
euc:'Eucalipto preservado',flo:'Flores preservadas (elige las que quieras)',colors:'Colores del hilo',date:'¿Para cuándo lo necesitas? (opcional)',datemin:'Mínimo 15 días de elaboración desde el encargo.',blk:'Por vacaciones de Navidad, no entregamos pedidos hasta el',
logon:'¿Tienes ya tu logo? Envíanoslo desde Contacto.',logol:'Enviar mi logo',
add:'Añadir al carrito',price:'Precio',cpick:'Toca los colores que te gusten',see:'Ver y personalizar',
cempty:'Tu carrito está vacío.',keep:'Seguir comprando',rm:'Quitar',sub:'Subtotal',ship:'Envío (España peninsular)',total:'Total',
you:'Tus datos',name:'Nombre y apellidos',email:'Correo electrónico',phone:'Teléfono',addr:'Dirección de envío',cp:'Código postal',city:'Ciudad',notes:'Comentarios (opcional)',
acc:'He leído y acepto la política de privacidad y las condiciones de venta.',send:'Hacer pedido y pagar',
zona:'De momento solo enviamos a la España peninsular (no a Canarias, Baleares, Ceuta ni Melilla).',dl:'Envío a domicilio (España peninsular, con seguimiento y seguro)',pk:'Recogida gratuita en Sevilla',pkn:'Sin dirección de envío: te escribiremos para quedar.',err:'No hemos podido iniciar el pago. Inténtalo de nuevo o escríbenos a '+MAIL,nopay:'El pago online no está disponible ahora mismo. Escríbenos a '+MAIL,
pokt:'¡Pago recibido, gracias!',pokp:'Hemos recibido tu pedido y tu pago. Te escribiremos por correo para confirmar los detalles y, si quieres, enviarnos fotos de referencia.',
cth:'Contacto',ci:'¿Tienes una idea, una duda o quieres un diseño a tu medida? Escríbenos.',igt:'Síguenos y mira los últimos trabajos',cn:'Nombre',ce:'Correo electrónico',cs:'Asunto',cm:'Mensaje',cfile:'Adjuntar archivo (opcional)',cfh:'Por ejemplo, tu logo. Imagen o PDF, máximo 5 MB.',cbig:'El archivo pesa más de 5 MB. Envíanoslo por correo a '+MAIL,cgo:'Enviar mensaje',cok:'¡Mensaje enviado! Te respondemos lo antes posible.',cerr:'No hemos podido enviar el mensaje. Escríbenos a '+MAIL,
aviso:'Aviso legal',priv:'Privacidad',cond:'Condiciones de venta',rights:'Hecho a mano y con detalle',ps:'Cada pieza se fabrica a medida: no admite devolución por desistimiento.',yes:'Sí',no:'No',inc:'Incluida',
nf:'Esta página no existe.'},
va:{home:'Inici',cols:'Col·leccions',contact:'Contacte',cart:'Carret',colsh:'Les nostres col·leccions',nav:'Especial Nadal',tag:'Fils que connecten',hero_t:'Art en hilorama fet a mà',hero_s:'Quadres personalitzats per a omplir racons especials.',hero_b:'Veure col·leccions',feat:'Peces destacades',all:'Totes',from:'Des de',
how:'Com funciona?',h1:'Tria el teu disseny',h1t:'Busca a les col·leccions el quadre que t’agrade.',h2:'Personalitza’l',h2t:'Tria mida, nom, colors i extres.',h3:'Paga en línia',h3t:'Pagament segur en fer la comanda, sense donar dades bancàries.',h4:'Rep-lo a casa',h4t:'Tardem 15 dies com a mínim, segons la peça.',
fondo:'Color del quadrat de fons',fondoh:'Toca el color que prefereixes',what:'Què és el hilorama?',faq:'FAQ',faqt:'Preguntes freqüents',tarifas:'Consultar tarifes d’enviament',a0:'El hilorama és una tècnica artesanal en què es tensen fils entre claus que segueixen una silueta en una base de fusta per a crear figures i dissenys diferents.',a0b:'Hui, darrere de cada fil hi ha una història per contar. Cada quadre es fa a mà, un a un, i es personalitza per a tu.',abm:'Coneix la nostra història',
hist:'La nostra història',histsub:'Fils que conten històries',
s1:'Fil i Clau naix d’un hobby que, quasi per casualitat, es va convertir en una manera d’expressar emocions, connectar amb les persones i crear records únics.',
s2:'Tot va començar amb un quadre per a decorar ma casa i més tard, fent creacions senzilles per a regalar a persones especials. Sense conéixer prèviament la tècnica, vaig descobrir el hilorama i vaig anar fent xicotets encàrrecs que em van animar a llançar este projecte.',
s3:'Vaig triar Fil i Clau perquè vol dir «hilo y clavo» en valencià. Un nom que guarda un significat molt especial: un homenatge a la meua germana Claudia i a la Terreta, la terra d’on vinc.',
ess:'La nostra essència',v1:'Artesania',v1t:'El valor del temps i els xicotets detalls.',v2:'Connexió',v2t:'Fils que uneixen persones, emocions i records.',v3:'Singularitat',v3t:'Creacions úniques, perquè cada història també ho és.',v4:'Alegria',v4t:'Color, creativitat i emoció en cada peça.',
size:'Mida',sP:'Xicoteta',sM:'Mitjana',sG:'Gran',sXG:'Molt gran',led:'Afegir llum LED',ledi:'Inclou llum LED',ledl:'Llum LED',wood:'Tipus de fusta',design:'Disseny',
nmq:'Quin nom vols que aparega?',addn:'Afegir nom',addt:'Afegir taula amb nom davall',ini1:'Inicials que han d’aparéixer',ini2:'Inicials que apareixeran',ini3:'Inicials que vols que aparguen',exq:'Vols afegir una data o un altre element?',exl:'Què vols afegir?',elq:'Quins elements vols que aparguen?',elh:'Indica quants de cadascun',nm:'Nom que vols que aparega',dt:'Quin detall t’agradaria que isquera?',dtn:'Es triarà un disseny del detall que siga gràficament senzill per a garantir un bon resultat en la tècnica del hilorama.',font:'Tipografia',
euc:'Eucaliptus preservat',flo:'Flors preservades (tria les que vulgues)',colors:'Colors del fil',date:'Per a quan el necessites? (opcional)',datemin:'Mínim 15 dies d’elaboració des de l’encàrrec.',blk:'Per vacances de Nadal, no lliurem comandes fins al',
logon:'Ja tens el teu logo? Envia’ns-el des de Contacte.',logol:'Enviar el meu logo',
add:'Afegir al carret',price:'Preu',cpick:'Toca els colors que t’agraden',see:'Veure i personalitzar',
cempty:'El teu carret està buit.',keep:'Continuar comprant',rm:'Llevar',sub:'Subtotal',ship:'Enviament (Espanya peninsular)',total:'Total',
you:'Les teues dades',name:'Nom i cognoms',email:'Correu electrònic',phone:'Telèfon',addr:'Adreça d’enviament',cp:'Codi postal',city:'Ciutat',notes:'Comentaris (opcional)',
acc:'He llegit i accepte la política de privacitat i les condicions de venda.',send:'Fer comanda i pagar',
zona:'De moment només enviem a l’Espanya peninsular (no a Canàries, Balears, Ceuta ni Melilla).',dl:'Enviament a domicili (Espanya peninsular, amb seguiment i assegurança)',pk:'Arreplega gratuïta a Sevilla',pkn:'Sense adreça d’enviament: t’escriurem per a quedar.',err:'No hem pogut iniciar el pagament. Torna-ho a provar o escriu-nos a '+MAIL,nopay:'El pagament en línia no està disponible ara mateix. Escriu-nos a '+MAIL,
pokt:'Pagament rebut, gràcies!',pokp:'Hem rebut la teua comanda i el teu pagament. T’escriurem per correu per a confirmar els detalls i, si vols, enviar-nos fotos de referència.',
cth:'Contacte',ci:'Tens una idea, un dubte o vols un disseny a la teua mida? Escriu-nos.',igt:'Segueix-nos i mira els últims treballs',cn:'Nom',ce:'Correu electrònic',cs:'Assumpte',cm:'Missatge',cfile:'Adjuntar arxiu (opcional)',cfh:'Per exemple, el teu logo. Imatge o PDF, màxim 5 MB.',cbig:'L’arxiu pesa més de 5 MB. Envia’ns-el per correu a '+MAIL,cgo:'Enviar missatge',cok:'Missatge enviat! Et responem com abans.',cerr:'No hem pogut enviar el missatge. Escriu-nos a '+MAIL,
aviso:'Avís legal',priv:'Privacitat',cond:'Condicions de venda',rights:'Fet a mà i amb detall',ps:'Cada peça es fabrica a mida: no admet devolució per desistiment.',yes:'Sí',no:'No',inc:'Inclosa',
nf:'Aquesta pàgina no existeix.'}};

const CD={infantil:{es:'Diseños creados para decorar rincones especiales de los más pequeños.',va:'Dissenys creats per a decorar racons especials dels més xicotets.'},
hogar:{es:'Diseños pensados para decorar tu casa, en diferentes momentos del año.',va:'Dissenys pensats per a decorar la teua casa, en diferents moments de l’any.'},
tradicion:{es:'Creaciones especiales para rendir homenaje a las tradiciones más bonitas.',va:'Creacions especials per a retre homenatge a les tradicions més boniques.'},
negocios:{es:'Diseños de logotipos totalmente personalizados.',va:'Dissenys de logotips totalment personalitzats.'}};
CD.empresas=CD.negocios;
const cdesc=c=>{const k=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),d=CD[k(c)]||CD[k(CATS[c]&&CATS[c].es)];return d?d[L]:''};
let CAT,P,CATS,L='es',cur={},CART=[];
try{L=localStorage.getItem('lang')||'es'}catch(e){}
try{CART=JSON.parse(localStorage.getItem('fc-cart')||'[]')}catch(e){}
const saveCart=()=>{try{localStorage.setItem('fc-cart',JSON.stringify(CART))}catch(e){}};
const $=s=>document.querySelector(s),t=(k,lg=L)=>T[lg][k],pn=(p,lg=L)=>p[lg],byId=id=>P.find(p=>p.id==id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const E=n=>n.toLocaleString('es-ES',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' €';
const tag=c=>`<span class="tag" style="background:${CATS[c].bg};color:${CATS[c].c}">${CATS[c][L]}</span>`;

/* ---------- precios, tamaños y envío (la misma lógica está en src/worker.js) ---------- */
const sizesOf=p=>CAT.tamanos[p.sizes],cfg=()=>CAT.config;
const slabel=(s,lg=L)=>s.n?(s.k?t(s.k,lg)+' · ':'')+(s.d?'Ø':'')+s.n+' cm':t(s.k,lg);
const skey=s=>(s.d?'Ø':'')+(s.n||s.k);
const wAdd=(p,id)=>{const w=CAT.maderas.find(x=>x.id==id);return w&&(!p.maderas||p.maderas.includes(w.id))?(w.add||0):0};
const unit=it=>{const p=byId(it.id);return p.price+sizesOf(p)[it.s].add+wAdd(p,it.wood)+(it.led&&p.led=='opt'?cfg().led:0)+(it.nombre?.trim()?p.nameAdd||0:0)+(it.extra?p.extraAdd||0:0)};
const shipOf=it=>{const p=byId(it.id),v=CAT.envio.por_tamano[skey(sizesOf(p)[it.s])];return typeof v=='number'?v:cfg().envioBase};
let PICK=false;
const sumCart=()=>CART.reduce((a,i)=>a+unit(i),0),shipCart=()=>PICK||!CART.length?0:CART.reduce((a,i)=>Math.max(a,shipOf(i)),0)+(CART.length>1?(cfg().envioExtra||0):0);
const zoneOk=cp=>/^\d{5}$/.test(cp)&&!cfg().cpExcluidos.includes(cp.slice(0,2));
const nameOf=(list,es,lg=L)=>{const x=list.find(y=>y.es==es);return x?x[lg]:es};

/* ---------- navegación con URLs reales (sin #) ---------- */
function go(href){history.pushState(null,'',href);route()}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||a.target||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.origin!==location.origin||/\.[a-z0-9]+$/i.test(a.pathname))return;e.preventDefault();go(a.pathname+a.search+a.hash)});
addEventListener('popstate',route);
if(/^#\//.test(location.hash))history.replaceState(null,'',location.hash.slice(1)||'/'); // enlaces antiguos con #

/* ---------- iconos ---------- */
const ic=p=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={v1:ic('<path d="M4 20 18 6"/><circle cx="19" cy="5" r="1.6"/><path d="M5 12c2.5 0 2.5 4 5 4s2.5-4 5-4"/>'),v2:ic('<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>'),v3:ic('<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'),v4:ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
h1:ic('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>'),h2:ic('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),h3:ic('<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 11h18M7 16h4"/>'),h4:ic('<path d="M4 9h16v11H4zM2 9h20V6H2zM12 6v14"/><path d="M12 6c-1-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-4-2-5 1"/>')};
const IGI='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>';

const CARTI='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.2 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8l1.5-7.7H6.2"/></svg>';
/* ---------- piezas ---------- */
const card=p=>`<a class="card" href="/producto/${p.id}"><span class="ph" style="--u:url(${p.imgs[0]})"><img src="${p.imgs[0]}" alt="${esc(pn(p))}" loading="lazy"></span><div>${tag(p.cat)}<h3>${esc(pn(p))}</h3><p>${t('from')} ${E(p.price)}</p></div></a>`;
const slides=()=>P.flatMap(p=>(p.cat=='negocios'?p.imgs:[p.imgs[0]]).filter(i=>!/-[23]\.\w+$/.test(i)).map(i=>`<a class="sl" href="/producto/${p.id}"><span class="ph" style="--u:url(${i})"><img src="${i}" alt="${esc(pn(p))}" loading="lazy"></span><span>${esc(pn(p))}</span></a>`)).join('');
function sl(d,id='trk'){const k=document.getElementById(id);k.scrollBy({left:d*k.clientWidth*.8,behavior:'smooth'})}
/* título de sección: pregunta -> hilo y título centrado debajo; si no lo es -> título sobre el hilo, entre los clavos */
const QSVG='<svg viewBox="0 0 50 100" aria-hidden="true"><path d="M8 30C8 9 42 7 42 29 42 47 25 49 25 67"/></svg>';
const ttl=k=>{const s=t(k);if(!/\?\s*$/.test(s))return `<div class="hilo on"><i></i><h2>${s}</h2><i></i></div>`;
const op=/^¿/.test(s),body=s.replace(/^¿/,'').replace(/\?\s*$/,'');
return `<div class="qhead"><h2 aria-label="${esc(s)}"><span class="qs ${op?'qo':'qp'}" aria-hidden="true">${op?QSVG:''}<i></i></span>${body}<span class="qs qc" aria-hidden="true">${QSVG}<i></i></span></h2></div>`};
/* guirnalda de luces con los colores de la marca */
const luces=()=>guirnalda(5,'ld')+guirnalda(2,'lm');
const guirnalda=(n,cl)=>{const C=['#0AAA8B','#E39A25','#5835A5','#B41549'];let s='';for(let i=0;i<n*4;i++){const u=(i%4+.5)/4,x=Math.floor(i/4)*200+u*200,y=1+56*u*(1-u),k=C[i%4];s+=`<g transform="translate(${x} ${y})"><circle cy="17" r="13" fill="${k}" opacity=".18"/><rect x="-3.5" width="7" height="8" rx="1.5" fill="#3E3E3D"/><path d="M0 7C9 10 9 24 0 27C-9 24-9 10 0 7Z" fill="${k}"/></g>`}return `<svg class="luces ${cl}" viewBox="0 0 ${n*200} 47" aria-hidden="true"><path d="M0 1${Array.from({length:n},(_,j)=>`Q${j*200+100} 29 ${j*200+200} 1`).join('')}" fill="none" stroke="#3E3E3D" stroke-width="1.5"/>${s}</svg>`};
const hilo=()=>`<div class="hilo" aria-hidden="true"><i></i><i></i></div>`;
const ALLI=()=>{const s=new Set(),o=[];P.forEach(p=>p.imgs.forEach(i=>{if(!s.has(i)){s.add(i);o.push([i,p.id])}}));return o};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let HQ=[],HL=null;
function nextH(){if(!HQ.length){HQ=shuf(ALLI());if(HL&&HQ[0][0]==HL)HQ.push(HQ.shift())}const x=HQ.shift();HL=x[0];return x}
function startHero(){clearInterval(window.ht);const f=$('#hs');if(!f)return;const ph=f.querySelectorAll('.ph');let k=0;const put=(p,u)=>{p.style.setProperty('--u','url('+u+')');p.querySelector('img').src=u};const x0=nextH();put(ph[0],x0[0]);ph[0].classList.add('on');f.setAttribute('href','/producto/'+x0[1]);
window.ht=setInterval(()=>{if(document.hidden)return;const x=nextH(),n=ph[1-k],o=ph[k],im=n.querySelector('img');im.onload=()=>{n.classList.add('on');o.classList.remove('on');k=1-k;f.setAttribute('href','/producto/'+x[1])};put(n,x[0])},3800)}

/* ---------- inicio ---------- */
const home=()=>`<section class="hero"><div><p class="script">${t('tag')}</p><h1>${t('hero_t')}</h1><p>${t('hero_s')}</p><a class="btn" href="/colecciones">${t('hero_b')}</a></div><a id="hs" class="hslide" href="/colecciones"><span class="ph"><img alt=""></span><span class="ph"><img alt=""></span></a></section>
${ttl('hist')}
<section class="wrap about" id="historia"><img class="logo-big" src="/img/logo.png" alt="Fil i Clau"><div><p class="script sub">${t('histsub')}</p>${[1,2,3].map(n=>`<p>${t('s'+n)}</p>`).join('')}</div></section>
${ttl('what')}
<section class="wrap whatw"><div class="what"><p>${t('a0')}</p><p>${t('a0b')}</p></div><img class="octimg" src="/img/leon-3-centrado.webp" alt="Cuadro de hilorama de un león con melena de flecos de lana" loading="lazy"></section>
${ttl('ess')}
<section class="wrap esencia"><div class="grid4">${[1,2,3,4].map(n=>`<div class="tc"><span class="ico">${ICON['v'+n]}</span><h3>${t('v'+n)}</h3><p>${t('v'+n+'t')}</p></div>`).join('')}</div></section>
${ttl('how')}
<section class="wrap"><div class="flow">${[1,2,3,4].map(n=>`<div class="tc step"><span class="num">${n}</span><span class="ico">${ICON['h'+n]}</span><h3>${t('h'+n)}</h3><p>${t('h'+n+'t')}</p></div>`).join('')}</div></section>
${ttl('colsh')}
<section class="wrap"><div class="cbtns">${Object.keys(CATS).map(c=>`<div class="cw" style="--c:${CATS[c].c};--bg:${CATS[c].bg}"><a class="cbtn" href="/colecciones/${c}" style="--m:${CATS[c].m};--i:${CATS[c].i}"><span>${CATS[c][L]}</span><b>›</b></a><img class="cprev" src="${CAT.portadas[c]}" alt="" loading="lazy"><p class="cdesc">${cdesc(c)}</p></div>`).join('')}</div></section>
${ttl('feat')}
<section class="wrap"><div class="car"><button class="arr" onclick="sl(-1)" aria-label="Anterior">‹</button><div class="track" id="trk">${slides()}</div><button class="arr r" onclick="sl(1)" aria-label="Siguiente">›</button></div></section>`;

/* ---------- colecciones ---------- */
const hero=c=>{const p=byId(CAT.principal[c]);return `<a class="feat" href="/producto/${p.id}" style="--m:${CATS[c].m};--i:${CATS[c].i}"><img src="${CAT.portadas[c]}" alt="${esc(pn(p))}"><div>${tag(c)}<h2>${esc(pn(p))}</h2>${cdesc(c)?`<p class="cd">${cdesc(c)}</p>`:''}<p>${t('from')} ${E(p.price)}</p>${c=='negocios'?`<p class="small">${t('logon')}</p>`:''}<span class="btn">${t('see')}</span></div></a>`};
const NAVORD=['bolas-navidad-colores','estrella-navidad','bolas-navidad-pintadas','arbol-navidad-flecos','arbol-navidad-basico','arbol-navidad-degradado'],navPos=p=>(NAVORD.indexOf(p.id)+1)||99;
const rest=c=>{if(c=='negocios'){const p=byId(CAT.principal[c]);return `<div class="car"><button class="arr" onclick="sl(-1,'trk2')" aria-label="Anterior">‹</button><div class="track" id="trk2">${p.imgs.filter(i=>!/adriartico/.test(i)).map(i=>`<a class="sl logo" href="/producto/${p.id}"><img src="${i}" alt="${esc(pn(p))}" loading="lazy"></a>`).join('')}</div><button class="arr r" onclick="sl(1,'trk2')" aria-label="Siguiente">›</button></div>`}const rs=P.filter(p=>p.cat==c&&p.id!=CAT.principal[c]),nv=c=='hogar'?rs.filter(p=>p.nav).sort((x,y)=>navPos(x)-navPos(y)):[],nm=nv.length?rs.filter(p=>!p.nav):rs;return `<div class="grid3">${nm.map(card).join('')}</div>${nv.length?`<section class="navbox">${luces()}<div class="hilo on"><i></i><h2>${t('nav')}</h2><i></i></div><div class="grid3">${nv.map(card).join('')}</div></section>`:''}`};
const cols=c=>`<section class="wrap ch"><h1>${t('cols')}</h1></section><div class="tabs ct open" style="--am:${CATS[c]?CATS[c].m:'var(--ca)'}"><i class="nail l"></i><a href="/colecciones" class="all ${c?'':'on'}" style="--m:var(--ca);--i:#fff">${t('all')}</a>${Object.keys(CATS).map(k=>`<a href="/colecciones/${k}" class="${c==k?'on':''}" style="--m:${CATS[k].m};--i:${CATS[k].i}">${CATS[k][L]}</a>`).join('')}<i class="nail r"></i></div><section class="wrap cc">${CATS[c]?hero(c)+rest(c):`<div class="grid">${P.map(card).join('')}</div>`}</section>`;

/* ---------- ficha de producto ---------- */
const inp=(n,l,ty='text',req=1,extra='')=>`<label>${l}</label><input name="${n}" type="${ty}" ${req?'required':''} ${extra}>`;
const woodsOf=p=>CAT.maderas.filter(w=>!p.maderas||p.maderas.includes(w.id));
const woods=p=>`<div class="wd">${woodsOf(p).map((w,i)=>`<label class="w" style="--h:${w.h};--k:${w.k}"><input type="radio" name="madera" value="${w.id}" ${i?'':'checked'}><span>${w[L]}${w.add?' (+'+E(w.add)+')':''}</span></label>`).join('')}</div>`;
const designs=p=>`<div class="wd">${p.disenos.map((d,i)=>`<label class="w" style="--h:#fff;--k:#3E3E3D"><input type="radio" name="diseno" value="${d.id}" ${i?'':'checked'}><span>${d[L]}</span></label>`).join('')}</div>`;
const fcss=f=>f.css;
const fonts=()=>`<div class="fo-g">${CAT.fuentes.map((f,i)=>`<label class="fo" style="--f:${fcss(f)}"><input type="radio" name="fuente" value="${f.id}" ${i?'':'checked'}><span class="fp">Claudia</span><small>${f[L]}</small></label>`).join('')}</div>`;
const swatches=(g,list,hint,one)=>`<div class="sg" data-g="${g}" ${one?'data-one="1"':''}><div class="sw">${list.map(x=>`<button type="button" class="dot" style="--h:${x.h}" data-n="${x.es}" title="${x[L]}" aria-label="${x[L]}" aria-pressed="false" onclick="pick(this)"></button>`).join('')}</div><input type="hidden" name="${g}"><small class="cs" data-h="${hint}">${hint}</small></div>`;
function pick(b){const g=b.closest('.sg');if(g.dataset.one)g.querySelectorAll('.dot.on').forEach(x=>{if(x!==b){x.classList.remove('on');x.setAttribute('aria-pressed','false')}});b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));const s=[...g.querySelectorAll('.dot.on')];g.querySelector('input').value=s.map(x=>x.dataset.n).join('|');g.querySelector('.cs').textContent=s.length?s.map(x=>x.title).join(', '):g.querySelector('.cs').dataset.h}
const minDate=()=>{const d=new Date();d.setDate(d.getDate()+cfg().minDias+1);const m=d.toLocaleDateString('sv-SE'),b=cfg().bloqueoHasta;return b&&b>m?b:m};
const blkTxt=()=>{const b=cfg().bloqueoHasta;if(!b||b<=new Date().toLocaleDateString('sv-SE'))return '';return ' <b>'+t('blk')+' '+new Date(b+'T12:00:00').toLocaleDateString(L=='es'?'es-ES':'ca-ES',{day:'numeric',month:'long'})+'.</b>'};
const ELEM=[['perro','🐶','Perro','Gos'],['gato','🐱','Gato','Gat'],['hombre','👨','Hombre','Home'],['mujer','👩','Mujer','Dona'],['ninos','🧒','Niños','Xiquets']];
const elems=()=>`<label>${t('elq')}</label><div class="elems">${ELEM.map(([id,ic,es,v])=>`<label><span aria-hidden="true">${ic}</span>${L=='va'?v:es}<input type="number" name="el_${id}" min="0" max="20" inputmode="numeric" placeholder="0"></label>`).join('')}</div><small class="hint">${t('elh')}</small>`;
const elTxt=(o,lg)=>Object.entries(o||{}).map(([k,n])=>{const e=ELEM.find(x=>x[0]==k);return e?`${e[lg=='va'?3:2]} × ${n}`:''}).filter(Boolean).join(', ');
/* bloque opcional: casilla que muestra y activa sus campos */
const opt=(label,add,body)=>`<label class="chk"><input type="checkbox" class="opt" onchange="const b=this.parentNode.nextElementSibling;b.hidden=b.disabled=!this.checked;calc()"> ${label} (+${E(add)})</label><fieldset class="optbox" hidden disabled>${body}</fieldset>`;
const nameBox=p=>{const f=`${inp('nombre',t(p.nameAdd?'nmq':p.nl||'nm'),'text',1,'maxlength="40" id="nom" autocomplete="off"')}<label>${t('font')}</label>${fonts()}`;return p.nameAdd?opt(t(p.tabla?'addt':'addn'),p.nameAdd,f):f};
const product=id=>{const p=byId(id);if(!p)return `<section class="wrap"><h1>${t('nf')}</h1><a class="btn" href="/colecciones">${t('cols')}</a></section>`;cur={p};
const szs=sizesOf(p);
return `<section class="wrap prod"><div><div class="bigbox"><img id="big" src="${p.imgs[0]}" alt="${esc(pn(p))}"></div>${p.imgs.length>1?`<div class="thumbs">${p.imgs.map(i=>`<img src="${i}" alt="" onclick="document.getElementById('big').src='${i}'">`).join('')}</div>`:''}</div>
<form id="f">${tag(p.cat)}<h1>${esc(pn(p))}</h1><p><b id="pr"></b></p>${p.info?`<p class="note">${esc(p.info[L])}</p>`:''}
<label>${t('size')}</label>${szs.length>1?`<select name="tamano" id="sz">${szs.map((s,i)=>`<option value="${i}">${slabel(s)}${s.add?' (+'+E(s.add)+')':''}</option>`).join('')}</select>`:`<input type="hidden" name="tamano" id="sz" value="0"><p class="one">${slabel(szs[0])}</p>`}
<label>${t('wood')}</label>${woods(p)}
${p.disenos?`<label>${t('design')}</label>${designs(p)}`:''}
${p.led=='opt'?`<label class="chk"><input type="checkbox" name="led" id="led"> ${t('led')} (+${E(cfg().led)})</label>`:''}${p.led=='inc'?`<p>${t('ledi')}</p>`:''}
${p.flores?`<p class="one"><b>${t('euc')}</b></p><label>${t('flo')}</label>${swatches('flores',CAT.flores,t('cpick'))}`:''}
${p.name?nameBox(p):''}
${p.extraAdd?opt(t('exq'),p.extraAdd,inp('extra',t('exl'),'text',1,'maxlength="80"')):''}
${p.elementos?elems():''}
${p.detalle?`<label>${t('dt')}</label><input name="detalle" required maxlength="80"><small class="hint">${t('dtn')}</small>`:''}
<label>${t('colors')}</label>${swatches('colores',CAT.colores,t('cpick'))}
${p.fondo?`<label>${t('fondo')}</label>${swatches('fondo',CAT.colores,t('fondoh'),1)}`:''}
<label>${t('date')}</label><input name="fecha" type="date" min="${minDate()}"><small class="hint">${t('datemin')}${blkTxt()}</small>
${p.cat=='negocios'?`<p class="note">${t('logon')} <a href="/contacto?asunto=${encodeURIComponent('Logo personalizado')}">${t('logol')}</a></p>`:''}
<p><small>${t('ps')}</small></p><p><button class="btn" id="sb">${t('add')}</button></p></form></section>`};
function calc(){if(!$('#sz'))return;const p=cur.p,v=+$('#sz').value,wr=document.querySelector('input[name=madera]:checked');$('#pr').textContent=E(p.price+sizesOf(p)[v].add+wAdd(p,wr&&wr.value)+($('#led')&&$('#led').checked?cfg().led:0)+($('#nom')&&!$('#nom').matches(':disabled')?p.nameAdd||0:0)+($('[name=extra]')&&!$('[name=extra]').matches(':disabled')?p.extraAdd:0))}
function bindP(){const f=$('#f');if(!f)return;f.oninput=e=>{calc();if(e.target.id=='nom'){const v=e.target.value.trim()||'Claudia';f.querySelectorAll('.fp').forEach(x=>x.textContent=v)}};calc();
f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),split=s=>s?s.split('|'):[];
CART.push({id:cur.p.id,s:+d.tamano,led:!!d.led,wood:d.madera,diseno:d.diseno||'',nombre:d.nombre||'',detalle:d.detalle||'',font:d.fuente||'',euc:d.euc||'',flores:split(d.flores),colores:split(d.colores),fondo:d.fondo||'',extra:(d.extra||'').trim(),elem:Object.fromEntries(Object.entries(d).filter(([k,v])=>k.startsWith('el_')&&+v>0).map(([k,v])=>[k.slice(3),+v])),fecha:d.fecha||''});saveCart();go('/carrito')}}

/* ---------- carrito ---------- */
function det(it,lg=L){const p=byId(it.id),s=sizesOf(p)[it.s],w=CAT.maderas.find(x=>x.id==it.wood),f=CAT.fuentes.find(x=>x.id==it.font),o=[];
o.push([t('size',lg),slabel(s,lg)],[t('wood',lg),w?w[lg]+(wAdd(p,w.id)?' (+'+E(wAdd(p,w.id))+')':''):'—']);
if(p.disenos){const dd=p.disenos.find(x=>x.id==it.diseno);o.push([t('design',lg),dd?dd[lg]:'—'])}
if(p.led)o.push([t('ledl',lg),p.led=='inc'?t('inc',lg):it.led?t('yes',lg):t('no',lg)]);
if(p.name){const k=p.nameAdd?'nmq':p.nl||'nm',q=t(k,lg).replace(/[¿?]/g,'');if(p.nameAdd&&!it.nombre?.trim())o.push([t(p.tabla?'addt':'addn',lg),t('no',lg)]);else o.push([q,it.nombre+(p.nameAdd?' (+'+E(p.nameAdd)+')':'')],[t('font',lg),f?f[lg]:'—'])}
if(p.extraAdd)o.push([t('exq',lg).replace(/[¿?]/g,''),it.extra?it.extra+' (+'+E(p.extraAdd)+')':t('no',lg)]);
if(p.elementos)o.push([t('elq',lg).replace(/[¿?]/g,''),elTxt(it.elem,lg)||'—']);
if(p.detalle)o.push([t('dt',lg),it.detalle]);
if(p.flores)o.push([t('euc',lg),t('yes',lg)],[t('flo',lg).replace(/ \(.*\)/,''),it.flores.length?it.flores.map(x=>nameOf(CAT.flores,x,lg)).join(', '):'—']);
if(p.fondo)o.push([t('fondo',lg),it.fondo?nameOf(CAT.colores,it.fondo,lg):'—']);
o.push([t('colors',lg),it.colores.length?it.colores.map(x=>nameOf(CAT.colores,x,lg)).join(', '):'—'],[t('date',lg).replace(/ \(.*\)/,'').replace('¿','').replace('?',''),it.fecha||'—']);return o}
const cartItem=(it,i)=>{const p=byId(it.id);return `<div class="ci"><img src="${p.imgs[0]}" alt=""><div><h3>${esc(pn(p))}</h3><ul>${det(it).map(([k,v])=>`<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('')}</ul><button type="button" class="lnk" onclick="rmItem(${i})">${t('rm')}</button></div><b class="cp">${E(unit(it))}</b></div>`};
function rmItem(i){CART.splice(i,1);saveCart();route()}
const cart=()=>!CART.length?`<section class="wrap"><h1>${t('cart')}</h1><p>${t('cempty')}</p><a class="btn" href="/colecciones">${t('cols')}</a></section>`:
`<section class="wrap"><h1>${t('cart')}</h1><div class="cartgrid"><div class="items">${CART.map(cartItem).join('')}<p><a class="lnk" href="/colecciones">← ${t('keep')}</a></p></div>
<form id="f2" class="cform"><h3>${t('you')}</h3><div class="dm"><label class="chk"><input type="radio" name="entrega" value="envio" ${PICK?'':'checked'}> ${t('dl')}</label><label class="chk"><input type="radio" name="entrega" value="recogida" ${PICK?'checked':''}> ${t('pk')}</label></div>${inp('cliente',t('name'))}<div class="f2"><div>${inp('email',t('email'),'email')}</div><div>${inp('telefono',t('phone'),'tel')}</div></div><div id="ad" ${PICK?'hidden':''}>${inp('direccion',t('addr'))}<div class="f2"><div>${inp('cp',t('cp'),'text',1,'inputmode="numeric" maxlength="5" pattern="[0-9]{5}" id="cp"')}</div><div>${inp('ciudad',t('city'))}</div></div></div><p class="hint" id="pkn" ${PICK?'':'hidden'}>${t('pkn')}</p>
<label>${t('notes')}</label><textarea name="comentarios" rows="3"></textarea><input type="checkbox" name="botcheck" style="display:none">
<div class="tot" id="tot"></div>
<p class="err" id="ze" hidden>${t('zona')}</p><p><small>${t('ps')}</small></p>
<label class="chk"><input type="checkbox" required> ${t('acc')}</label><p><button class="btn" id="pb">${t('send')}</button></p></form></div></section>`;
const renderTot=()=>{$('#tot').innerHTML=`<div class="r"><span>${t('sub')}</span><span>${E(sumCart())}</span></div><div class="r"><span>${PICK?t('pk'):t('ship')}</span><span>${E(shipCart())}</span></div><div class="r big"><span>${t('total')}</span><b>${E(sumCart()+shipCart())}</b></div>`};
function bindK(){const f=$('#f2');if(!f)return;const cp=$('#cp'),ze=$('#ze');renderTot();const setP=()=>{$('#ad').hidden=PICK;$('#pkn').hidden=!PICK;$('#ad').querySelectorAll('input').forEach(i=>i.required=!PICK);ze.hidden=true;renderTot()};setP();f.querySelectorAll('[name=entrega]').forEach(r=>r.onchange=()=>{PICK=r.value=='recogida'&&r.checked;setP()});cp.oninput=()=>{ze.hidden=cp.value.length<5||zoneOk(cp.value)};
f.onsubmit=async e=>{e.preventDefault();if(!PICK&&!zoneOk(cp.value)){ze.hidden=false;cp.focus();return}
const d=Object.fromEntries(new FormData(f)),no='FC-'+Date.now().toString(36).toUpperCase().slice(-6),b=$('#pb'),tot=sumCart()+shipCart();b.disabled=true;
const lines=CART.map(it=>byId(it.id).es+' · '+det(it,'es').map(([k,v])=>k+': '+v).join(' · '));
let url=null,code=0;
try{const c=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:CART,envio:PICK?'recogida':'domicilio',cp:d.cp||'',email:d.email,pedido:no,detalles:lines,cli:{cliente:d.cliente,telefono:d.telefono,direccion:d.direccion,cp:d.cp,ciudad:d.ciudad,fecha:[...new Set(CART.map(i=>i.fecha).filter(Boolean))].join(' / '),comentarios:d.comentarios}})});code=c.status;if(c.ok)url=(await c.json()).url}catch(x){}
if(!url){alert(code==503?t('nopay'):code==400?t('zona'):t('err'));b.disabled=false;return}
location.href=url}}
const gracias=()=>{CART=[];saveCart();return `<section class="wrap"><div class="ok"><h1>${t('pokt')}</h1><p>${t('pokp')}</p></div></section>`};

/* ---------- FAQ ---------- */
let FAQ=null;
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const faqPage=()=>!FAQ?`<section class="wrap"><h1>${t('faqt')}</h1></section>`:`<section class="wrap faq"><h1>${t('faqt')}</h1>${FAQ.secciones.map(s=>`<div class="tc fs"><h2>${s[L]}</h2>${s.items.map(q=>`<details class="q"><summary>${esc(q.q[L])}</summary><div>${q.a[L].map(x=>`<p>${md(x)}</p>`).join('')}${q.tabla?`<details class="q sub"><summary>${t('tarifas')}</summary><table class="tbl">${FAQ.tarifas.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></details>`:''}</div></details>`).join('')}</div>`).join('')}</section>`;
function loadFaq(){if(FAQ||location.pathname.replace(/\/+$/,'')!='/faq')return;fetch('/faq.json').then(r=>r.json()).then(f=>{FAQ=f;if(location.pathname.replace(/\/+$/,'')=='/faq'){$('#app').innerHTML=faqPage()}})}

/* ---------- legal ---------- */
const LEG={aviso:['Aviso legal','Titular: PATRICIA FÁTIMA BAU DASÍ. NIF: 29221396B. Domicilio: CALLE DOÑA MARÍA DE MOLINA, 6A 41005. Correo: '+MAIL+'. Sitio web: filiclau.com. (Texto provisional: complétalo y revísalo.)'],priv:['Política de privacidad','Responsable: [TU NOMBRE]. Los datos del formulario se usan solo para gestionar tu pedido y contactar contigo. No se ceden a terceros salvo para el envío y los servicios que gestionan el pago y el formulario. Puedes ejercer tus derechos escribiendo a '+MAIL+'. (Texto provisional.)'],cond:['Condiciones de venta','Cada pieza se fabrica a mano y a medida. Plazo de elaboración: mínimo 15 días desde el encargo. El pago completo se hace online con tarjeta al hacer el pedido. Envío a la España peninsular (no a Canarias, Baleares, Ceuta ni Melilla). Por tratarse de productos personalizados no hay derecho de desistimiento. (Texto provisional: revísalo.)']};
const legal=k=>{const x=LEG[k]||LEG.aviso;return `<section class="wrap"><h1>${x[0]}</h1><p>${x[1]}</p></section>`};

/* ---------- contacto ---------- */
const contact=()=>`<section class="wrap contact"><h1>${t('cth')}</h1><p class="cint">${t('ci')}</p><a class="igbig" href="${IG}" target="_blank" rel="noopener"><span class="igi">${IGI}</span><span class="igt"><b>@fil_i_clau</b><small>${t('igt')}</small></span></a><form id="cf" class="cform"><label>${t('cn')}</label><input name="nombre" required><label>${t('ce')}</label><input name="email" type="email" required><label>${t('cs')}</label><input name="asunto" required value="${esc(new URLSearchParams(location.search).get('asunto')||'')}"><label>${t('cm')}</label><textarea name="mensaje" rows="5" required></textarea><label>${t('cfile')}</label><input name="adjunto" type="file" accept="image/*,.pdf,.svg,.ai,.eps"><small class="hint">${t('cfh')}</small><input type="checkbox" name="botcheck" style="display:none"><p><button class="btn" id="cb">${t('cgo')}</button></p></form></section>`;
function bindC(){const f=$('#cf');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),b=$('#cb'),file=f.adjunto.files[0];if(file&&file.size>5*1024*1024){alert(t('cbig'));return}b.disabled=true;try{const base={access_key:KEY,subject:'Contacto web: '+d.asunto,from_name:'Web Fil i Clau',name:d.nombre,email:d.email,asunto:d.asunto,mensaje:d.mensaje,botcheck:d.botcheck};let r;if(file){const fd=new FormData();Object.entries(base).forEach(([k,v])=>{if(v!=null)fd.append(k,v)});fd.append('attachment',file);r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:fd})}else r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(base)});if(!(await r.json()).success)throw 0;f.outerHTML=`<div class="ok"><p><b>${t('cok')}</b></p></div>`}catch(x){alert(t('cerr'));b.disabled=false}}}

/* ---------- router ---------- */
function route(){if(!CAT)return;const h=location.pathname.replace(/^\/+|\/+$/g,'').split('/'),a=h[0];
const page=a=='colecciones'?cols(h[1]):a=='producto'?product(h[1]):a=='contacto'?contact():a=='carrito'?cart():a=='gracias'?gracias():a=='faq'?faqPage():a=='legal'?legal(h[1]):a==''?home():`<section class="wrap"><h1>${t('nf')}</h1><a class="btn" href="/">${t('home')}</a></section>`;
$('#app').innerHTML=page;
const on=k=>a==k||(k=='home'&&a=='')?'on':'';
$('#top').innerHTML=`<a href="/"><img src="/img/logo-horizontal.png" alt="Fil i Clau"></a><nav><a class="${on('home')}" href="/">${t('home')}</a><a class="${on('colecciones')}" href="/colecciones">${t('cols')}</a><a class="${on('faq')}" href="/faq">${t('faq')}</a><a class="${on('contacto')}" href="/contacto">${t('contact')}</a><a class="cartl ${on('carrito')}" href="/carrito" aria-label="${t('cart')}">${CARTI}${CART.length?`<span class="cnt">${CART.length}</span>`:''}</a></nav><button class="lang" onclick="setLang()" aria-label="${L=='es'?'Cambiar el idioma a valenciano':'Canviar l\'idioma a castellà'}">${L=='es'?'VAL':'ES'}</button>`;
$('#foot').innerHTML=`<p class="hecho">${t('rights')}</p><p><a href="${IG}" target="_blank" rel="noopener">Instagram</a> · <a href="mailto:${MAIL}">${MAIL}</a></p><p><a href="/legal/aviso">${t('aviso')}</a><a href="/legal/priv">${t('priv')}</a><a href="/legal/cond">${t('cond')}</a></p><p>© Fil i Clau</p><img class="flogo" src="/img/logo-pie2.png" alt="Fil i Clau" width="130" height="130" loading="lazy">`;
const pr=a=='producto'?byId(h[1]):null;document.title=pr?pn(pr)+' · Fil i Clau':a=='colecciones'&&CATS[h[1]]?CATS[h[1]][L]+' · Fil i Clau':a=='faq'?t('faqt')+' · Fil i Clau':'Fil i Clau · Arte en hilo y madera';
document.documentElement.lang=L=='es'?'es':'ca-valencia';
if(!location.hash)scrollTo(0,0);bindP();bindK();bindC();startHero();loadFaq()}
function setLang(){L=L=='es'?'va':'es';try{localStorage.setItem('lang',L)}catch(e){}route()}

fetch('/catalogo.json').then(r=>r.json()).then(c=>{CAT=c;P=c.productos;CATS=c.colecciones;CAT.colores=c.colores.map(([es,va,h])=>({es,va,h}));CART=CART.filter(i=>byId(i.id)&&sizesOf(byId(i.id))[i.s]);route()}).catch(()=>{$('#app').innerHTML='<section class="wrap"><p>No se ha podido cargar la web. Recarga la página.</p></section>'});
