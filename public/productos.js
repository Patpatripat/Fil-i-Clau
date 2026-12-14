// AÑADIR UN PRODUCTO: copia una línea de P y cambia los datos. Las fotos van en la carpeta img.
const CATS={infantil:{c:'#087F68',bg:'#DDF3EE',m:'#0AAA8B',i:'#fff',es:'Infantil',va:'Infantil'},hogar:{c:'#8A5A10',bg:'#FBEFD9',m:'#E39A25',i:'#3E3E3D',es:'Hogar',va:'Llar'},tradicion:{c:'#5835A5',bg:'#EFE9F8',m:'#5835A5',i:'#fff',es:'Tradición',va:'Tradició'},negocios:{c:'#B41549',bg:'#F9E3EA',m:'#B41549',i:'#fff',es:'Empresas',va:'Empreses'}};
const SIZES=[['20x30',0],['30x40',10],['40x50',20]]; // tamaño y suplemento en €
const COVER={infantil:'img/portada-infantil.jpg',hogar:'img/corona-home-1.jpg',tradicion:'img/portada-tradicion.jpg',negocios:'img/portada-negocios.jpg'};
// Pieza principal de cada colección (la foto grande de arriba usa COVER)
const FEATP={infantil:'leon-flecos',hogar:'corona-home',tradicion:'virgen-rocio',negocios:'logo-personalizado'};
// Colores de hilo para elegir en el pedido: [español, valenciano, color]
const COLORS=[['Blanco','Blanc','#FFFFFF'],['Crema','Crema','#F1E6CF'],['Beige','Beix','#D9C3A0'],['Amarillo','Groc','#F2C94C'],['Mostaza','Mostassa','#E39A25'],['Naranja','Taronja','#E8742A'],['Terracota','Terracota','#C4623F'],['Rojo','Roig','#C8283B'],['Rojo frambuesa','Roig gerd','#B41549'],['Granate','Granat','#7A1F2E'],['Rosa','Rosa','#F0A3B8'],['Fucsia','Fúcsia','#C2227A'],['Lila','Lila','#C9A8E8'],['Lila oscuro','Lila fosc','#8E6BBF'],['Morado','Morat','#5835A5'],['Azul','Blau','#2F6FD1'],['Azul marino','Blau marí','#1D2F5A'],['Turquesa','Turquesa','#0AAA8B'],['Verde','Verd','#4E9A4B'],['Verde oscuro','Verd fosc','#1F5A4A'],['Marrón claro','Marró clar','#B08560'],['Marrón','Marró','#7B4A26'],['Gris','Gris','#9A9A98'],['Negro','Negre','#222222'],['Dorado','Daurat','#C9A227']];
const FEAT=['leon-flecos','globo-aerostatico','corona-home','virgen-rocio','logo-personalizado','elefante-globos'];
const r=(p,n)=>Array.from({length:n},(_,i)=>`img/${p}-${i+1}.jpg`);
// id, categoría, nombre ES, nombre VA, precio base, opciones (led:1 opcional +9€, ledInc:1 incluida, name:1 lleva nombre, sizes: tamaños propios), fotos
const P=[
['nombre-detalle','infantil','Nombre + detalle','Nom + detall',40,{name:1},r('nombre-detalle',1)],
['elefante-globos','infantil','Elefante con globos','Elefant amb globus',45,{name:1},r('elefante-globos',5)],
['globo-cordon','infantil','Globo con cordón','Globus amb corda',45,{name:1,led:1},r('globo-cordon',1)],
['cometa','infantil','Cometa','Catxirulo',45,{name:1,led:1},r('cometa',4)],
['pluma-degradada','infantil','Pluma degradada','Ploma degradada',45,{name:1},r('pluma-degradada',3)],
['estrella-led','infantil','Estrella con luz LED','Estrella amb llum LED',45,{name:1,ledInc:1},r('estrella-led',2)],
['tipi','infantil','Tipi','Tipi',50,{name:1,led:1},r('tipi',3)],
['globo-aerostatico','infantil','Globo aerostático','Globus aerostàtic',55,{name:1,led:1},r('globo-aerostatico',1)],
['dino-nil','infantil','Dinosaurio + nombre','Dinosaure + nom',52,{name:1},r('dino-nil',4)],
['leon-flecos','infantil','León de flecos','Lleó de serrells',72,{name:1},r('leon-flecos',3)],
['corona-home','hogar','Corona Home','Corona Home',46,{},r('corona-home',5)],
['friends','hogar','Friends cuelgafotos','Friends penjafotos',40,{},r('friends',5)],
['tejado-cuelgallaves','hogar','Tejado cuelgallaves pareja','Teulada penjaclaus parella',40,{name:1},r('tejado-cuelgallaves',1)],
['iniciales-pareja','hogar','Iniciales pareja','Inicials parella',42,{name:1},r('iniciales-pareja',1)],
['arbol-negativo','hogar','Árbol en negativo','Arbre en negatiu',44,{},r('arbol-negativo',1)],
['home-cuelgafotos','hogar','HOME cuelgafotos','HOME penjafotos',45,{},r('home-cuelgafotos',2)],
['mapamundi','hogar','Mapamundi','Mapamundi',55,{sizes:[['P',0],['M',15],['G',35]]},r('mapamundi',5)],
['arbol-navidad-flecos','hogar','Árbol de Navidad de flecos','Arbre de Nadal de serrells',33,{},r('arbol-navidad-flecos',3)],
['corona-iniciales','hogar','Corona de flores con iniciales','Corona de flors amb inicials',43,{name:1},r('corona-iniciales',2)],
['geometrico','hogar','Geométrico de colores','Geomètric de colors',43,{},r('geometrico',1)],
['virgen-rocio','tradicion','Virgen del Rocío','Mare de Déu del Rocío',45,{},['img/virgen-rocio-1.jpg']],
['icono-rocio','tradicion','Icono Virgen del Rocío','Icona Mare de Déu del Rocío',45,{},['img/virgen-rocio-2.jpg']],
['esperanza-triana','tradicion','Esperanza de Triana','Esperança de Triana',45,{},r('esperanza-triana',1)],
['macarena','tradicion','Macarena','Macarena',45,{},r('macarena',1)],
['logo-personalizado','negocios','Logo personalizado','Logo personalitzat',60,{sizes:[['P',0],['M',30],['G',60]]},['img/logo-adriartico-1.jpg','img/logo-neurofeedback-1.jpg','img/logo-noavision-1.jpg','img/logo-badminton-1.jpg','img/logo-comiberica-1.jpg','img/logo-dentista-1.jpg','img/logo-fisioterapia-1.jpg','img/logo-marieta-1.jpg']]
].map(([id,cat,es,va,price,o,imgs])=>({id,cat,es,va,price,...o,imgs}));

// Tipos de madera: [español, valenciano, color de fondo, color del texto]
const WOODS=[['Pino natural','Pi natural','#E6C58F','#3E3E3D'],['Roble claro','Roure clar','#C99A5B','#3E3E3D'],['Cerezo','Cirerer','#A4542F','#FFFFFF']];
