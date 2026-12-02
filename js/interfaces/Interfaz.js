// JavaScript no tiene la palabra "interface": esta clase la simula.
// Cada interfaz declara sus métodos y aquí se comprueba que la clase los tenga.
class Interfaz {
  static verificar(objeto, interfaz) {
    for (const metodo of interfaz.metodos) {
      if (typeof objeto[metodo] !== 'function') {
        throw new Error(objeto.constructor.name + ' no implementa ' + metodo + '()');
      }
    }
  }
}
