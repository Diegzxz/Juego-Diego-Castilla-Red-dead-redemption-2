// Reglas de un duelo por turnos entre el jugador y un forajido.
class Duelo {
  constructor(jugador, rival, azar = Math.random) {
    this.jugador = jugador;
    this.rival = rival;
    this.azar = azar;
    this.cubierto = { jugador: false, rival: false };
    this.apuntando = { jugador: false, rival: false };
    this.ganador = null; // 'jugador' o 'rival'
    rival.vida = rival.vidaMax;
    jugador.armas.forEach(a => a.recargar());
  }
  // precisionTiro: 0 a 1, qué tan cerca del centro se detuvo la mira.
  turnoJugador(accion, precisionTiro = 0) {
    const arma = this.jugador.armaActual;
    this.cubierto.jugador = false;
    if (accion === 'disparar') {
      if (!arma.disparar()) return 'Clic... no quedan balas.';
      let prob = arma.precision() * (0.4 + 0.6 * precisionTiro);
      if (this.apuntando.jugador) prob += 0.25;
      this.apuntando.jugador = false;
      if (this.azar() > Math.min(prob, 0.97)) return '¡Fallaste el disparo!';
      let danio = arma.danio();
      const critico = precisionTiro > 0.9;
      if (critico) danio = Math.round(danio * 1.5);
      if (this.cubierto.rival) danio = Math.round(danio * 0.35);
      this.rival.recibirDanio(danio);
      if (!this.rival.estaVivo()) this.ganador = 'jugador';
      return (critico ? '¡Tiro perfecto! ' : '¡Acertaste! ') + danio + ' de daño.';
    }
    if (accion === 'apuntar') { this.apuntando.jugador = true; return 'Contienes la respiración... tu próximo tiro será mejor.'; }
    if (accion === 'cubrirse') { this.cubierto.jugador = true; return 'Te cubres detrás de un barril.'; }
    if (accion === 'recargar') { arma.recargar(); return 'Recargas tu ' + arma.nombre + '.'; }
    if (accion === 'tonico') { this.jugador.usarTonico(); return 'Bebes un tónico y recuperas vida.'; }
    return '';
  }
  turnoRival() {
    const r = this.rival;
    const accion = r.decidirAccion(this.azar);
    this.cubierto.rival = false;
    if (accion === 'cubrirse') { this.cubierto.rival = true; return r.nombre + ' se cubre.'; }
    if (accion === 'apuntar') { this.apuntando.rival = true; return r.nombre + ' te está apuntando...'; }
    const prob = r.punteria + (this.apuntando.rival ? 0.2 : 0);
    this.apuntando.rival = false;
    if (this.azar() > prob) return r.nombre + ' dispara y falla.';
    const danio = Math.round(r.danio * (this.cubierto.jugador ? 0.35 : 1));
    this.jugador.recibirDanio(danio);
    if (!this.jugador.estaVivo()) this.ganador = 'rival';
    return r.nombre + ' te da: ' + danio + ' de daño.';
  }
}
