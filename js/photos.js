/* ============================================================
   DATOS DEL PORTAFOLIO — único archivo a editar para fotos.
   Para cambiar una foto: reemplaza solo el nombre en  src:"fotos/NOMBRE.png"
   orientation: "horizontal" (6000×4000, 3:2) | "vertical" (4000×6000, 2:3)
   Campos opcionales (species, place, subject, note): si se dejan "" no se muestran.
   Los valores entre [corchetes] y las fechas 2026-01-01 son MARCADORES a reemplazar.
   ============================================================ */
window.SITE = {
  photographer: "Juan Domingo Vilá Cortés",
  categories: [

  // ───────── AVES · 33 fotos · 2 verticales ─────────
  { id:"aves", name:"Aves", tagline:"Plumas, vuelo y silencio.", theme:"dark",
    cover:"fotos/colibri.png",   // portada de la categoría (cámbiala aquí)
    intro:"[Texto breve de introducción a este portafolio.]",
    rhythm:[2,3,2,1,3,2],            // fotos por fila en escritorio (ritmo editorial)
    photos:[
      { title:"Pelícano Pardo", src:"fotos/pelicano1.png", orientation:"horizontal", date:"2025-06-02", species:"Pelecanus occidentalis", place:"Playa de Bello Horizonte, Santa Marta." },
      { title:"Águila Mora", src:"fotos/halcon.png", orientation:"horizontal", date:"2026-06-13", species:"Geranoaetus melanoleucus", place:"Tibasosa, Boyacá." },
      { title:"Tucán de Pico Acanalado", src:"fotos/tucan.png", orientation:"horizontal", date:"2026-06-08", species:"Ramphastos vitelinus", place:"Tocancipá, Cundinamarca." },
      { title:"Guacamaya", src:"fotos/guacamaya.png", orientation:"horizontal", date:"2026-06-08", species:"Ara sp.", place:"Tocancipá, Cundinamarca." },
      { title:"Avestruz", src:"fotos/avestruz.png", orientation:"horizontal", date:"2026-06-13", species:"Struthio camelus", place:"Tibasosa, Boyacá." },
      { title:"Garza", src:"fotos/garza1.png", orientation:"horizontal", date:"2025-11-24", species:"Ardeidae sp.", place:"Playa de Bello Horizonte, Santa Marta." },
      { title:"Búho Cornudo", src:"fotos/buho.png", orientation:"vertical", date:"2026-06-08", species:"Bubo virginianus", place:"Tocancipá, Cundinamarca." },
      { title:"Colibrí Esmeralda", src:"fotos/colibri.png", orientation:"horizontal", date:"2026-06-09", species:"Chlorostilbon sp.", place:"Villa de Leyva, Boyacá." },
      { title:"Flamenco", src:"fotos/flamenco.png", orientation:"horizontal", date:"2026-06-08", species:"Phoenicopterus ruber", place:"Tocancipá, Cundinamarca." },
      { title:"Gavilán Sabanero", src:"fotos/halcon1.png", orientation:"horizontal", date:"2026-06-08", species:"Buteogallus meridionalis", place:"Tocancipá, Cundinamarca." },
      { title:"Pavo Real", src:"fotos/pavo.png", orientation:"horizontal", date:"2026-06-08", species:"Pavo cristatus", place:"Tocancipá, Cundinamarca." },
      { title:"Charrán", src:"fotos/alcatraz.png", orientation:"horizontal", date:"2024-10-13", species:"Sternidae sp.", place:"Santa Marta." },
      { title:"Pelícano Pardo", src:"fotos/pelicano2.png", orientation:"horizontal", date:"2023-02-03", species:"Pelecanus occidentalis", place:"Santa Marta." },
      { title:"Avefría Tero", src:"fotos/avefria.png", orientation:"horizontal", date:"2025-08-08", species:"Vanellus chilensis", place:"Santa Marta." },
      { title:"Buitre", src:"fotos/buitre.png", orientation:"horizontal", date:"2025-03-14", species:"Coragyps atratus", place:"Santa Marta." },
      { title:"Cóndor de los Andes", src:"fotos/condor.png", orientation:"vertical", date:"2026-06-08", species:"Vultur gryphus", place:"Tocancipá, Cundinamarca." },
      { title:"Caracara y Pigua", src:"fotos/caracara1.png", orientation:"horizontal", date:"2025-11-03", species:"Caracara cheriway · Milvago chimachima", place:"Santa Marta." },
      { title:"Garza", src:"fotos/garza2.png", orientation:"horizontal", date:"2026-10-06", species:"Ardeidae sp.", place:"Santa Marta." },
      { title:"Hormiguero Cuerniblanco", src:"fotos/pajaro.png", orientation:"horizontal", date:"2026-06-08", species:"Pithys albifrons", place:"Tocancipá, Cundinamarca." },
      { title:"Pelícano Pardo", src:"fotos/pelicano3.png", orientation:"horizontal", date:"2025-07-25", species:"Pelecanus occidentalis", place:"Santa Marta." },
      { title:"Pelícano Pardo", src:"fotos/xwing.png", orientation:"horizontal", date:"2025-07-25", species:"Pelecanus occidentalis", place:"Santa Marta." },
      { title:"Tucancillo Collarejo", src:"fotos/tucan2.png", orientation:"horizontal", date:"2026-06-08", species:"Pteroglossus torquatus", place:"Tocancipá, Cundinamarca." },
      { title:"Caracara", src:"fotos/caracara2.png", orientation:"horizontal", date:"2024-08-04", species:"Caracara cheriway", place:"Santa Marta." },
      { title:"Pelícano Pardo", src:"fotos/pelicano4.png", orientation:"horizontal", date:"2025-07-25", species:"Pelecanus occidentalis", place:"Santa Marta." },
      { title:"Piguas", src:"fotos/piguas.png", orientation:"horizontal", date:"2026-01-04", species:"Milvago chimachima", place:"Santa Marta." },
      { title:"Jacamar Colirrufo", src:"fotos/colibri2.png", orientation:"horizontal", date:"2024-05-05", species:"Galbula ruficauda", place:"Parque Nacional Natural Tayrona, Santa Marta." },
      { title:"Pigua", src:"fotos/caracara3.png", orientation:"horizontal", date:"2022-12-04", species:"Milvago chimachima", place:"Santa Marta." },
      { title:"Pigua", src:"fotos/pigua2.png", orientation:"horizontal", date:"2023-03-23", species:"Milvago chimachima", place:"Santa Marta." },
      { title:"Garrapatero Aní", src:"fotos/garrapatero.png", orientation:"horizontal", date:"2025-05-25", species:"Crotophaga ani", place:"Santa Marta." },
      { title:"Gallo Común", src:"fotos/gallo.png", orientation:"horizontal", date:"2026-01-02", species:"Gallus gallus domesticus", place:"Minca, Santa Marta." },
      { title:"Tortolita Escamada", src:"fotos/tortolita.png", orientation:"horizontal", date:"2026-07-25", species:"Columbina squammata", place:"Bogotá." },
      { title:"Gallareta Ligas Rojas", src:"fotos/gallareta.png", orientation:"horizontal", date:"2026-06-08", species:"Fulica armillata", place:"Tocancipá, Cundinamarca." },
      { title:"Pato Criollo", src:"fotos/pato.png", orientation:"horizontal", date:"2026-06-08", species:"Cairina moschata", place:"Tocancipá, Cundinamarca." },
    ]},

  // ───────── VIDA SILVESTRE · 22 fotos · 0 verticales ─────────
  { id:"vida-silvestre", name:"Vida Silvestre", tagline:"Territorios donde la especie manda.", theme:"navy",
    cover:"fotos/jaguar.png",   // portada de la categoría (cámbiala aquí)
    intro:"[Texto breve de introducción a este portafolio.]",
    rhythm:[2,1,3,2,1,2],            // fotos por fila en escritorio (ritmo editorial)
    photos:[
      { title:"Jaguar", src:"fotos/jaguar.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Oso", src:"fotos/oso.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Venado", src:"fotos/venado.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Mono", src:"fotos/mono.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Perezoso", src:"fotos/perezoso.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Nutria", src:"fotos/nutria.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Caimán", src:"fotos/caiman.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Tapir", src:"fotos/tapir.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Delfín", src:"fotos/delfin.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Ballena", src:"fotos/ballena.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Tortuga", src:"fotos/tortuga.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Iguana", src:"fotos/iguana.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Zorro", src:"fotos/zorro.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Capibara", src:"fotos/capibara.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Puma", src:"fotos/puma.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Ocelote", src:"fotos/ocelote.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Armadillo", src:"fotos/armadillo.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Serpiente", src:"fotos/serpiente.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Rana", src:"fotos/rana.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Manatí", src:"fotos/manati.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Ardilla", src:"fotos/ardilla.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Lobo", src:"fotos/lobo.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
    ]},

  // ───────── PAISAJES · 16 fotos · 3 verticales ─────────
  { id:"paisajes", name:"Paisajes", tagline:"La escala del mundo, a la luz justa.", theme:"mist",
    cover:"fotos/pelicano1.png",   // portada de la categoría (cámbiala aquí)
    intro:"[Texto breve de introducción a este portafolio.]",
    rhythm:[1,3,2,2,1],            // fotos por fila en escritorio (ritmo editorial)
    photos:[
      { title:"Atardecer", src:"fotos/atardecer.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Montaña", src:"fotos/montana.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Nevado", src:"fotos/nevado.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Selva", src:"fotos/selva.png", orientation:"vertical", date:"2026-01-01", place:"[Lugar]" },
      { title:"Cascada", src:"fotos/cascada.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Laguna", src:"fotos/laguna.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Desierto", src:"fotos/desierto.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Playa", src:"fotos/playa.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Amanecer", src:"fotos/amanecer.png", orientation:"vertical", date:"2026-01-01", place:"[Lugar]" },
      { title:"Niebla", src:"fotos/niebla.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Páramo", src:"fotos/paramo.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Rio", src:"fotos/rio.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Cafetal", src:"fotos/cafetal.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Costa", src:"fotos/costa.png", orientation:"vertical", date:"2026-01-01", place:"[Lugar]" },
      { title:"Valle", src:"fotos/valle.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
      { title:"Bosque", src:"fotos/bosque.png", orientation:"horizontal", date:"2026-01-01", place:"[Lugar]" },
    ]},

  // ───────── RETRATOS · 14 fotos · 5 verticales ─────────
  { id:"retratos", name:"Retratos", tagline:"Miradas y presencia.", theme:"dark",
    cover:"fotos/campesino.png",   // portada de la categoría (cámbiala aquí)
    intro:"[Texto breve de introducción a este portafolio.]",
    rhythm:[2,3,2,3],            // fotos por fila en escritorio (ritmo editorial)
    photos:[
      { title:"Campesino", src:"fotos/campesino.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Abuela", src:"fotos/abuela.png", orientation:"vertical", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Niño", src:"fotos/nino.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Pescador", src:"fotos/pescador.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Artesana", src:"fotos/artesana.png", orientation:"vertical", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Jinete", src:"fotos/jinete.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Musico", src:"fotos/musico.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Cafetero", src:"fotos/cafetero.png", orientation:"vertical", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Niña", src:"fotos/nina.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Anciano", src:"fotos/anciano.png", orientation:"vertical", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Pareja", src:"fotos/pareja.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Danzante", src:"fotos/danzante.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Vendedora", src:"fotos/vendedora.png", orientation:"vertical", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
      { title:"Mirada", src:"fotos/mirada.png", orientation:"horizontal", date:"2026-01-01", subject:"[Sujeto]", place:"[Lugar]" },
    ]},

  // ───────── MACRO · 15 fotos · 2 verticales ─────────
  { id:"macro", name:"Macro", tagline:"El universo a escala de milímetro.", theme:"light",
    cover:"fotos/mariposa.png",   // portada de la categoría (cámbiala aquí)
    intro:"[Texto breve de introducción a este portafolio.]",
    rhythm:[3,2,1,2,3],            // fotos por fila en escritorio (ritmo editorial)
    photos:[
      { title:"Mariposa", src:"fotos/mariposa.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Abeja", src:"fotos/abeja.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Libélula", src:"fotos/libelula.png", orientation:"vertical", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Escarabajo", src:"fotos/escarabajo.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Mantis", src:"fotos/mantis.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Hormiga", src:"fotos/hormiga.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Oruga", src:"fotos/oruga.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Araña", src:"fotos/arana.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Saltamontes", src:"fotos/saltamontes.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Gota", src:"fotos/gota.png", orientation:"vertical", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Pétalo", src:"fotos/petalo.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Rocío", src:"fotos/rocio.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Orquídea", src:"fotos/orquidea.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Mariquita", src:"fotos/mariquita.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
      { title:"Helecho", src:"fotos/helecho.png", orientation:"horizontal", date:"2026-01-01", species:"[Especie]", place:"[Lugar]" },
    ]},

  ]
};

// Validación de estructura (consola del navegador).
(function(){
  const EXP={"aves":[33,2],"vida-silvestre":[22,0],"paisajes":[16,3],"retratos":[14,5],"macro":[15,2]};
  let total=0;
  SITE.categories.forEach(c=>{
    const v=c.photos.filter(p=>p.orientation==="vertical").length, h=c.photos.length-v, [n,ev]=EXP[c.id];
    total+=c.photos.length;
    if(c.photos.length!==n||v!==ev) console.error("[portafolio] "+c.id+": esperado "+n+" ("+ev+" V), hay "+c.photos.length+" ("+v+" V / "+h+" H)");
    c.photos.forEach((p,i)=>{ if(!/^fotos\/[a-z0-9]+\.png$/.test(p.src)||!p.date) console.error("[portafolio] entrada inválida",c.id,i+1,p); });
  });
  if(total!==100) console.error("[portafolio] total esperado 100, hay "+total);
})();