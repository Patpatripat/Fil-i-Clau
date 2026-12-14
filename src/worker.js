// Fil i Clau · pago con tarjeta (Stripe Checkout) en Cloudflare.
// Solo atiende /api/*; el resto de la web se sirve como archivos estáticos.
const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json'}});

export default{
  async fetch(req,env){
    const u=new URL(req.url);
    if(u.pathname==='/api/checkout'){
      if(req.method!=='POST')return json({error:'method'},405);
      if(!env.STRIPE_SECRET_KEY)return json({error:'not_configured'},503);
      let b;try{b=await req.json()}catch(e){return json({error:'bad_request'},400)}
      const cents=Math.round(Number(b.total)*100);
      if(!(cents>=1000&&cents<=150000))return json({error:'amount'},400);
      const name=String(b.name||'Pedido').slice(0,120),no=String(b.pedido||'').slice(0,20);
      const p=new URLSearchParams();
      p.set('mode','payment');
      p.set('locale','auto');
      p.set('success_url',u.origin+'/#/gracias');
      p.set('cancel_url',u.origin+'/#/producto/'+encodeURIComponent(String(b.id||'')));
      if(b.email)p.set('customer_email',String(b.email).slice(0,200));
      p.set('line_items[0][quantity]','1');
      p.set('line_items[0][price_data][currency]','eur');
      p.set('line_items[0][price_data][unit_amount]',String(cents));
      p.set('line_items[0][price_data][product_data][name]','Fil i Clau · '+name);
      p.set('line_items[0][price_data][product_data][description]','Pedido '+no+' (envío incluido)');
      p.set('metadata[pedido]',no);
      p.set('payment_intent_data[metadata][pedido]',no);
      p.set('payment_intent_data[description]','Pedido '+no+' · '+name);
      const r=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{Authorization:'Bearer '+env.STRIPE_SECRET_KEY,'Content-Type':'application/x-www-form-urlencoded'},body:p});
      const s=await r.json().catch(()=>({}));
      if(!r.ok||!s.url)return json({error:'stripe'},502);
      return json({url:s.url});
    }
    return env.ASSETS.fetch(req);
  }
};
