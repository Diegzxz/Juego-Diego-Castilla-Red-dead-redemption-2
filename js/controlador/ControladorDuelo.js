// Caso de uso 4: Batirse en duelo.
class ControladorDuelo extends ControladorBase {
  entrar(rival) {
    this.duelo = new Duelo(this.juego.jugador, rival);
    this.fase = 'elegir'; // elegir, apuntando, espera, fin
    this.mira = 0;
    this.sentido = 1;
    this.reloj = 0;
    this.efecto = { jugador: 0, rival: 0 };
    this.juego.vistaDuelo.abrir(this.duelo, accion => this.elegir(accion));
    this.juego.vistaDuelo.actualizar(this.duelo, 'Suena la campana... ¿Qué haces?', this.fase);
  }
  elegir(accion) {
    if (this.fase === 'apuntando' && accion === 'disparar') return this.soltarGatillo();
    if (this.fase === 'fin' && accion === 'salir') return this.terminar();
    if (this.fase !== 'elegir') return;
    const { jugador, vistaDuelo } = this.juego;
    if (accion === 'huir') return this.juego.cambiarEstado('exploracion');
    if (accion === 'tonico' && jugador.tonicos === 0) return vistaDuelo.actualizar(this.duelo, 'No te quedan tónicos.', this.fase);
    if (accion === 'disparar') {
      if (jugador.armaActual.balas === 0) return vistaDuelo.actualizar(this.duelo, '¡Sin balas! Recarga primero.', this.fase);
      this.fase = 'apuntando';
      this.mira = 0;
      this.sentido = 1;
      return vistaDuelo.actualizar(this.duelo, 'Presiona ESPACIO o Disparar cuando la mira esté en el centro.', this.fase);
    }
    this.resolver(accion, 0);
  }
  soltarGatillo() {
    const precision = 1 - Math.abs(this.mira - 0.5) * 2;
    this.efecto.jugador = 0.2;
    this.resolver('disparar', precision);
  }
  // Turno del jugador y, un momento después, turno del rival.
  resolver(accion, precision) {
    const texto = this.duelo.turnoJugador(accion, precision);
    this.fase = this.duelo.ganador ? 'fin' : 'espera';
    this.reloj = 1.1;
    this.juego.vistaDuelo.actualizar(this.duelo, texto, this.fase);
    if (this.duelo.ganador) this.cerrarResultado();
  }
  actualizar(dt) {
    this.efecto.jugador = Math.max(0, this.efecto.jugador - dt);
    this.efecto.rival = Math.max(0, this.efecto.rival - dt);
    if (this.fase === 'apuntando') {
      this.mira += this.sentido * dt * 1.3;
      if (this.mira >= 1 || this.mira <= 0) this.sentido *= -1;
      this.mira = Math.max(0, Math.min(1, this.mira));
      this.juego.vistaDuelo.moverMira(this.mira);
    }
    if (this.fase !== 'espera') return;
    this.reloj -= dt;
    if (this.reloj > 0) return;
    const texto = this.duelo.turnoRival();
    if (texto.includes('dispara') || texto.includes('te da')) this.efecto.rival = 0.2;
    this.fase = this.duelo.ganador ? 'fin' : 'elegir';
    this.juego.vistaDuelo.actualizar(this.duelo, texto, this.fase);
    if (this.duelo.ganador) this.cerrarResultado();
  }
  cerrarResultado() {
    const { jugador, mision, personajes, vistaDuelo } = this.juego;
    const rival = this.duelo.rival;
    let texto;
    if (this.duelo.ganador === 'jugador') {
      const premio = rival.premio();
      rival.derrotado = true;
      jugador.ganar(premio);
      mision.registrar(personajes.filter(p => p.derrotado).length);
      texto = '¡Venciste a ' + rival.nombre + '! Ganas $' + premio + '.';
    } else {
      jugador.pagar(Math.floor(jugador.dinero * 0.2));
      texto = 'Caíste en el duelo. Despiertas en el campamento con menos dinero.';
    }
    vistaDuelo.actualizar(this.duelo, texto, 'fin');
  }
  terminar() {
    if (this.duelo.ganador === 'rival') this.juego.volverAlCampamento();
    this.juego.cambiarEstado('exploracion');
  }
  tecla(codigo) {
    if (codigo === 'Space') this.elegir(this.fase === 'fin' ? 'salir' : 'disparar');
    const teclas = { Digit1: 'disparar', Digit2: 'apuntar', Digit3: 'cubrirse', Digit4: 'recargar', Digit5: 'tonico', Escape: 'huir' };
    if (teclas[codigo]) this.elegir(teclas[codigo]);
  }
  salir() {
    this.juego.vistaDuelo.cerrar();
    this.juego.hud.alCambiar();
    this.juego.guardado.guardar();
  }
}
