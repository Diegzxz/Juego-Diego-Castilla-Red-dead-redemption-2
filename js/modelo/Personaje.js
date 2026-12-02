// Clase ABSTRACTA: una persona con vida y ropa.
class Personaje extends Entidad {
  constructor(nombre, x, y, vidaMax, colores) {
    super(nombre, x, y);
    if (new.target === Personaje) throw new Error('Personaje es abstracta');
    this.vidaMax = vidaMax;
    this.vida = vidaMax;
    this.colores = colores; // { camisa, sombrero }
  }
  recibirDanio(cantidad) {
    this.vida = Math.max(0, this.vida - cantidad);
    this.notificar();
  }
  curar(cantidad) {
    this.vida = Math.min(this.vidaMax, this.vida + cantidad);
    this.notificar();
  }
  estaVivo() {
    return this.vida > 0;
  }
}
