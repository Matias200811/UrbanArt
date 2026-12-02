/* =========================================================
   COMPOSICIÓN CON CANVAS — "Diafragma"
   Concepto: la cámara resume mi lema "luz, emoción y movimiento".
     · Luz       → círculos de bokeh y rayos que salen del diafragma
     · Emoción   → paleta cálida de VÉRTICE (lacre, café, hueso)
     · Movimiento→ el diafragma gira y respira; todo está animado

   Cómo se genera (para explicarlo en la defensa):
     1. Se obtiene el contexto 2D:  canvas.getContext('2d')
     2. Se crea un bucle de animación con requestAnimationFrame
     3. En cada cuadro se borra y se dibujan, de atrás hacia adelante:
        fondo → bokeh → rayos → anillo con marcas f/ → diafragma → destello
     4. El puntero cambia dos variables (apertura y rotación) y el
        resto se calcula a partir de ellas.
   ========================================================= */
(function () {
  'use strict';

  const canvas = document.getElementById('lienzoCanvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');

  // Paleta de VÉRTICE
  const LACRE = '#813D43', HUESO = '#F3EFE5', SUAVE = '#B49A82', OSCURO = '#44352F';

  // ¿La persona pidió menos movimiento? Entonces no animamos solo, solo respondemos al puntero.
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LAMINAS = 7;                       // número de láminas (lados del diafragma)
  const PASOS_F = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16];   // escala real de números f

  let W = 0, H = 0, cx = 0, cy = 0, R = 0; // tamaño lógico y radio del diafragma
  let bokeh = [];

  // Estado que controla el puntero (valor actual y valor objetivo → suavizado)
  const estado = { ap: 0.55, apObj: 0.55, rot: 0, rotObj: 0, destello: 0, ondas: [] };

  /* ---------- Tamaño y nitidez (pantallas retina) ---------- */
  function ajustar() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);   // dibujamos en px CSS aunque el bitmap sea mayor
    cx = W / 2; cy = H * 0.46;
    R = Math.min(W, H) * 0.30;
    crearBokeh();
    dibujar(0);
  }

  /* ---------- Bokeh: círculos de luz que flotan ---------- */
  function crearBokeh() {
    const n = Math.round(Math.max(18, W / 20));
    const colores = [LACRE, SUAVE, HUESO, SUAVE];
    bokeh = Array.from({ length: n }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 8 + Math.random() * 38,
      vy: 0.08 + Math.random() * 0.35,          // velocidad de ascenso
      fase: Math.random() * Math.PI * 2,
      a: 0.08 + Math.random() * 0.2,            // opacidad
      c: colores[i % colores.length]
    }));
  }

  /* ---------- Utilidades de dibujo ---------- */
  function poligono(x, y, radio, lados, giro) {
    ctx.beginPath();
    for (let i = 0; i < lados; i++) {
      const ang = giro + (i * Math.PI * 2) / lados;
      const px = x + Math.cos(ang) * radio, py = y + Math.sin(ang) * radio;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath();
  }

  // Convierte la apertura (0.18–0.9) en un número f (f/16 … f/1.4) para mostrarlo
  function numeroF(ap) {
    const t = (ap - 0.18) / (0.9 - 0.18);                // 0 = cerrado, 1 = abierto
    return 16 * Math.pow(1.4 / 16, Math.min(Math.max(t, 0), 1));
  }

  /* ---------- Cuadro de animación ---------- */
  function dibujar(t) {
    const s = estado;

    /* 1 · Fondo con viñeta */
    ctx.fillStyle = OSCURO;
    ctx.fillRect(0, 0, W, H);
    const vig = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, Math.max(W, H) * 0.75);
    vig.addColorStop(0, 'rgba(129,61,67,0.28)');
    vig.addColorStop(1, 'rgba(20,12,10,0.65)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    /* 2 · Bokeh */
    for (const b of bokeh) {
      if (!reducido) {
        b.y -= b.vy;
        if (b.y + b.r < 0) { b.y = H + b.r; b.x = Math.random() * W; }
      }
      const pulso = 1 + Math.sin(t / 900 + b.fase) * 0.08;
      ctx.beginPath();
      ctx.arc(b.x + Math.sin(t / 2000 + b.fase) * 10, b.y, b.r * pulso, 0, Math.PI * 2);
      ctx.globalAlpha = b.a;
      ctx.fillStyle = b.c;
      ctx.fill();
      ctx.globalAlpha = b.a * 1.8;
      ctx.strokeStyle = b.c;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    /* 3 · Rayos de luz: más largos cuanto más abierto está el diafragma */
    const largo = R * (1.2 + s.ap * 2.4);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(s.rot * 0.5);
    for (let i = 0; i < 48; i++) {
      const ang = (i / 48) * Math.PI * 2;
      const l = largo * (0.55 + 0.45 * Math.abs(Math.sin(i * 12.9898 + t / 1800)));
      const g = ctx.createLinearGradient(0, 0, Math.cos(ang) * l, Math.sin(ang) * l);
      g.addColorStop(0, 'rgba(243,239,229,' + (0.18 * s.ap + 0.04) + ')');
      g.addColorStop(1, 'rgba(243,239,229,0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = i % 3 === 0 ? 1.6 : 0.7;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * R * 0.6, Math.sin(ang) * R * 0.6);
      ctx.lineTo(Math.cos(ang) * l, Math.sin(ang) * l);
      ctx.stroke();
    }
    ctx.restore();

    /* 4 · Anillo exterior del lente con marcas de números f */
    ctx.strokeStyle = SUAVE;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.16, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-s.rot * 0.35);
    for (let i = 0; i < 72; i++) {                       // marquitas del anillo
      const ang = (i / 72) * Math.PI * 2;
      const largoMarca = i % 9 === 0 ? 14 : 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * R * 1.16, Math.sin(ang) * R * 1.16);
      ctx.lineTo(Math.cos(ang) * (R * 1.16 + largoMarca), Math.sin(ang) * (R * 1.16 + largoMarca));
      ctx.stroke();
    }
    ctx.fillStyle = SUAVE;
    ctx.font = '500 11px "DM Sans", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    PASOS_F.forEach((f, i) => {                          // números f a lo largo del anillo
      const ang = (i / PASOS_F.length) * Math.PI * 2 - Math.PI / 2;
      const rr = R * 1.28 + 14;
      ctx.save();
      ctx.translate(Math.cos(ang) * rr, Math.sin(ang) * rr);
      ctx.rotate(ang + Math.PI / 2);
      ctx.fillText(String(f), 0, 0);
      ctx.restore();
    });
    ctx.restore();

    /* 5 · Diafragma: disco lacre con un orificio de 7 lados (regla even-odd) */
    const a = s.ap * R;                                   // radio del orificio
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);                  // contorno exterior
    for (let i = 0; i < LAMINAS; i++) {                  // contorno interior (agujero)
      const ang = s.rot + (i * Math.PI * 2) / LAMINAS;
      const px = cx + Math.cos(ang) * a, py = cy + Math.sin(ang) * a;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = LACRE;
    ctx.fill('evenodd');

    // Líneas de cada lámina: salen de cada vértice del orificio hacia el borde
    ctx.lineWidth = 1.5;
    for (let i = 0; i < LAMINAS; i++) {
      const ang = s.rot + (i * Math.PI * 2) / LAMINAS;
      const x1 = cx + Math.cos(ang) * a, y1 = cy + Math.sin(ang) * a;
      const ang2 = ang + 1.15;
      const x2 = cx + Math.cos(ang2) * R, y2 = cy + Math.sin(ang2) * R;
      ctx.strokeStyle = 'rgba(68,53,47,0.55)';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = 'rgba(243,239,229,0.18)';
      ctx.beginPath(); ctx.moveTo(x1 + 2, y1 + 2); ctx.lineTo(x2 + 2, y2 + 2); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(243,239,229,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

    // Luz que atraviesa el orificio
    const luz = ctx.createRadialGradient(cx, cy, 0, cx, cy, a * 1.05);
    luz.addColorStop(0, HUESO);
    luz.addColorStop(0.65, SUAVE);
    luz.addColorStop(1, 'rgba(180,154,130,0.55)');
    poligono(cx, cy, a * 0.985, LAMINAS, s.rot);
    ctx.fillStyle = luz;
    ctx.fill();

    /* 6 · Ondas del disparo (se crean al hacer clic) */
    s.ondas = s.ondas.filter(o => o.v > 0.02);
    for (const o of s.ondas) {
      o.r += (reducido ? 18 : 6); o.v *= 0.94;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(243,239,229,${o.v})`; ctx.lineWidth = 2; ctx.stroke();
    }

    /* 7 · Destello del obturador */
    if (s.destello > 0.01) {
      ctx.fillStyle = `rgba(243,239,229,${s.destello})`;
      ctx.fillRect(0, 0, W, H);
      s.destello *= 0.86;
    }

    /* 8 · Lectura del número f */
    ctx.fillStyle = HUESO;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = 'italic 600 26px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('f/' + numeroF(s.ap).toFixed(1), cx, H - 18);
  }

  /* ---------- Bucle de animación ---------- */
  let corriendo = false, visible = true;
  function cuadro(t) {
    // Suavizado: cada cuadro nos acercamos un 8 % al valor objetivo
    estado.ap  += (estado.apObj  - estado.ap)  * 0.08;
    estado.rot += (estado.rotObj - estado.rot) * 0.08;
    if (!reducido) estado.rotObj += 0.0035;              // giro lento y continuo
    dibujar(t);
    if (visible) requestAnimationFrame(cuadro); else corriendo = false;
  }
  function arrancar() {
    if (corriendo || reducido) return;
    corriendo = true; requestAnimationFrame(cuadro);
  }

  /* ---------- Interacción con el puntero (ratón o dedo) ---------- */
  function posicion(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
  }
  canvas.addEventListener('pointermove', e => {
    const p = posicion(e);
    estado.apObj = 0.9 - (p.y / p.h) * 0.72;                      // arriba = abierto, abajo = cerrado
    estado.rotObj = (p.x / p.w - 0.5) * Math.PI * 1.2;            // izquierda/derecha = giro
    if (reducido) { for (let i = 0; i < 12; i++) cuadroManual(); }
  });
  canvas.addEventListener('pointerdown', e => {
    const p = posicion(e);
    estado.destello = 0.55;
    estado.ondas.push({ x: p.x, y: p.y, r: 8, v: 0.9 });
    if (reducido) cuadroManual();
  });
  // En modo "movimiento reducido" dibujamos solo cuando el usuario interactúa
  function cuadroManual() {
    estado.ap  += (estado.apObj  - estado.ap)  * 0.25;
    estado.rot += (estado.rotObj - estado.rot) * 0.25;
    dibujar(0);
  }

  /* ---------- Descargar PNG ---------- */
  const btn = document.getElementById('btnPng');
  if (btn) btn.addEventListener('click', () => {
    dibujar(0);
    const a = document.createElement('a');
    a.download = 'camille-diafragma.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  });

  /* ---------- Pausar cuando el lienzo no se ve (ahorra batería) ---------- */
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) arrancar();
  }, { threshold: 0.05 }).observe(canvas);

  window.addEventListener('resize', ajustar);
  ajustar();
  arrancar();
})();
