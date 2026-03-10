const data = JSON.parse(localStorage.getItem("catalogo_web")) || {productos:[]};

const productos = data.productos || [];
const negocio = data.negocio || {};

const contenedor = document.getElementById("catalogo");

const categorias = [...new Set(productos.map(p=>p.categoria || "Otros"))];

const logo = document.getElementById("logoNegocio");
const nombre = document.getElementById("nombreNegocio");
const links = document.getElementById("linksNegocio");

/* =============================
   DATOS DEL NEGOCIO
============================= */

if(negocio.logo){
  logo.src = negocio.logo;
}

if(negocio.nombre){
  nombre.textContent = negocio.nombre;
}

if(negocio.whatsapp){

  const wa = document.createElement("a");

  wa.href = "https://wa.me/"+negocio.whatsapp;
  wa.textContent = "WhatsApp";
  wa.style.margin="10px";
  wa.style.color="white";

  links.appendChild(wa);
}

if(negocio.instagram){

  const ig = document.createElement("a");

  ig.href = "https://instagram.com/"+negocio.instagram;
  ig.textContent = "Instagram";
  ig.style.margin="10px";
  ig.style.color="white";

  links.appendChild(ig);
}

/* =============================
   GENERAR CATALOGO
============================= */

categorias.forEach(cat=>{

  const titulo = document.createElement("div");
  titulo.className="categoria";
  titulo.textContent = cat;

  contenedor.appendChild(titulo);

  const grid = document.createElement("div");
  grid.className="grid";

  productos
  .filter(p=> (p.categoria || "Otros") === cat)
  .forEach(p=>{

    const card = document.createElement("div");
    card.className="producto";

    let badge = "";

    if(p.destacado){
      badge += `<div class="badge destacado">⭐ Destacado</div>`;
    }

    if(p.oferta){
      badge += `<div class="badge oferta">🔥 Oferta</div>`;
    }

    /* =============================
       MENSAJE WHATSAPP
    ============================= */

    let mensaje = `Hola! quiero este producto:%0A%0A${p.nombre}%0A$${p.precio}`;

    let whatsapp = negocio.whatsapp
      ? `https://wa.me/${negocio.whatsapp}?text=${mensaje}`
      : `https://wa.me/?text=${mensaje}`;

    card.innerHTML = `
${badge}

<img src="${p.imagen}" alt="${p.nombre}">

<div class="producto-contenido">

<h3>${p.nombre}</h3>

<div class="precio">$${p.precio}</div>

<a class="btn" href="${whatsapp}" target="_blank">
Comprar por WhatsApp
</a>

</div>
`;

    grid.appendChild(card);

  });

  contenedor.appendChild(grid);

});