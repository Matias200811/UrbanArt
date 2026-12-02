/* =========================================================
   PORTAFOLIO · CAMILLE — js/main.js
   Interacciones con JavaScript (requisito: mínimo 2):
     1) Filtro de la galería por categoría
     2) Visor modal de obras (con video, YouTube, flechas y teclado)
     3) Menú móvil, resaltado de la sección activa y aparición al hacer scroll
     4) Validación del formulario demostrativo
     5) Composición Canvas interactiva (archivo js/lienzo.js)
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   CONFIGURACIÓN — edita solo este bloque
   --------------------------------------------------------- */
const CONFIG = {
  // URL de la landing grupal de VÉRTICE. Ejemplos:
  //   '../index.html'                                  (si esta carpeta está dentro del repo grupal)
  //   'https://usuario.github.io/vertice/'            (URL de GitHub Pages)
  LANDING_URL: '../index.html',
  // Tu correo (opcional). Si lo dejas vacío, no se muestra en Contacto.
  EMAIL: ''
};

/* ---------------------------------------------------------
   DATOS DE LOS TRABAJOS
   Cada obra es un objeto. tipo: 'imagen' | 'video' | 'youtube'
   Para añadir un trabajo nuevo basta con copiar un bloque.
   --------------------------------------------------------- */
const CATEGORIAS = {
  audiovisual: 'Producción audiovisual',
  fotografia:  'Fotografía',
  diseno:      'Diseño gráfico',
  ilustracion: 'Ilustración'
};

const PROYECTOS = [
  /* ---- Audiovisual ---- */
  { id: 'video-mtv', cat: 'audiovisual', tipo: 'video',
    titulo: 'Video · Multimedia TV',
    desc: 'Pieza audiovisual del área de producción: registro de una escena cotidiana de trabajo en el aula de Diseño Multimedia.',
    src: 'assets/video/clip-multimedia.mp4', poster: 'assets/img/video-poster.jpg', alt: 'Dos estudiantes frente a una computadora en el aula' },
  { id: 'video-yt', cat: 'audiovisual', tipo: 'youtube', ytId: 'WsrsIL87UGg',
    titulo: 'Producción audiovisual · YouTube',
    desc: 'Proyecto audiovisual publicado en YouTube. Se reproduce aquí mismo, sin salir del portafolio.' },

  /* ---- Fotografía (9 fotos) ---- */
  { id: 'f1', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-estudio-1.jpg',
    titulo: 'Sesión de estudio I', desc: 'Retrato de dos jugadores riendo, iluminados con gelatinas rosa y azul sobre fondo neutro.',
    alt: 'Dos jóvenes con sudaderas sentados con controles de videojuegos bajo luz rosa y violeta' },
  { id: 'f2', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-estudio-2.jpg',
    titulo: 'Sesión de estudio II', desc: 'Misma sesión en formato vertical: tensión y concentración, con la luz de color dividiendo el fondo.',
    alt: 'Dos jóvenes con controles, uno sentado y otro de pie junto a una mesa redonda, con luz magenta y azul' },
  { id: 'f3', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-conejo.jpg',
    titulo: 'Conejo entre las ramas', desc: 'Un conejo blanco aseándose bajo las ramas; la flor desenfocada en primer plano enmarca la escena.',
    meta: 'Velocidad 1/320 s · Apertura f/2.8 · ISO 200', alt: 'Conejo blanco entre ramas con una flor morada desenfocada en primer plano' },
  { id: 'f4', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-perfil-bn.jpg',
    titulo: 'Perfil en blanco y negro', desc: 'Retrato de espaldas y de perfil, en blanco y negro, con el aro como único punto de luz.',
    meta: 'Nikon D3000 · Sigma 70-300 mm F4-5.6 · 105 mm · ƒ5 · 1/160 s · ISO 400', alt: 'Persona de perfil con el cabello recogido en blanco y negro' },
  { id: 'f5', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-gallo.jpg',
    titulo: 'Gallo', desc: 'Primer plano de un gallo: la textura de la cresta contra un fondo verde difuminado.',
    meta: 'Nikon D3000 · Sigma 70-300 mm F4-5.6 · 405 mm · ƒ5.6 · 1/250 s · ISO 200', alt: 'Cabeza de gallo de perfil con cresta roja' },
  { id: 'f6', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-eucalipto.jpg',
    titulo: 'Hojas de eucalipto', desc: 'Hojas plateadas de eucalipto sobre un suelo cálido, en una paleta fría y terrosa.',
    alt: 'Planta de eucalipto con hojas grisáceas sobre fondo café desenfocado' },
  { id: 'f7', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-agua.jpg',
    titulo: 'Corona de agua', desc: 'Una gota congelada en el instante del impacto, sobre fondo oscuro.',
    alt: 'Salpicadura de agua en forma de corona en blanco y negro' },
  { id: 'f8', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-paramo-senal.jpg',
    titulo: 'Señal en el páramo', desc: 'Un letrero de madera en primer plano y las montañas del páramo desenfocadas al fondo.',
    alt: 'Letrero de madera con montañas y cielo azul al fondo' },
  { id: 'f9', cat: 'fotografia', tipo: 'imagen', src: 'assets/img/foto-polylepis.jpg',
    titulo: 'Árbol de páramo', desc: 'Un árbol de corteza rojiza que se desprende en láminas, a contraluz sobre un cielo azul intenso.',
    alt: 'Árbol de tronco retorcido y corteza rojiza frente a montañas y cielo azul' },

  /* ---- Diseño gráfico ---- */
  { id: 'd1', cat: 'diseno', tipo: 'imagen', src: 'assets/img/afiche-payaso-andres.jpg',
    titulo: 'Afiche · Payaso Andrés', desc: 'Collage digital hecho en Photoshop a partir de una imagen: texturas textiles, papel arrugado y tipografía intervenida.',
    meta: 'Fundamentos de Diseño Gráfico · Photoshop', alt: 'Afiche colorido con una figura de pantalones anchos, un cerdo alado y el título Payaso Andrés' },
  { id: 'd2', cat: 'diseno', tipo: 'imagen', src: 'assets/img/afiche-rockmaster.jpg',
    titulo: 'Afiche · Festival Cuenca Rockmaster', desc: 'Afiche de concierto con composición tipográfica en rojo y crema sobre papel envejecido.',
    meta: 'Diseño de afiche', alt: 'Afiche de festival de rock con ilustración roja y tipografía grande' },
  { id: 'd3', cat: 'diseno', tipo: 'imagen', src: 'assets/img/marca-camille.jpg',
    titulo: 'Marca personal · CAMILLE', desc: 'Diseño de una marca personal que me identifica como profesional: logotipo, paleta de color y aplicaciones. “El cine de lo cotidiano. Luz, emoción y movimiento.”',
    meta: 'Fundamentos de Diseño Gráfico · Illustrator', alt: 'Lámina de marca con el logotipo CAMILLE, paletas de color y una portada de libro' },
  { id: 'd4', cat: 'diseno', tipo: 'imagen', src: 'assets/img/triptico-ux-ui.jpg',
    titulo: 'Tríptico · UX y UI', desc: 'Tríptico informativo que explica las diferencias entre UX y UI, con una paleta lacre y crema.',
    meta: 'Fundamentos de Diseño Gráfico · Illustrator', alt: 'Tríptico con textos sobre UX y UI en rojo oscuro y crema' },

  /* ---- Ilustración ---- */
  { id: 'i1', cat: 'ilustracion', tipo: 'imagen', src: 'assets/img/portada-portafolio.jpg',
    titulo: 'Ángel · portada de la revista', desc: 'Ilustración de una figura alada sentada, usada como portada de mi portafolio editorial “Art Magazine”.',
    meta: 'Ilustración digital · Maquetación en InDesign', alt: 'Portada con ilustración de una figura con alas rojas y grises' },
  { id: 'i2', cat: 'ilustracion', tipo: 'imagen', src: 'assets/img/personaje.jpg',
    titulo: 'Personaje · perfil y frontal', desc: 'A partir de una base de anatomía, diseño de un personaje en vista de perfil y frontal para tener ambas perspectivas.',
    meta: 'Dibujo Creativo · primer ciclo', alt: 'Dibujo a lápiz de un personaje de frente y de perfil' },
  { id: 'i3', cat: 'ilustracion', tipo: 'imagen', src: 'assets/img/acrilico-atardecer.jpg',
    titulo: 'Atardecer · acrílico sobre cartulina', desc: 'Pieza con una sola paleta de colores: una silueta frente a un sol rojo y naranja.',
    meta: 'Dibujo Creativo · acrílico', alt: 'Pintura de un atardecer con silueta de árbol y persona' },
  { id: 'i4', cat: 'ilustracion', tipo: 'imagen', src: 'assets/img/acrilico-lienzo.jpg',
    titulo: 'Mario y Bowser · acrílico sobre lienzo', desc: 'Cuadro del proyecto final, pintado en acrílico sobre lienzo con fondo de castillo.',
    meta: 'Dibujo Creativo · acrílico sobre lienzo', alt: 'Pintura de Mario y Bowser frente a un castillo' }
];

/* ---------------------------------------------------------
   Utilidad: atajo para seleccionar elementos
   --------------------------------------------------------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ---------------------------------------------------------
   0) Enlaces de regreso a la landing + correo opcional
   --------------------------------------------------------- */
$$('[data-landing]').forEach(a => { a.href = CONFIG.LANDING_URL; });
if (CONFIG.EMAIL) {
  $('#mailLine').hidden = false;
  const m = $('#mailLink');
  m.href = 'mailto:' + CONFIG.EMAIL;
  m.textContent = CONFIG.EMAIL;
}

/* ---------------------------------------------------------
   1) GALERÍA + FILTRO
   Se construye el HTML de cada tarjeta a partir del arreglo
   PROYECTOS y se muestran solo las de la categoría activa.
   --------------------------------------------------------- */
const gallery = $('#gallery');
let filtroActual = 'todos';
let visibles = [];            // proyectos del filtro actual (el visor navega sobre esta lista)

function crearTarjeta(p, indice) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'work';
  btn.dataset.id = p.id;
  btn.style.animationDelay = Math.min(indice * 45, 400) + 'ms';
  btn.setAttribute('aria-label', 'Abrir: ' + p.titulo);

  let miniatura;
  if (p.tipo === 'youtube') {
    // Tarjeta de color en lugar de miniatura remota, así funciona también sin internet
    miniatura = '<div class="yt"><div><b>YouTube</b><span>Ver video</span></div></div>';
  } else if (p.tipo === 'video') {
    miniatura = `<div class="thumb"><img src="${p.poster}" alt="${p.alt}" loading="lazy"><span class="badge" aria-hidden="true">▶</span></div>`;
  } else {
    miniatura = `<div class="thumb"><img src="${p.src}" alt="${p.alt}" loading="lazy"></div>`;
  }
  btn.innerHTML = `${miniatura}<span class="cap"><small>${CATEGORIAS[p.cat]}</small><strong>${p.titulo}</strong></span>`;
  btn.addEventListener('click', () => abrirVisor(p.id));
  return btn;
}

function pintarGaleria() {
  visibles = PROYECTOS.filter(p => filtroActual === 'todos' || p.cat === filtroActual);
  gallery.replaceChildren(...visibles.map(crearTarjeta));
}

$('#countAll').textContent = PROYECTOS.length;
$$('.filters .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    filtroActual = chip.dataset.filter;
    $$('.filters .chip').forEach(c => {
      const on = c === chip;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on);
    });
    pintarGaleria();
  });
});
pintarGaleria();

/* ---------------------------------------------------------
   2) VISOR MODAL
   Usa <dialog>. Muestra imagen, video local o video de YouTube
   y permite navegar con botones o con las flechas del teclado.
   --------------------------------------------------------- */
const visor  = $('#viewer');
const stage  = $('#vStage');
let posicion = 0;

function abrirVisor(id) {
  posicion = visibles.findIndex(p => p.id === id);
  mostrar();
  if (!visor.open) visor.showModal();
}

function mostrar() {
  const p = visibles[posicion];
  stage.replaceChildren();               // limpia (también detiene videos anteriores)

  if (p.tipo === 'imagen') {
    const img = new Image();
    img.src = p.src; img.alt = p.alt;
    stage.append(img);
  } else if (p.tipo === 'video') {
    const v = document.createElement('video');
    v.src = p.src; v.poster = p.poster; v.controls = true; v.playsInline = true; v.preload = 'metadata';
    stage.append(v);
  } else if (p.tipo === 'youtube') {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${p.ytId}?rel=0`;
    f.title = p.titulo;
    f.allow = 'accelerometer; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    stage.append(f);
  }

  $('#vCat').textContent   = CATEGORIAS[p.cat];
  $('#vTitle').textContent = p.titulo;
  $('#vDesc').textContent  = p.desc;
  $('#vMeta').textContent  = p.meta || '';
  $('#vCount').textContent = `${posicion + 1} / ${visibles.length}`;
}

function mover(delta) {
  posicion = (posicion + delta + visibles.length) % visibles.length;   // vuelve al inicio/final
  mostrar();
}

function cerrarVisor() { visor.close(); }
visor.addEventListener('close', () => stage.replaceChildren());       // detiene video al cerrar
$('#vClose').addEventListener('click', cerrarVisor);
$('#vPrev').addEventListener('click', () => mover(-1));
$('#vNext').addEventListener('click', () => mover(1));
visor.addEventListener('click', e => { if (e.target === visor) cerrarVisor(); });   // clic fuera
visor.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft')  mover(-1);
  if (e.key === 'ArrowRight') mover(1);
});

/* ---------------------------------------------------------
   3) NAVEGACIÓN: menú móvil, sección activa y aparición
   --------------------------------------------------------- */
const toggle = $('#navToggle');
const menu   = $('#menu');
function setMenu(abierto) {
  menu.classList.toggle('open', abierto);
  toggle.setAttribute('aria-expanded', abierto);
  toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Resalta en el menú la sección que se está viendo (IntersectionObserver)
const enlaces = $$('.nav a[data-sec]');
const obsNav = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (en.isIntersecting) {
      enlaces.forEach(a => a.classList.toggle('active', a.dataset.sec === en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => obsNav.observe(s));

// Aparición suave de los bloques .reveal
const obsReveal = new IntersectionObserver((entradas, o) => {
  entradas.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); o.unobserve(en.target); } });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => obsReveal.observe(el));

/* ---------------------------------------------------------
   4) FORMULARIO DEMOSTRATIVO
   Valida en el navegador; no envía nada a un servidor.
   --------------------------------------------------------- */
const form = $('#form');
const msg  = $('#mensaje');
msg.addEventListener('input', () => { $('#msgCount').textContent = `${msg.value.length} / 400`; });

const reglas = {
  nombre:  v => v.trim().length >= 2 ? '' : 'Escribe tu nombre (mínimo 2 letras).',
  correo:  v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.',
  mensaje: v => v.trim().length >= 10 ? '' : 'Cuéntame un poco más (mínimo 10 caracteres).'
};

function validarCampo(nombre) {
  const campo = form.elements[nombre];
  const error = reglas[nombre](campo.value);
  campo.closest('.field').classList.toggle('bad', !!error);
  $(`.err[data-for="${nombre}"]`).textContent = error;
  campo.setAttribute('aria-invalid', !!error);
  return !error;
}
Object.keys(reglas).forEach(n => form.elements[n].addEventListener('blur', () => validarCampo(n)));

form.addEventListener('submit', e => {
  e.preventDefault();                                   // no recarga la página
  const ok = Object.keys(reglas).map(validarCampo).every(Boolean);
  const aviso = $('#formOk');
  if (!ok) { aviso.textContent = ''; return; }
  aviso.textContent = `¡Gracias, ${form.elements.nombre.value.trim()}! Tu mensaje quedó validado (demostración: no se envía a ningún servidor).`;
  form.reset();
  $('#msgCount').textContent = '0 / 400';
});
