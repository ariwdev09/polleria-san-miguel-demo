// ===== Pollería San Miguel · demo =====
// Todos los datos (carta, promos, opiniones...) son de EJEMPLO y se editan aquí.
const IMG = (id, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const $ = (s) => document.querySelector(s);
const soles = (n) => `<small>S/</small>${n.toFixed(2)}`;

const F = {
  pollo: "1630564510761-a560db92a09b", pollo2: "1606728035253-49e8a23146de", pollo3: "1712579733874-c3a79f0f9d12",
  pollo4: "1598103442097-8b74394b95c6", pollo5: "1615557960916-5f4791effe9d", pollo6: "1501200291289-c5a76c232e5f",
  horno: "1772957041453-e0eb938535a8", hornoOsc: "1759568558640-3c9239a6153e",
  parrilla: "1555939594-58d7cb561ad1", brochetas: "1705359573325-f2006d5e459f", fuegoParrilla: "1588182657969-777d766e31ab",
  carneParrilla: "1621790404813-df280c2de418", parrilla2: "1632158929962-a929c9e87570",
  broaster: "1569058242253-92a9c755a0ec", broaster2: "1562967916-eb82221dfb92", broaster3: "1586793783658-261cddf883ef",
  alitas: "1600555379765-f82335a7b1b0", alitas2: "1567620832903-9fc6debc209f", alitas3: "1592011432621-f7f576f44484",
  chaufa: "1603133872878-684f208fb84b", chaufa2: "1512058564366-18510be2db19",
  salchi: "1666304752980-678d5c35c911", salchi2: "1639744091981-2f826321fae6",
  papas: "1630384060421-cb20d0e0649d", papas2: "1598679253544-2c97992403ea", papas3: "1518013431117-eb1465fa5752",
  ensalada: "1512621776951-a57141f2eefd", ensalada2: "1546069901-ba9599a7e63c", choclo: "1685798830572-f07ff7635774",
  limonada: "1513558003720-343f3a99d97b", gaseosa: "1544241907-f3f1f5ded15a", limon2: "1534596292079-6ab51b3b0507", jarra: "1622575464646-c3c26ee5a3db",
  te: "1610478506025-8110cc8f1986", te2: "1544787219-7f47ccb76574",
  postre: "1590055619273-44b5b6ce52e8", postre2: "1567691334394-c0d00a7716db", postre3: "1673551494277-92204546b504",
  mesa: "1600891964599-f61ba0e24092", mesa2: "1574966739987-65e38db0f7ce", mesa3: "1544148103-0773bf10d330", local: "1670819917685-f1040e76b9b7",
  fuego: "1597353811858-fbb7ce0a9ca6", cocinero: "1627947063935-55577ec3c2e1",
};

/* ------------------------------------------------------------------
   CARTA
------------------------------------------------------------------ */
const carta = [
  { id: "pollos", cat: "Pollos a la brasa", foto: F.horno, lema: "Dorados a la leña, todos los días", icon: "🍗", items: [
    { n: "1/8 de pollo", d: "Con papas fritas y ensalada.", p: 10, f: F.pollo2 },
    { n: "1/4 de pollo (pecho)", d: "Con papas fritas, ensalada y cremas.", p: 18, f: F.pollo4 },
    { n: "1/4 de pollo (pierna)", d: "Con papas fritas, ensalada y cremas.", p: 17, f: F.pollo6 },
    { n: "1/2 pollo", d: "Con papas fritas, ensalada y cremas.", p: 33, f: F.pollo3 },
    { n: "1 pollo entero", d: "Con papas familiares, ensalada familiar y cremas.", p: 60, f: F.pollo, t: "El favorito" },
    { n: "1 pollo + 1/2", d: "Para la familia grande. Papas y ensalada familiar.", p: 88, f: F.pollo5 },
    { n: "2 pollos", d: "Con papas y ensalada familiar doble.", p: 115, f: F.horno },
    { n: "Pollo entero solo", d: "Sin acompañamientos, para llevar a casa.", p: 48, f: F.pollo2 },
  ]},
  { id: "combos", cat: "Combos", foto: F.pollo5, lema: "Para compartir y ahorrar", icon: "🎉", items: [
    { n: "Combo Personal", d: "1/4 de pollo + papas + ensalada + gaseosa 500 ml.", p: 20, f: F.pollo4 },
    { n: "Combo Dúo", d: "1/2 pollo + papas + ensalada + 2 vasos de chicha morada.", p: 38, f: F.pollo3 },
    { n: "Combo Familiar", d: "1 pollo + papas familiares + ensalada + gaseosa 1.5 L.", p: 65, f: F.pollo5, t: "Promo", hot: true },
    { n: "Combo Brasa Parrillera", d: "1/2 pollo + 2 anticuchos + chorizo + papas + gaseosa 1 L.", p: 52, f: F.parrilla },
    { n: "Combo Broaster", d: "2 presas broaster + papas + ensalada + gaseosa 500 ml.", p: 24, f: F.broaster },
    { n: "Mega Combo Fiesta", d: "2 pollos + papas familiares + ensalada + gaseosa 3 L.", p: 125, f: F.horno },
  ]},
  { id: "parrillas", cat: "Parrillas", foto: F.fuegoParrilla, lema: "Al carbón, recién salidas", icon: "🔥", items: [
    { n: "Parrilla personal", d: "Pollo, chorizo, anticucho, papas doradas y ensalada.", p: 28, f: F.parrilla },
    { n: "Parrilla para dos", d: "Pollo, chuleta, 2 chorizos, 2 anticuchos, papas y choclo.", p: 55, f: F.parrilla2, t: "De la casa" },
    { n: "Parrilla familiar", d: "Para 4: pollo, chuleta, chorizos, anticuchos, mollejitas, papas y choclo.", p: 99, f: F.carneParrilla },
    { n: "Anticuchos de corazón", d: "3 palitos con papa dorada, choclo y ají.", p: 18, f: F.brochetas },
    { n: "Chuleta a la parrilla", d: "Con papas fritas y ensalada.", p: 22, f: F.carneParrilla },
    { n: "Mollejitas a la parrilla", d: "Con papas fritas y ensalada.", p: 16, f: F.brochetas },
    { n: "Chorizo parrillero", d: "2 chorizos con papas y ensalada.", p: 15, f: F.parrilla2 },
  ]},
  { id: "broaster", cat: "Broaster y alitas", foto: F.broaster, lema: "Crocante por fuera, jugoso por dentro", icon: "🍗", items: [
    { n: "Pollo broaster (pierna)", d: "Con papas fritas y ensalada.", p: 15, f: F.broaster2 },
    { n: "Pollo broaster (pecho)", d: "Con papas fritas y ensalada.", p: 16, f: F.broaster },
    { n: "Broaster familiar", d: "8 presas con papas familiares y ensalada.", p: 62, f: F.broaster3 },
    { n: "Alitas a la brasa", d: "8 alitas con papas fritas y cremas.", p: 22, f: F.alitas3 },
    { n: "Alitas BBQ", d: "8 alitas bañadas en salsa BBQ, con papas.", p: 24, f: F.alitas, t: "Nuevo" },
    { n: "Alitas picantes", d: "8 alitas al ají de la casa, con papas.", p: 24, f: F.alitas2 },
    { n: "Alitas acevichadas", d: "8 alitas con crema acevichada y papas.", p: 25, f: F.alitas2 },
  ]},
  { id: "platos", cat: "Platos y antojos", foto: F.chaufa, lema: "Para todos los gustos", icon: "🍛", items: [
    { n: "Mostrito", d: "1/4 de pollo a la brasa con arroz chaufa y papas.", p: 20, f: F.pollo4, t: "Clásico" },
    { n: "Arroz chaufa de pollo", d: "Al wok, con trozos de pollo a la brasa.", p: 18, f: F.chaufa },
    { n: "Chaufa especial", d: "Con pollo, chorizo, huevo y cebolla china.", p: 22, f: F.chaufa2 },
    { n: "Pollo saltado", d: "Con papas fritas y arroz.", p: 20, f: F.chaufa2 },
    { n: "Salchipapa clásica", d: "Hot dog y papas fritas con cremas.", p: 12, f: F.salchi },
    { n: "Salchipapa especial", d: "Con huevo frito, chorizo y queso.", p: 18, f: F.salchi2 },
    { n: "Salchipollo", d: "Trozos de pollo broaster, hot dog y papas.", p: 18, f: F.broaster3 },
  ]},
  { id: "ninos", cat: "Menú infantil", foto: F.papas2, lema: "Para los engreídos de la casa", icon: "🧒", items: [
    { n: "Pollito feliz", d: "1/8 de pollo + papas + jugo + gelatina.", p: 15, f: F.pollo2 },
    { n: "Nuggets", d: "6 nuggets de pollo + papas + jugo.", p: 14, f: F.broaster2 },
    { n: "Mini salchipapa", d: "Con jugo y gelatina.", p: 12, f: F.salchi },
  ]},
  { id: "guarniciones", cat: "Guarniciones", foto: F.papas, lema: "Para acompañar", icon: "🥔", items: [
    { n: "Papas fritas personales", d: "Recién fritas.", p: 8, f: F.papas },
    { n: "Papas fritas familiares", d: "Para compartir.", p: 16, f: F.papas3 },
    { n: "Ensalada personal", d: "Lechuga, tomate, pepino y zanahoria.", p: 6, f: F.ensalada },
    { n: "Ensalada familiar", d: "La de la casa, para 4.", p: 12, f: F.ensalada2 },
    { n: "Porción de chaufa", d: "Arroz chaufa al wok.", p: 8, f: F.chaufa },
    { n: "Choclo a la parrilla", d: "Con mantequilla.", p: 5, f: F.choclo },
    { n: "Papas doradas", d: "Papa nativa a la parrilla.", p: 7, f: F.papas2 },
  ]},
  { id: "bebidas", cat: "Bebidas", foto: F.limonada, lema: "Bien heladas", icon: "🥤", items: [
    { n: "Chicha morada (jarra 1 L)", d: "Hecha en casa. Vaso: S/ 4.", p: 10, f: F.jarra, t: "Casera" },
    { n: "Limonada (jarra 1 L)", d: "Recién exprimida. Vaso: S/ 4.", p: 10, f: F.limonada },
    { n: "Maracuyá (jarra 1 L)", d: "Refresco natural. Vaso: S/ 4.", p: 10, f: F.limon2 },
    { n: "Gaseosa 500 ml", d: "Inca Kola o Coca-Cola.", p: 4, f: F.gaseosa },
    { n: "Gaseosa 1.5 L", d: "Inca Kola o Coca-Cola.", p: 9, f: F.gaseosa },
    { n: "Gaseosa 3 L", d: "Inca Kola o Coca-Cola.", p: 15, f: F.gaseosa },
    { n: "Agua mineral", d: "625 ml, con o sin gas.", p: 3, f: F.limon2 },
    { n: "Cerveza 620 ml", d: "Pilsen o Cusqueña.", p: 10, f: F.gaseosa },
  ]},
  { id: "calientes", cat: "Bebidas calientes", foto: F.te, lema: "Para el frío de La Oroya", icon: "☕", items: [
    { n: "Infusiones", d: "Anís, manzanilla, muña o té.", p: 3, f: F.te },
    { n: "Café pasado", d: "Taza grande.", p: 4, f: F.te2 },
    { n: "Emoliente", d: "Calientito, con linaza y limón.", p: 3, f: F.te },
  ]},
  { id: "postres", cat: "Postres", foto: F.postre, lema: "El final dulce", icon: "🍮", items: [
    { n: "Combinado", d: "Arroz con leche y mazamorra morada.", p: 6, f: F.postre, t: "Tradicional" },
    { n: "Mazamorra morada", d: "Con canela.", p: 4, f: F.postre3 },
    { n: "Arroz con leche", d: "Cremoso, con canela.", p: 4, f: F.postre },
    { n: "Gelatina", d: "De fresa o piña.", p: 3, f: F.postre2 },
    { n: "Torta de chocolate", d: "Porción.", p: 7, f: F.postre3 },
    { n: "Helado", d: "Dos bolas, sabores del día.", p: 6, f: F.postre2 },
  ]},
];

$("#chips").innerHTML = carta.map((c) => `<button type="button" class="chip" data-target="cat-${c.id}">${c.cat}</button>`).join("");
$("#cartaBody").innerHTML = carta.map((c) => `
  <section class="cat" id="cat-${c.id}">
    <div class="cat__banner reveal" style="background-image:url('${IMG(c.foto, 1400)}')">
      <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="cat__title"><span class="cat__icon">${c.icon}</span><div><h3>${c.cat}</h3><p>${c.lema}</p></div></div>
      <span class="cat__count">${c.items.length} opciones</span>
    </div>
    <ul class="cat__items">
      ${c.items.map((it) => `
        <li class="item reveal">
          <img class="item__img" src="${IMG(it.f, 200)}" alt="" />
          <div class="item__info">
            <p class="item__name">${it.n}${it.t ? ` <span class="item__tag${it.hot ? " item__tag--hot" : ""}">${it.t}</span>` : ""}</p>
            <p class="item__desc">${it.d}</p>
          </div>
          <span class="item__price">${soles(it.p)}</span>
        </li>`).join("")}
    </ul>
  </section>`).join("");

const chips = [...document.querySelectorAll(".chip")];
chips.forEach((ch) => ch.addEventListener("click", () => {
  const el = document.getElementById(ch.dataset.target);
  const off = $(".topbar").offsetHeight + $("#catbar").offsetHeight + 12;
  scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: "smooth" });
}));
// Resalta la categoría que se está viendo
const catSpy = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) {
    chips.forEach((c) => c.classList.toggle("is-on", c.dataset.target === en.target.id));
    const on = chips.find((c) => c.dataset.target === en.target.id);
    on && on.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll(".cat").forEach((s) => catSpy.observe(s));

/* ------------------------------------------------------------------
   INICIO
------------------------------------------------------------------ */
const palabras = ["Pollo a la brasa", "Parrillas", "Broaster", "Chicha morada", "Anticuchos", "Papas recién fritas", "Cremas de la casa", "Alitas", "Mostrito"];
$("#ticker").innerHTML = [...palabras, ...palabras].map((p) => `<span>${p}</span><b>🔥</b>`).join("");

const top4 = [
  { n: "1 pollo entero", p: 60, f: F.pollo, r: "#1" },
  { n: "Mostrito", p: 20, f: F.pollo4, r: "#2" },
  { n: "Parrilla para dos", p: 55, f: F.parrilla2, r: "#3" },
  { n: "Alitas BBQ", p: 24, f: F.alitas, r: "#4" },
];
$("#topGrid").innerHTML = top4.map((t) => `
  <article class="top reveal">
    <div class="top__img"><img src="${IMG(t.f, 700)}" alt="${t.n}" loading="lazy" /><span class="top__rank">${t.r}</span></div>
    <div class="top__body"><p class="top__name">${t.n}</p><p class="top__price">${soles(t.p)}</p></div>
  </article>`).join("");

const semana = [
  { d: "Lunes", t: "Lunes de chicha", x: "Jarra de chicha morada a S/ 6 con cualquier 1/2 pollo." },
  { d: "Martes", t: "Martes de alitas", x: "Alitas BBQ o picantes 2×1 de 6 a 8 p. m." },
  { d: "Miércoles", t: "Miércoles parrillero", x: "Parrilla para dos a S/ 45." },
  { d: "Jueves", t: "Jueves de mostrito", x: "Mostrito + gaseosa 500 ml a S/ 20." },
  { d: "Viernes", t: "Viernes familiar", x: "Combo Familiar con papas extra gratis." },
  { d: "Sábado", t: "Sábado broaster", x: "Broaster familiar a S/ 55." },
  { d: "Domingo", t: "Domingo en familia", x: "1 pollo + 1/2 con jarra de chicha a S/ 89." },
];
const hoy = (new Date().getDay() + 6) % 7; // 0 = lunes
$("#week").innerHTML = semana.map((s, i) => `
  <article class="day reveal${i === hoy ? " is-today" : ""}">
    <p class="day__name">${s.d}${i === hoy ? ' <span>HOY</span>' : ""}</p>
    <p class="day__title">${s.t}</p>
    <p class="day__text">${s.x}</p>
  </article>`).join("");

$("#igGrid").innerHTML = [F.pollo, F.parrilla, F.papas, F.alitas, F.jarra, F.pollo5, F.brochetas, F.postre, F.horno]
  .map((id) => `<a href="https://www.instagram.com/polleriasanmiguel3/" target="_blank" rel="noopener" tabindex="-1"><img src="${IMG(id, 300)}" alt="" loading="lazy" /></a>`).join("");

/* ------------------------------------------------------------------
   NOSOTROS
------------------------------------------------------------------ */
const pasos = [
  { i: "🧂", t: "Macerado de 12 horas", x: "Cada pollo descansa toda la noche en nuestra mezcla de especias, cerveza negra y ají panca." },
  { i: "🪵", t: "Leña seleccionada", x: "Encendemos el horno con leña seca para lograr ese aroma ahumado que nos distingue." },
  { i: "🔥", t: "Dorado lento", x: "El pollo gira en la brasa cerca de 90 minutos hasta quedar crocante y jugoso." },
  { i: "🍽️", t: "Directo a tu mesa", x: "Lo servimos al momento con papas recién fritas, ensalada y cremas de la casa." },
];
$("#pasos").innerHTML = pasos.map((p, i) => `
  <li class="paso reveal"><span class="paso__n">${i + 1}</span><span class="paso__i">${p.i}</span><div><strong>${p.t}</strong><p>${p.x}</p></div></li>`).join("");

const linea = [
  { a: "Los inicios", t: "Un horno y una receta", x: "Abrimos en Marcavalle con un solo horno a leña y unas pocas mesas." },
  { a: "Crecimos", t: "Más mesas, más familias", x: "Ampliamos el salón y sumamos parrillas y broaster a la carta." },
  { a: "Curipata", t: "Nuestro segundo local", x: "Llegamos a la Carretera Central para estar más cerca de más vecinos." },
  { a: "Hoy", t: "+15 años de sabor", x: "Seguimos con la misma receta y ahora también estamos en internet." },
];
$("#timeline").innerHTML = linea.map((l) => `
  <li class="tl reveal"><span class="tl__dot"></span><p class="tl__year">${l.a}</p><p class="tl__title">${l.t}</p><p class="tl__text">${l.x}</p></li>`).join("");

$("#gallery").innerHTML = [F.pollo3, F.mesa, F.pollo, F.cocinero, F.local, F.parrilla, F.mesa3, F.pollo5]
  .map((id, i) => `<figure class="g reveal g--${i}"><img src="${IMG(id, 800)}" alt="" loading="lazy" /></figure>`).join("");

/* ------------------------------------------------------------------
   OPINIONES (de ejemplo)
------------------------------------------------------------------ */
const opiniones = [
  { n: "Rosa Q.", f: "hace 1 semana", s: 5, src: "Google", c: "#c8102e", t: "El mejor pollo a la brasa de La Oroya. Las papas bien crocantes y el ají de la casa es otra cosa. Siempre venimos en familia los domingos." },
  { n: "Jhon M.", f: "hace 2 semanas", s: 5, src: "Facebook", c: "#2b1d18", t: "Pedí el combo familiar y alcanzó para todos. Pollo jugoso y bien dorado, se nota que es a la leña." },
  { n: "Milagros C.", f: "hace 3 semanas", s: 4, src: "Google", c: "#e2861f", t: "Muy rico y la atención rápida. A la hora punta se llena, mejor llegar temprano." },
  { n: "Carlos R.", f: "hace 1 mes", s: 5, src: "Google", c: "#5b7d3a", t: "La parrilla para dos está muy bien servida. Los anticuchos, buenazos. Recomendado." },
  { n: "Lucía P.", f: "hace 1 mes", s: 5, src: "Facebook", c: "#7a3b8f", t: "Más de 10 años viniendo y el sabor sigue igual. La chicha morada es casera de verdad." },
  { n: "Edwin T.", f: "hace 2 meses", s: 4, src: "Google", c: "#1f6f8b", t: "Buen precio por la cantidad. El mostrito es mi favorito para el almuerzo." },
  { n: "Karina V.", f: "hace 2 meses", s: 5, src: "Google", c: "#b5651d", t: "Celebramos el cumpleaños de mi papá aquí, nos atendieron súper bien y el pollo llegó calientito." },
  { n: "Luis A.", f: "hace 3 meses", s: 5, src: "Facebook", c: "#3d5a80", t: "Las alitas BBQ son adictivas. Y el emoliente caliente cae perfecto con el frío." },
  { n: "Sofía H.", f: "hace 3 meses", s: 4, src: "Google", c: "#9c2c4f", t: "Ambiente familiar y limpio. A mis hijos les encanta el pollito feliz." },
];
const dist = [[5, 72], [4, 19], [3, 6], [2, 2], [1, 1]];
$("#ratingBars").innerHTML = dist.map(([s, p]) =>
  `<li><span>${s} ★</span><span class="bar"><i data-w="${p}%"></i></span><span>${p}%</span></li>`).join("");
const destacan = [["😋", "Sabor", 96], ["🍽️", "Porciones", 92], ["🤝", "Atención", 89], ["💰", "Precio", 88]];
$("#highlights").innerHTML = destacan.map(([i, t, p]) => `
  <div class="hl reveal"><span class="hl__i">${i}</span><strong>${p}%</strong><span>destacan el ${t.toLowerCase()}</span></div>`).join("");
$("#reviews").innerHTML = opiniones.map((o) => `
  <article class="review reveal">
    <div class="review__head">
      <span class="avatar" style="background:${o.c}">${o.n[0]}</span>
      <div><p class="review__name">${o.n}</p><p class="review__meta">${o.f}</p></div>
      <span class="review__src">${o.src}</span>
    </div>
    <span class="stars">${"★".repeat(o.s)}${"☆".repeat(5 - o.s)}</span>
    <p>“${o.t}”</p>
  </article>`).join("");

/* ------------------------------------------------------------------
   LOCALES
------------------------------------------------------------------ */
const horario = [["Lunes a jueves", "12:00 m. – 10:00 p. m."], ["Viernes y sábado", "12:00 m. – 11:00 p. m."], ["Domingos y feriados", "12:00 m. – 10:00 p. m."]];
document.querySelectorAll("[data-horario]").forEach((ul) => {
  ul.innerHTML = horario.map(([d, h]) => `<li><span>${d}</span><b>${h}</b></li>`).join("");
});
const servicios = [
  ["🪑", "Salón familiar", "Mesas amplias para venir con toda la familia."],
  ["🛍️", "Para llevar", "Pide en caja y llévalo calientito a casa."],
  ["🎂", "Eventos", "Pedidos grandes para cumpleaños y polladas."],
  ["💳", "Pagos", "Efectivo, Yape, Plin y tarjetas."],
];
$("#servicios").innerHTML = servicios.map(([i, t, x]) => `
  <div class="serv reveal"><span class="serv__i">${i}</span><strong>${t}</strong><p>${x}</p></div>`).join("");
const faq = [
  ["¿Tienen delivery?", "Por ahora atendemos solo en nuestros locales y para llevar."],
  ["¿Puedo pagar con Yape o Plin?", "Sí, aceptamos efectivo, Yape, Plin y tarjetas de débito y crédito."],
  ["¿Hacen reservas?", "Sí, para grupos de 8 personas o más. Escríbenos por WhatsApp con un día de anticipación."],
  ["¿Tienen menú para niños?", "Sí, tenemos el Pollito feliz, nuggets y mini salchipapa, con jugo y gelatina."],
  ["¿Atienden en feriados?", "Sí, abrimos todos los días del año, incluidos los feriados."],
];
$("#faq").innerHTML = faq.map(([q, a]) => `<details class="qa reveal"><summary>${q}</summary><p>${a}</p></details>`).join("");

/* ------------------------------------------------------------------
   VISTAS: una sección a la vez, cambiada con el menú
------------------------------------------------------------------ */
const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll(".nav a")];
const nav = $("#nav"), burger = $("#burger");

const revealer = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("is-in"); revealer.unobserve(en.target); }
}), { threshold: 0.12 });

function mostrar() {
  const id = (location.hash || "#inicio").slice(1);
  const vista = views.find((v) => v.id === id) || views[0];
  views.forEach((v) => v.classList.toggle("is-active", v === vista));
  navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.view === vista.id));
  document.body.classList.toggle("is-dark", vista.hasAttribute("data-dark"));
  nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false);
  scrollTo(0, 0);
  vista.querySelectorAll(".reveal:not(.is-in)").forEach((el) => revealer.observe(el));
  if (vista.id === "opiniones") document.querySelectorAll(".rating__bars i").forEach((b) => (b.style.width = b.dataset.w));
}
addEventListener("hashchange", mostrar);
mostrar();
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("is-open")));

// Contadores
const counter = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  const el = en.target, fin = +el.dataset.count, pre = el.dataset.prefix || "";
  let t0; const step = (t) => { t0 ??= t; const k = Math.min((t - t0) / 1200, 1); el.textContent = pre + Math.round(fin * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); counter.unobserve(el);
}), { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

/* ------------------------------------------------------------------
   CARTA QR
------------------------------------------------------------------ */
const qrModal = $("#qrModal");
$("#qrBtn").addEventListener("click", () => {
  const url = location.origin + location.pathname + "#carta";
  if (window.qrcode) {
    const qr = qrcode(0, "H"); qr.addData(url); qr.make();
    $("#qrCode").innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true }) + '<img class="qr-code__logo" src="img/logo.png" alt="" />';
  } else $("#qrCode").textContent = "No se pudo generar el QR (sin conexión).";
  $("#qrUrl").textContent = url;
  qrModal.showModal();
});
$("#qrClose").addEventListener("click", () => qrModal.close());
qrModal.addEventListener("click", (e) => { if (e.target === qrModal) qrModal.close(); });
$("#qrPrint").addEventListener("click", () => print());

/* ------------------------------------------------------------------
   Detalles
------------------------------------------------------------------ */
const ABRE = 12, CIERRA = 22;
function estado() {
  const h = new Date().getHours(), abierto = h >= ABRE && h < CIERRA;
  $("#status").classList.toggle("is-closed", !abierto);
  $("#statusText").textContent = abierto ? `Abierto ahora · hasta las ${CIERRA - 12}:00 p. m.` : `Cerrado · abrimos a las ${ABRE}:00 m.`;
}
estado(); setInterval(estado, 60000);

// Chispas y llamas
const embers = $(".hero__embers");
for (let i = 0; i < 34; i++) {
  const e = document.createElement("i");
  e.style.left = Math.random() * 100 + "%";
  e.style.animationDuration = 4 + Math.random() * 6 + "s";
  e.style.animationDelay = Math.random() * 8 + "s";
  e.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
  embers.appendChild(e);
}
const fila = $(".flames--row");
for (let i = 0; i < 34; i++) {
  const s = document.createElement("span");
  const w = 30 + Math.random() * 50;
  s.style.left = (i / 34) * 100 + Math.random() * 3 + "%";
  s.style.width = w + "px"; s.style.marginLeft = -w / 2 + "px";
  s.style.height = 25 + Math.random() * 75 + "px";
  s.style.animationDuration = 0.6 + Math.random() * 0.8 + "s";
  s.style.animationDelay = -Math.random() + "s";
  fila.appendChild(s);
}
const horno = $(".flames--oven");
for (let i = 0; i < 14; i++) {
  const s = document.createElement("span");
  s.style.left = (i / 14) * 100 + "%";
  s.style.height = 30 + Math.random() * 40 + "px";
  s.style.animationDuration = 0.5 + Math.random() * 0.7 + "s";
  s.style.animationDelay = -Math.random() + "s";
  horno.appendChild(s);
}

// Pantalla de carga
addEventListener("load", () => setTimeout(() => $("#loader").classList.add("is-done"), 700));
setTimeout(() => $("#loader").classList.add("is-done"), 3500);

$("#year").textContent = new Date().getFullYear();
$(".libro").addEventListener("click", (e) => { e.preventDefault(); alert("Libro de Reclamaciones virtual: disponible en la versión final."); });
