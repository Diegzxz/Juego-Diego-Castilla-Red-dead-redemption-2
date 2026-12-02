// Clase ABSTRACTA: cualquier cosa con posición en el mundo.
// También es el "sujeto" del patrón Observer.
class Entidad {
  constructor(nombre, x, y) {
    if (new.target === Entidad) throw new Error('Entidad es abstracta');
    this.nombre = nombre;
    this.x = x;
    this.y = y;
    this.observadores = [];
  }
  distanciaA(otra) {
    return Math.hypot(this.x - otra.x, this.y - otra.y);
  }
  suscribir(observador) {
    Interfaz.verificar(observador, Observador);
    this.observadores.push(observador);
  }
  notificar() {
    this.observadores.forEach(o => o.alCambiar(this));
  }
}
