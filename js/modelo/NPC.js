// Habitante del pueblo. Implementa la interfaz Interactuable.
class NPC extends Personaje {
  constructor(datos) {
    super(datos.nombre, datos.x, datos.y, datos.vida || 100, datos.colores);
    this.rol = datos.rol;       // 'sheriff', 'armero', 'cantinera', 'viejo', 'forajido'
    this.frases = datos.frases;
    this.indiceFrase = 0;
    Interfaz.verificar(this, Interactuable);
  }
  textoAccion() {
    return 'Hablar con ' + this.nombre;
  }
  interactuar() {
    const frase = this.frases[this.indiceFrase];
    this.indiceFrase = (this.indiceFrase + 1) % this.frases.length;
    return frase;
  }
}
