#!/usr/bin/env bash
# Ejecutar desde la raíz del proyecto (la carpeta que contiene public/ y src/)
set -e
[ -f public/app.js ] || { echo 'Ejecuta esto en la raíz del proyecto (donde está la carpeta public)'; exit 1; }
python3 - <<'PYEOF'
import re,sys,os
def edit(path, pairs, allrep=()):
    s=open(path,encoding='utf-8').read()
    for old,new in pairs:
        assert s.count(old)==1, (path, 'no único/ausente', old[:60], s.count(old))
        s=s.replace(old,new)
    for old,new in allrep:
        assert old in s, (path,'ausente',old)
        s=s.replace(old,new)
    open(path,'w',encoding='utf-8').write(s)

# ---------- style.css ----------
edit('public/style.css',[
 ('--tq:#0AAA8B;--tqd:#087F68;','--tq:#52AB93;--tqd:#52AB93;'),
 ('border:5px solid var(--m);border-radius:22px','border-radius:22px'),
],allrep=[('#50A990','#52AB93'),('#DDF3EE','#E3F1EC')])
open('public/style.css','a',encoding='utf-8').write('''
/* v8: un solo turquesa (el del logo); colecciones sin negrita al elegirlas; títulos-pregunta con hilo a distinto nivel */
.tabs a.on,.tabs.ct.open a.on{font-weight:400}
.qhead{display:flex;align-items:center;font-size:clamp(1.7rem,4.2vw,2.5rem);width:min(1120px,calc(100% - 40px));margin:62px auto 18px}
.qhead h2{margin:0;padding:0 clamp(12px,2vw,24px);color:var(--tq);font-size:1em;text-align:center;line-height:1.1}
.qhead .ql,.qhead .qr{flex:1;min-width:14px;height:var(--hilo);background:var(--tq);border-radius:2px;position:relative}
.qhead .ql{transform:translateY(-.62em)}.qhead .qr{transform:translateY(.3em)}
.qhead .ql::after,.qhead .qr::before{content:"";position:absolute;top:50%;width:var(--clavo);height:var(--clavo);margin-top:calc(var(--clavo)/-2);border-radius:50%;background:var(--ca)}
.qhead .ql::after{right:calc(var(--clavo)/-2)}.qhead .qr::before{left:calc(var(--clavo)/-2)}
.qm{display:inline-block;font-size:1.3em;line-height:.8}.qm.o{transform:translateY(.22em)}.qm.c{transform:translateY(-.32em)}
''')

# ---------- app.js ----------
edit('public/app.js',[
 ("wood:'Tipo de madera',","wood:'Tipo de madera',design:'Diseño',"),
 ("wood:'Tipus de fusta',","wood:'Tipus de fusta',design:'Disseny',"),
 ('const ttl=k=>{const s=t(k);return /\\?\\s*$/.test(s)?`${hilo()}<h2 class="ctr qt">${s}</h2>`:',
  'const qs=s=>s.replace(/^¿/,\'<span class="qm o">¿</span>\').replace(/\\?\\s*$/,\'<span class="qm c">?</span>\');\nconst ttl=k=>{const s=t(k);return /\\?\\s*$/.test(s)?`<div class="qhead"><i class="ql"></i><h2>${qs(s)}</h2><i class="qr"></i></div>`:'),
 ("const SWF=","const designs=p=>`<div class=\"wd\">${p.disenos.map((d,i)=>`<label class=\"w\" style=\"--h:#fff;--k:#3E3E3D\"><input type=\"radio\" name=\"diseno\" value=\"${d.id}\" ${i?'':'checked'}><span>${d[L]}</span></label>`).join('')}</div>`;\nconst SWF="),
 ("<label>${t('wood')}</label>${woods(p)}\n","<label>${t('wood')}</label>${woods(p)}\n${p.disenos?`<label>${t('design')}</label>${designs(p)}`:''}\n"),
 ("wood:d.madera,","wood:d.madera,diseno:d.diseno||'',"),
 ("if(p.led)o.push([t('ledl',lg),","if(p.disenos){const dd=p.disenos.find(x=>x.id==it.diseno);o.push([t('design',lg),dd?dd[lg]:'—'])}\nif(p.led)o.push([t('ledl',lg),"),
])

# ---------- catalogo.json ----------
edit('public/catalogo.json',[
 ('   "c": "#087F68",\n   "bg": "#DDF3EE",\n   "m": "#0AAA8B",','   "c": "#52AB93",\n   "bg": "#E3F1EC",\n   "m": "#52AB93",'),
 ('   "sizes": "bola"\n  },\n  {\n   "id": "bolas-navidad-pintadas"',
  '   "sizes": "bola",\n   "disenos": [\n    {"id": "cuadrados", "es": "Cuadrados", "va": "Quadrats"},\n    {"id": "ondas", "es": "Ondas", "va": "Ones"}\n   ]\n  },\n  {\n   "id": "bolas-navidad-pintadas"'),
])
print('OK: cambios aplicados')
PYEOF
