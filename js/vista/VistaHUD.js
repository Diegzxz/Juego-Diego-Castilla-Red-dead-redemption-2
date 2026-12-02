// Información en pantalla. Implementa la interfaz Observador (patrón OBSERVER).
class VistaHUD {
  constructor() {
    Interfaz.verificar(this, Observador);
    this.caja = document.getElementById('hud');
    this.temporizador = null;
  }
  conectar(jugador, caballo, mision) {
    this.jugador = jugador;
    this.mision = mision;
    jugador.suscribir(this);
    this.alCambiar();
  }
  // El jugador llama a este método cada vez que cambia.
  alCambiar() {
    if (!this.jugador) return;
    const j = this.jugador;
    document.getElementById('dinero').textContent = '$' + j.dinero;
    document.getElementById('vida').style.width = (j.vida / j.vidaMax * 100) + '%';
    document.getElementById('arma').textContent = j.armaActual.nombre;
    document.getElementById('tonicos').textContent = j.tonicos;
    document.getElementById('mision').textContent = this.mision.resumen();
  }
  energia(valor) { document.getElementById('energia').style.width = valor + '%'; }
  mostrar() { this.visible(true); this.alCambiar(); }
  visible(si) { this.caja.hidden = !si; }
  mostrarAviso(texto) {
    const aviso = document.getElementById('aviso');
    aviso.hidden = !texto;
    aviso.textContent = texto ? 'E · ' + texto : '';
  }
  mensaje(texto) {
    const caja = document.getElementById('mensaje');
    caja.textContent = texto;
    caja.hidden = false;
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => caja.hidden = true, 3500);
  }
}
