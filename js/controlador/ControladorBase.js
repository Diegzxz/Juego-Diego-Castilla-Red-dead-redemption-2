// Clase ABSTRACTA. En el patrón State, cada controlador de pantalla es un "estado".
class ControladorBase {
  constructor(juego) {
    if (new.target === ControladorBase) throw new Error('ControladorBase es abstracta');
    this.juego = juego;
  }
  entrar(datos) {}
  salir() {}
  actualizar(dt) {}
  tecla(codigo) {}
}
