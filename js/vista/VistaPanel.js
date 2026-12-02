// Ventanas de portada, diálogo y tienda.
class VistaPanel {
  constructor() {
    this.panel = document.getElementById('panel');
    this.botones = [];
  }
  crear(etiqueta, texto, clase) {
    const el = document.createElement(etiqueta);
    el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  }
  boton(texto, accion) {
    const b = this.crear('button', texto);
    b.onclick = () => { b.blur(); accion(); };
    return b;
  }
  abrir(clase, ...hijos) {
    this.panel.className = clase;
    this.panel.replaceChildren(...hijos);
    this.panel.hidden = false;
  }
  fila(botones) {
    const div = this.crear('div', '', 'fila');
    div.append(...botones);
    return div;
  }
  portada(hayPartida, nueva, continuar) {
    const botones = [this.boton('Nueva partida', nueva)];
    if (hayPartida) botones.push(this.boton('Continuar', continuar));
    this.abrir('portada',
      this.crear('p', 'Inspirado en Red Dead Redemption 2', 'sobre'),
      this.crear('h1', 'Frontera Roja'),
      this.crear('p', 'Un forastero, un caballo y un pueblo con problemas.'),
      this.fila(botones),
      this.crear('p', 'WASD o flechas: moverse · E: hablar / montar · H: silbar · SHIFT: galopar', 'ayuda'));
  }
  dialogo(nombre, texto, opciones) {
    this.botones = opciones.map((o, i) => this.boton((i + 1) + '. ' + o.texto, o.accion));
    this.abrir('dialogo', this.crear('h2', nombre), this.crear('p', texto), this.fila(this.botones));
  }
  elegirConTecla(codigo) {
    const n = Number(codigo.replace('Digit', ''));
    if (this.botones[n - 1]) this.botones[n - 1].click();
  }
  tienda(mensaje, ficha, dinero, armas, mejoras, salir) {
    this.abrir('tienda',
      this.crear('h2', 'Armería de Don Eusebio'),
      this.crear('p', mensaje + '  Tienes $' + dinero + '.'),
      this.crear('h3', 'Armas'),
      this.fila(armas.map(a => this.boton(a.texto, a.accion))),
      this.crear('h3', 'Mejorar: ' + ficha),
      this.fila(mejoras.map(m => this.boton(m.texto, m.accion))),
      this.fila([this.boton('Salir (Esc)', salir)]));
  }
  cerrar() {
    this.panel.hidden = true;
    this.botones = [];
  }
}
