// Caso de uso 1: Explorar el mundo.
class ControladorExploracion extends ControladorBase {
  actualizar(dt) {
    const { jugador, caballo, entrada, caballos } = this.juego;
    let dx = (entrada.presionada('KeyD', 'ArrowRight') ? 1 : 0) - (entrada.presionada('KeyA', 'ArrowLeft') ? 1 : 0);
    let dy = (entrada.presionada('KeyS', 'ArrowDown') ? 1 : 0) - (entrada.presionada('KeyW', 'ArrowUp') ? 1 : 0);
    const velocidad = caballos.velocidad(dt, dx || dy);
    if (dx || dy) {
      const largo = Math.hypot(dx, dy);
      this.mover(dx / largo * velocidad * dt, dy / largo * velocidad * dt);
      if (dx) jugador.direccion = dx;
      jugador.paso += dt * velocidad / 18;
    }
    caballos.actualizar(dt);
    const cercano = this.objetivoCercano();
    let aviso = cercano ? cercano.textoAccion() : '';
    if (!aviso && jugador.montado) aviso = 'Bajarte de ' + caballo.nombre;
    this.juego.hud.mostrarAviso(aviso);
  }
  // Se mueve por ejes separados para poder "resbalar" contra las paredes.
  mover(dx, dy) {
    const { jugador, mapa, personajes } = this.juego;
    const puede = (x, y) => mapa.libre(x, y) &&
      !personajes.some(p => Math.abs(p.x - x) < 24 && Math.abs(p.y - y) < 18 &&
        Math.hypot(p.x - x, p.y - y) < jugador.distanciaA(p)); // solo bloquea si te acercas
    if (puede(jugador.x + dx, jugador.y)) jugador.x += dx;
    if (puede(jugador.x, jugador.y + dy)) jugador.y += dy;
  }
  objetivoCercano() {
    const { jugador, caballo, personajes } = this.juego;
    const lista = jugador.montado ? personajes : [...personajes, caballo];
    return lista.filter(o => jugador.distanciaA(o) < 66)
                .sort((a, b) => jugador.distanciaA(a) - jugador.distanciaA(b))[0];
  }
  tecla(codigo) {
    if (codigo === 'KeyH') this.juego.caballos.silbar();
    if (codigo !== 'KeyE') return;
    const objetivo = this.objetivoCercano();
    if (objetivo instanceof NPC) this.juego.cambiarEstado('dialogo', objetivo);
    else if (objetivo === this.juego.caballo) this.juego.caballos.montar();
    else if (this.juego.jugador.montado) this.juego.caballos.desmontar();
  }
  salir() { this.juego.hud.mostrarAviso(''); }
}
