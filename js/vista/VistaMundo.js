// Dibuja el mapa, los personajes y el caballo.
class VistaMundo {
  constructor(render) {
    this.r = render;
    this.rotulos = document.getElementById('rotulos');
    this.etiquetas = {};
  }
  dibujar(juego, t) {
    const r = this.r;
    const { mapa, jugador, caballo, personajes } = juego;
    const limitar = (v, max) => Math.max(0, Math.min(max, v));
    r.camara.x = Math.round(limitar(jugador.x - r.ancho / 2, mapa.ancho() - r.ancho));
    r.camara.y = Math.round(limitar(jugador.y - r.alto / 2, mapa.alto() - r.alto));
    this.suelo(mapa, t);

    // Se dibuja de arriba hacia abajo para que lo cercano tape lo lejano.
    const cosas = [];
    mapa.edificios.forEach(e => cosas.push({ y: (e.y + e.h) * mapa.TAM - 4, pintar: () => this.edificio(e, mapa.TAM) }));
    mapa.adornos.forEach(([tipo, c, f]) => cosas.push({
      y: f * mapa.TAM + 40, pintar: () => this.adorno(tipo, c * mapa.TAM + 24, f * mapa.TAM + 40, t) }));
    personajes.forEach(p => cosas.push({ y: p.y, pintar: () => this.vaquero(p.x, p.y, p.colores, 1, 0, p.derrotado) }));
    if (jugador.montado) {
      cosas.push({ y: jugador.y, pintar: () => {
        this.caballo(caballo.x, caballo.y, jugador.direccion, jugador.paso);
        this.vaquero(jugador.x - 4 * jugador.direccion, jugador.y - 24, jugador.colores, jugador.direccion, 0, false, true);
      }});
    } else {
      cosas.push({ y: jugador.y, pintar: () => this.vaquero(jugador.x, jugador.y, jugador.colores, jugador.direccion, jugador.paso) });
      cosas.push({ y: caballo.y, pintar: () => this.caballo(caballo.x, caballo.y, caballo.direccion, caballo.destino ? t * 14 : 0) });
    }
    cosas.sort((a, b) => a.y - b.y).forEach(c => c.pintar());
    r.presentar();
    this.actualizarRotulos(juego);
  }
  suelo(mapa, t) {
    const r = this.r, T = mapa.TAM;
    const colores = { '.': '#d7a765', '=': '#b98552', 'g': '#9a9a4c', '~': '#3f7f93', 'p': '#8a5a33' };
    const c0 = Math.floor(r.camara.x / T), f0 = Math.floor(r.camara.y / T);
    for (let f = f0; f <= f0 + Math.ceil(r.alto / T) && f < mapa.filas; f++) {
      for (let c = c0; c <= c0 + Math.ceil(r.ancho / T) && c < mapa.columnas; c++) {
        const tipo = mapa.casillas[f][c], x = c * T, y = f * T;
        r.rect(x, y, T, T, colores[tipo]);
        const semilla = (c * 37 + f * 91) % 11;
        if (tipo === '.' && semilla < 4) r.rect(x + semilla * 9 + 6, y + semilla * 7 + 10, 5, 3, '#bd8c50');
        if (tipo === 'g') r.rect(x + semilla * 4, y + (semilla * 13) % 40, 3, 7, '#6f7a35');
        if (tipo === '=' && semilla < 5) r.elipse(x + semilla * 8 + 8, y + 30 - semilla * 4, 3, 2, '#9d6d40');
        if (tipo === '~') r.rect(x + (t * 20 + semilla * 7) % 30, y + semilla * 4, 16, 3, '#8fc3cc', 0.7);
        if (tipo === 'p') for (let i = 0; i < 4; i++) r.rect(x + i * 12, y, 2, T, '#5a3820');
      }
    }
  }
  edificio(e, T) {
    const r = this.r, x = e.x * T, y = e.y * T, w = e.w * T, h = e.h * T;
    r.rect(x + 8, y + h - 8, w, 16, '#000000', 0.2);
    r.rect(x, y + 40, w, h - 40, e.color);
    for (let i = y + 56; i < y + h; i += 16) r.rect(x, i, w, 2, '#000000', 0.18);
    r.rect(x - 6, y + 16, w + 12, 30, '#4a2c1a');                       // fachada alta
    r.triangulo(x + w * 0.2, y + 16, x + w * 0.5, y - 10, x + w * 0.8, y + 16, '#4a2c1a');
    r.rect(x + w / 2 - 58, y + 20, 116, 22, '#e8d3a2');                 // letrero
    r.rect(x - 10, y + h - 84, w + 20, 10, '#5d3a22');                  // alero
    r.rect(x + w / 2 - 20, y + h - 62, 40, 62, '#2a180d');              // puerta
    [x + 18, x + w - 54].forEach(vx => {
      r.rect(vx, y + h - 60, 36, 32, '#3a2414');
      r.rect(vx + 3, y + h - 57, 30, 26, '#f2c66d');
      r.rect(vx + 17, y + h - 57, 2, 26, '#3a2414');
    });
    [x - 4, x + w - 2].forEach(px => r.rect(px, y + h - 76, 6, 76, '#4a2c1a'));
  }
  adorno(tipo, x, y, t) {
    const r = this.r;
    r.elipse(x, y, 20, 7, '#000000', 0.2);
    if (tipo === 'cactus') {
      r.rect(x - 6, y - 52, 12, 52, '#4f7d3a');
      r.rect(x - 20, y - 36, 14, 8, '#4f7d3a'); r.rect(x - 20, y - 48, 8, 14, '#4f7d3a');
      r.rect(x + 6, y - 26, 14, 8, '#4f7d3a'); r.rect(x + 12, y - 42, 8, 18, '#4f7d3a');
    } else if (tipo === 'roca') {
      r.triangulo(x - 26, y, x - 8, y - 38, x + 10, y, '#9a6446');
      r.triangulo(x - 8, y, x + 12, y - 28, x + 26, y, '#7d4d36');
    } else if (tipo === 'arbol') {
      r.rect(x - 6, y - 30, 12, 30, '#5a3a20');
      r.elipse(x, y - 46, 28, 24, '#5f7232'); r.elipse(x - 8, y - 54, 14, 12, '#76893f');
    } else if (tipo === 'barril') {
      r.rect(x - 13, y - 32, 26, 32, '#8a5428');
      r.rect(x - 14, y - 26, 28, 3, '#3b2a1c'); r.rect(x - 14, y - 10, 28, 3, '#3b2a1c');
    } else if (tipo === 'fogata') {
      r.rect(x - 16, y - 6, 32, 6, '#4a2c1a');
      const a = Math.sin(t * 12) * 4;
      r.triangulo(x - 12, y - 6, x + a, y - 36, x + 12, y - 6, '#e2641f');
      r.triangulo(x - 6, y - 6, x - a / 2, y - 22, x + 6, y - 6, '#ffd24a');
    } else {
      r.rect(x - 24, y - 30, 48, 18, '#7a4c28'); r.elipse(x, y - 32, 22, 14, '#e6d9b8');
      r.elipse(x - 16, y - 8, 9, 9, '#3b2414'); r.elipse(x + 16, y - 8, 9, 9, '#3b2414');
    }
  }
  // x, y = pies del personaje. "escala" permite usarlo también en los duelos.
  vaquero(x, y, colores, dir, paso, derrotado = false, sentado = false, escala = 1) {
    const r = this.r;
    const caja = (dx, dy, w, h, color) =>
      r.rect(x + (dir > 0 ? dx : -dx - w) * escala, y + dy * escala, w * escala, h * escala, color);
    const mover = Math.sin(paso) * 3;
    if (!sentado) {
      r.elipse(x, y + 2 * escala, 13 * escala, 5 * escala, '#000000', 0.25);
      caja(-8, -14 + Math.min(0, mover), 6, 14, '#33405c');
      caja(2, -14 + Math.min(0, -mover), 6, 14, '#33405c');
    }
    caja(-10, -32, 20, 19, colores.camisa);
    caja(-10, -17, 20, 4, '#2b1a10');
    caja(-2, -16, 4, 3, '#e0b34c');
    caja(-8, -44, 16, 13, '#d9a077');
    caja(2, -40, 3, 3, '#2b1a10');
    caja(-8, -34, 16, 4, derrotado ? '#d8d2c4' : '#b8352a');   // pañuelo (blanco si fue vencido)
    caja(-15, -46, 30, 4, colores.sombrero);
    caja(-8, -56, 16, 11, colores.sombrero);
    caja(8, -28, 6, 12, '#d9a077');
  }
  caballo(x, y, dir, paso) {
    const r = this.r;
    const caja = (dx, dy, w, h, color) => r.rect(x + (dir > 0 ? dx : -dx - w), y + dy, w, h, color);
    r.elipse(x, y + 3, 30, 7, '#000000', 0.25);
    const m = Math.sin(paso) * 5;
    [[-22, m], [-12, -m], [8, -m], [18, m]].forEach(([dx, d]) => caja(dx + d, -18, 6, 20, '#4b2a16'));
    caja(-26, -36, 52, 20, '#7a4522');
    caja(-34, -34, 9, 24, '#241309');
    caja(18, -54, 13, 26, '#7a4522');
    caja(22, -60, 24, 14, '#7a4522');
    caja(14, -56, 6, 24, '#241309');
    caja(24, -66, 5, 7, '#4b2a16');
    caja(34, -56, 4, 4, '#140b05');
    caja(-12, -38, 22, 8, '#a8342a');
  }
  // Nombres de edificios y personajes en HTML, encima del lienzo.
  actualizarRotulos(juego) {
    const { camara, ancho, alto } = this.r;
    const T = juego.mapa.TAM;
    const lista = [
      ...juego.mapa.edificios.map(e => ({ id: e.nombre, texto: e.nombre, x: (e.x + e.w / 2) * T, y: e.y * T + 31, clase: 'letrero' })),
      ...juego.personajes.map(p => ({ id: p.nombre, texto: p.nombre, x: p.x, y: p.y - 70,
        clase: p instanceof Forajido ? 'nombre malo' : 'nombre' }))
    ];
    this.rotulos.hidden = false;
    lista.forEach(item => {
      if (!this.etiquetas[item.id]) {
        const el = document.createElement('div');
        el.textContent = item.texto;
        el.className = item.clase;
        this.rotulos.appendChild(el);
        this.etiquetas[item.id] = el;
      }
      const el = this.etiquetas[item.id];
      const x = item.x - camara.x, y = item.y - camara.y;
      el.hidden = x < 40 || x > ancho - 40 || y < 10 || y > alto - 10;
      el.style.left = (x / ancho * 100) + '%';
      el.style.top = (y / alto * 100) + '%';
    });
  }
  ocultarRotulos() { this.rotulos.hidden = true; }
}
