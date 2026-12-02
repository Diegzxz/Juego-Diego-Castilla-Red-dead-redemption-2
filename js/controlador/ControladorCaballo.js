// Caso de uso 2: Cabalgar (montar, desmontar, galopar y silbar).
class ControladorCaballo extends ControladorBase {
  montar() {
    const { jugador, caballo, mapa } = this.juego;
    if (mapa.libre(caballo.x, caballo.y)) {
      jugador.x = caballo.x;
      jugador.y = caballo.y;
    }
    jugador.montado = true;
    caballo.destino = null;
    this.juego.hud.mensaje(caballo.interactuar());
  }
  desmontar() {
    const { jugador, caballo, mapa } = this.juego;
    caballo.x = jugador.x;
    caballo.y = jugador.y;
    jugador.montado = false;
    // El vaquero se baja a un lado que esté libre.
    const lado = [[-34, 0], [34, 0], [0, 30], [0, -30]]
      .find(([dx, dy]) => mapa.libre(jugador.x + dx, jugador.y + dy));
    if (lado) { jugador.x += lado[0]; jugador.y += lado[1]; }
  }
  silbar() {
    const { jugador, caballo } = this.juego;
    if (jugador.montado) return;
    caballo.destino = { x: jugador.x - 40, y: jugador.y };
    this.juego.hud.mensaje('Silbas... ' + caballo.nombre + ' viene en camino.');
  }
  velocidad(dt, moviendose) {
    const { jugador, caballo, entrada } = this.juego;
    if (!jugador.montado) { caballo.descansar(dt); return 160; }
    caballo.direccion = jugador.direccion;
    if (moviendose && caballo.energia > 0 && entrada.presionada('ShiftLeft', 'ShiftRight')) {
      caballo.gastarEnergia(dt);
      return 420;
    }
    caballo.descansar(dt);
    return 270;
  }
  actualizar(dt) {
    const { jugador, caballo, mapa } = this.juego;
    if (jugador.montado) { caballo.x = jugador.x; caballo.y = jugador.y; return; }
    if (!caballo.destino) return;
    const dx = caballo.destino.x - caballo.x, dy = caballo.destino.y - caballo.y;
    const d = Math.hypot(dx, dy);
    if (d < 8) {
      if (!mapa.libre(caballo.x, caballo.y)) { caballo.x = jugador.x; caballo.y = jugador.y; }
      caballo.destino = null;
      return;
    }
    const paso = Math.min(d, 500 * dt);
    caballo.direccion = dx >= 0 ? 1 : -1;
    caballo.x += dx / d * paso;
    caballo.y += dy / d * paso;
  }
}
