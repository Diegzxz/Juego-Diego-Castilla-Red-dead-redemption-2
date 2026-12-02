// Mundo abierto pequeño hecho de casillas.
// '.' arena  '=' camino  'g' pasto  '~' río  'p' puente
class Mapa {
  constructor() {
    this.TAM = 48;
    this.columnas = 40;
    this.filas = 28;
    this.casillas = [];
    for (let f = 0; f < this.filas; f++) this.casillas.push(new Array(this.columnas).fill('.'));
    this.pintar(1, 18, 12, 8, 'g');    // pradera del corral
    this.pintar(2, 12, 36, 2, '=');    // calle principal
    this.pintar(14, 4, 2, 20, '=');    // camino norte - sur
    this.pintar(26, 0, 3, 28, '~');    // río
    this.pintar(26, 12, 3, 2, 'p');    // puente
    this.edificios = [
      { nombre: 'SHERIFF', x: 4,  y: 7,  w: 5, h: 4, color: '#8a6a45' },
      { nombre: 'SALOON',  x: 10, y: 6,  w: 4, h: 5, color: '#9c4a32' },
      { nombre: 'ARMERÍA', x: 17, y: 7,  w: 5, h: 4, color: '#5f6b62' },
      { nombre: 'ESTABLO', x: 3,  y: 15, w: 4, h: 3, color: '#7b3b2a' }
    ];
    // Adornos sólidos: [tipo, columna, fila]
    this.adornos = [
      ['cactus', 20, 17], ['cactus', 23, 5], ['cactus', 31, 8], ['cactus', 36, 17], ['cactus', 18, 23],
      ['cactus', 30, 24], ['roca', 31, 3], ['roca', 32, 3], ['roca', 33, 4], ['roca', 37, 8], ['roca', 33, 18],
      ['roca', 34, 19], ['roca', 22, 21], ['arbol', 2, 20], ['arbol', 11, 19], ['arbol', 4, 24],
      ['arbol', 10, 25], ['arbol', 24, 18], ['arbol', 24, 3], ['arbol', 30, 15], ['barril', 9, 10],
      ['barril', 22, 10], ['fogata', 20, 20], ['carreta', 18, 15]
    ];
  }
  pintar(x, y, w, h, tipo) {
    for (let f = y; f < y + h; f++)
      for (let c = x; c < x + w; c++) this.casillas[f][c] = tipo;
  }
  ancho() { return this.columnas * this.TAM; }
  alto() { return this.filas * this.TAM; }
  esSolido(px, py) {
    const c = Math.floor(px / this.TAM), f = Math.floor(py / this.TAM);
    if (c < 0 || f < 0 || c >= this.columnas || f >= this.filas) return true;
    if (this.casillas[f][c] === '~') return true;
    if (this.edificios.some(e => c >= e.x && c < e.x + e.w && f >= e.y && f < e.y + e.h)) return true;
    return this.adornos.some(a => a[1] === c && a[2] === f);
  }
  // ¿Cabe un cuerpo (los pies de un personaje) en este punto?
  libre(x, y) {
    return ![[-12, -8], [12, -8], [-12, 6], [12, 6]].some(([dx, dy]) => this.esSolido(x + dx, y + dy));
  }
}
