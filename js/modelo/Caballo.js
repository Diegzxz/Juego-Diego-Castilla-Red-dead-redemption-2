// El caballo del jugador. Implementa la interfaz Interactuable.
class Caballo extends Entidad {
  constructor(nombre, x, y) {
    super(nombre, x, y);
    this.energia = 100;
    this.direccion = 1;
    this.destino = null; // a dónde corre cuando le silban
    Interfaz.verificar(this, Interactuable);
  }
  textoAccion() {
    return 'Montar a ' + this.nombre;
  }
  interactuar() {
    return '¡Arre, ' + this.nombre + '!';
  }
  gastarEnergia(dt) {
    this.energia = Math.max(0, this.energia - 25 * dt);
  }
  descansar(dt) {
    this.energia = Math.min(100, this.energia + 15 * dt);
  }
}
