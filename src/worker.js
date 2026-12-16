// Fil i Clau · Cloudflare Worker
//  - /api/checkout  → crea el pago con tarjeta en Stripe Checkout (el servidor recalcula los precios desde catalogo.json)
//  - /sitemap.xml   → mapa del sitio generado desde el catálogo
//  - páginas (/producto/..., /colecciones/...) → sirve index.html con título, descripción y datos estructurados para Google
// El resto de archivos (fotos, css, js) los sirve Cloudflare como estáticos.
import CAT from '../public/catalogo.json';
import FAQ from '../public/faq.json';

const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json'}});
const X=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skey=s=>(s.d?'Ø':'')+(s.n||s.k);
const SLAB={sP:'Pequeño',sM:'Mediano',sG:'Grande',sXG:'Muy grande'};
const slabel=s=>s.n?(s.k?SLAB[s.k]+' · ':'')+(s.d?'Ø':'')+s.n+' cm':SLAB[s.k];
const zoneOk=cp=>/^\d{5}$/.test(cp)&&!CAT.config.cpExcluidos.includes(cp.slice(0,2));

// Precio de un artículo del carrito calculado en el servidor (nunca se fía del navegador)
function priceItem(it){
  const p=CAT.productos.find(x=>x.id===it?.id);if(!p)return null;
  const s=CAT.tamanos[p.sizes][Number(it.s)];if(!s)return null;
  const w=CAT.maderas.find(x=>x.id===it.wood),wadd=w&&(!p.maderas||p.maderas.includes(w.id))?(w.add||0):0;
  const eur=p.price+s.add+wadd+(it.led&&p.led==='opt'?CAT.config.led:0)
    +(p.nameAdd&&String(it.nombre||'').trim()?p.nameAdd:0)+(p.extraAdd&&String(it.extra||'').trim()?p.extraAdd:0);
  const sh=CAT.envio.por_tamano[skey(s)];
  return{p,s,cents:Math.round(eur*100),ship:typeof sh==='number'?sh:CAT.config.envioBase};
}

async function checkout(req,env,u){
  if(req.method!=='POST')return json({error:'method'},405);
  if(!env.STRIPE_SECRET_KEY)return json({error:'not_configured'},503);
  let b;try{b=await req.json()}catch(e){return json({error:'bad_request'},400)}
  const items=Array.isArray(b.items)?b.items.slice(0,10):[];
  if(!items.length)return json({error:'empty'},400);
  const pick=b.envio==='recogida';
  if(!pick&&!zoneOk(String(b.cp||'')))return json({error:'zona'},400);
  const priced=items.map(priceItem);
  if(priced.some(x=>!x))return json({error:'item'},400);
  const ship=pick?0:Math.max(...priced.map(x=>x.ship))+(priced.length>1?(CAT.config.envioExtra||0):0),no=String(b.pedido||'').slice(0,20);
  const total=priced.reduce((a,x)=>a+x.cents,0)+Math.round(ship*100);
  if(total<CAT.config.minPedido*100)return json({error:'amount'},400);
  const det=Array.isArray(b.detalles)?b.detalles:[];
  const p=new URLSearchParams();
  p.set('mode','payment');p.set('locale','auto');
  p.set('success_url',u.origin+'/gracias');p.set('cancel_url',u.origin+'/carrito');
  if(b.email)p.set('customer_email',String(b.email).slice(0,200));
  const line=(i,name,desc,cents)=>{
    p.set(`line_items[${i}][quantity]`,'1');
    p.set(`line_items[${i}][price_data][currency]`,'eur');
    p.set(`line_items[${i}][price_data][unit_amount]`,String(cents));
    p.set(`line_items[${i}][price_data][product_data][name]`,name.slice(0,200));
    if(desc)p.set(`line_items[${i}][price_data][product_data][description]`,desc.slice(0,450));
  };
  priced.forEach((x,i)=>line(i,`Fil i Clau · ${x.p.es} · ${slabel(x.s)}`,String(det[i]||'').replace(/^[^·]*· /,''),x.cents));
  if(!pick)line(priced.length,'Envío (España peninsular)','',Math.round(ship*100));
  const cli=b.cli||{},m=(k,v)=>p.set('metadata['+k+']',String(v||'—').slice(0,500));
  m('pedido',no);m('entrega',pick?'Recogida gratuita en Sevilla':'Envío a domicilio');m('cliente',cli.cliente);m('telefono',cli.telefono);m('direccion',pick?'':`${cli.direccion||''}, ${cli.cp||''} ${cli.ciudad||''}`);m('fecha',cli.fecha);m('comentarios',cli.comentarios);m('envio_eur',ship);
  priced.forEach((x,i)=>m('cuadro_'+(i+1),det[i]||x.p.es));
  p.set('payment_intent_data[metadata][pedido]',no);
  p.set('payment_intent_data[description]',`Pedido ${no} · ${priced.length} cuadro(s)`);
  const r=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{Authorization:'Bearer '+env.STRIPE_SECRET_KEY,'Content-Type':'application/x-www-form-urlencoded'},body:p});
  const s=await r.json().catch(()=>({}));
  if(!r.ok||!s.url)return json({error:'stripe'},502);
  return json({url:s.url});
}

// ---------- SEO ----------
const COLDESC={infantil:'Cuadros de hilorama infantiles con nombre: animales, globos, cometas y más, hechos a mano y personalizados.',hogar:'Cuadros de hilorama para el hogar: coronas, mapamundi, cuelgallaves y cuelgafotos hechos a mano.',tradicion:'Cuadros de hilorama de tradición andaluza: Virgen del Rocío, Esperanza de Triana y Macarena.',negocios:'Logos de empresa en hilorama (string art): un cuadro único y artesanal con el logo de tu marca.'};
function meta(path,origin){
  const seg=path.replace(/^\/+|\/+$/g,'').split('/');let title='Fil i Clau · Arte en hilo y madera',desc='Cuadros de hilorama (string art) hechos a mano y personalizados: infantil, hogar, tradición y logos para empresas.',ld=null,status=200,img=origin+'/img/og-logo.png';
  if(seg[0]==='producto'){
    const p=CAT.productos.find(x=>x.id===seg[1]);
    if(!p)status=404;else{
      title=`${p.es} · cuadro de hilorama personalizado | Fil i Clau`;
      desc=`${p.es}: cuadro de hilorama (string art) hecho a mano y personalizado. Desde ${p.price} €. Elige tamaño, madera y colores.`;
      img=origin+p.imgs[0];
      ld={'@context':'https://schema.org','@type':'Product',name:p.es,image:p.imgs.map(i=>origin+i),description:desc,brand:{'@type':'Brand',name:'Fil i Clau'},category:CAT.colecciones[p.cat].es,offers:{'@type':'Offer',priceCurrency:'EUR',price:String(p.price),availability:'https://schema.org/InStock',url:origin+'/producto/'+p.id}};
    }
  }else if(seg[0]==='colecciones'&&CAT.colecciones[seg[1]]){
    title=`${CAT.colecciones[seg[1]].es} · cuadros de hilorama | Fil i Clau`;desc=COLDESC[seg[1]];img=origin+CAT.portadas[seg[1]];
  }else if(seg[0]==='colecciones')title='Colecciones · cuadros de hilorama | Fil i Clau';
  else if(seg[0]==='contacto')title='Contacto | Fil i Clau';
  else if(seg[0]==='faq'){title='Preguntas frecuentes sobre cuadros de hilorama | Fil i Clau';desc='Personalización, pedidos, pagos, envíos y cuidados de tus cuadros de hilorama (string art) de Fil i Clau.';ld={'@context':'https://schema.org','@type':'FAQPage',mainEntity:FAQ.secciones.flatMap(s=>s.items).map(q=>({'@type':'Question',name:q.q.es,acceptedAnswer:{'@type':'Answer',text:q.a.es.join(' ').replace(/\*\*/g,'')}}))};}
  const url=origin+path.replace(/\/+$/,'');
  const tags=`<link rel="canonical" href="${X(url||origin+'/')}"><meta property="og:type" content="${seg[0]==='producto'?'product':'website'}"><meta property="og:site_name" content="Fil i Clau"><meta property="og:title" content="${X(title)}"><meta property="og:description" content="${X(desc)}"><meta property="og:url" content="${X(url||origin+'/')}"><meta property="og:image" content="${X(img)}">${img.endsWith('/img/og-logo.png')?'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">':''}<meta name="twitter:card" content="summary_large_image">${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`:''}${status===404||seg[0]==='carrito'||seg[0]==='gracias'?'<meta name="robots" content="noindex">':''}`;
  return{title,desc,tags,status};
}
function render(html,path,origin){
  const m=meta(path,origin);
  html=html.replace(/<title>[^<]*<\/title>/,`<title>${X(m.title)}</title>`).replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${X(m.desc)}">`).replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/,()=>m.tags);
  return{html,status:m.status};
}
function sitemap(origin){
  const urls=['/','/colecciones',...Object.keys(CAT.colecciones).map(c=>'/colecciones/'+c),...CAT.productos.map(p=>'/producto/'+p.id),'/faq','/contacto'];
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(x=>`<url><loc>${origin}${x==='/'?'':x}${x==='/'?'/':''}</loc></url>`).join('')}</urlset>`;
}

// ---------- Webhook de Stripe: confirma el pago y envía el correo del pedido ----------
async function verify(raw,header,secret){
  let t;const v1=[];
  for(const kv of String(header||'').split(',')){const[k,v]=kv.split('=');if(k==='t')t=v;if(k==='v1')v1.push(v)}
  if(!t||!v1.length||Math.abs(Date.now()/1000-Number(t))>300)return false;
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const sig=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(t+'.'+raw));
  const hex=[...new Uint8Array(sig)].map(b=>b.toString(16).padStart(2,'0')).join('');
  return v1.some(v=>{if(v.length!==hex.length)return false;let d=0;for(let i=0;i<hex.length;i++)d|=hex.charCodeAt(i)^v.charCodeAt(i);return d===0});
}
const mail=(env,to,subject,html,reply)=>fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM||'Fil i Clau <onboarding@resend.dev>',to:[to],subject,html,...(reply?{reply_to:reply}:{})})});
async function paid(env,s){
  const m=s.metadata||{},cd=s.customer_details||{},client=cd.email||s.customer_email,eur=((s.amount_total||0)/100).toFixed(2).replace('.',',')+' €';
  const rows=[['Pedido',m.pedido],['Estado','PAGADO ('+eur+')'],['Entrega',m.entrega],['Dirección',m.direccion],['Cliente',m.cliente||cd.name],['Correo',client],['Teléfono',m.telefono||cd.phone],['Fecha deseada',m.fecha],['Comentarios',m.comentarios],['Gastos de envío',m.envio_eur?m.envio_eur+' €':'—']];
  Object.keys(m).filter(k=>k.startsWith('cuadro_')).sort((a,b)=>a.slice(7)-b.slice(7)).forEach(k=>rows.push(['Cuadro '+k.slice(7),m[k]]));
  const html='<table cellpadding="6">'+rows.map(([a,b])=>`<tr><td><b>${X(a)}</b></td><td>${X(b||'—')}</td></tr>`).join('')+'</table>';
  const r=await mail(env,env.MAIL_TO||'contact@filiclau.com','Pedido PAGADO '+(m.pedido||'')+' · '+eur,html,client);
  if(!r.ok)return false;
  if(env.MAIL_FROM&&client)await mail(env,client,'Hemos recibido tu pedido · Fil i Clau',`<p>¡Gracias! Hemos recibido tu pago de ${X(eur)}. Te escribiremos para confirmar los detalles.</p>`+html);
  return true;
}
async function webhook(req,env){
  if(req.method!=='POST')return json({error:'method'},405);
  if(!env.STRIPE_WEBHOOK_SECRET||!env.RESEND_API_KEY)return json({error:'not_configured'},503); // Stripe reintentará
  const raw=await req.text();
  if(!await verify(raw,req.headers.get('stripe-signature'),env.STRIPE_WEBHOOK_SECRET))return json({error:'firma'},400);
  let ev;try{ev=JSON.parse(raw)}catch(e){return json({error:'bad_request'},400)}
  const s=ev.data&&ev.data.object;
  if((ev.type==='checkout.session.completed'||ev.type==='checkout.session.async_payment_succeeded')&&s&&s.payment_status==='paid'){
    if(!await paid(env,s))return json({error:'mail'},500);
  }
  return json({received:true});
}

export default{
  async fetch(req,env){
    const u=new URL(req.url);
    if(u.pathname==='/api/checkout')return checkout(req,env,u);
    if(u.pathname==='/api/webhook')return webhook(req,env);
    if(u.pathname==='/sitemap.xml')return new Response(sitemap(u.origin),{headers:{'content-type':'application/xml;charset=utf-8'}});
    if(req.method==='GET'&&!/\.[a-z0-9]+$/i.test(u.pathname)){
      const res=await env.ASSETS.fetch(new Request(new URL('/',req.url)));
      const {html,status}=render(await res.text(),u.pathname,u.origin);
      return new Response(html,{status,headers:{'content-type':'text/html;charset=utf-8','cache-control':'public, max-age=300'}});
    }
    return env.ASSETS.fetch(req);
  }
};
