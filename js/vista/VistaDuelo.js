// Pantalla de duelo: atardecer, los dos vaqueros y los botones.
class VistaDuelo {
  constructor(render) {
    this.r = render;
    this.figuras = new VistaMundo(render);
    this.caja = document.getElementById('duelo');
  }
  abrir(duelo, alElegir) {
    this.caja.hidden = false;
    this.caja.querySelectorAll('button').forEach(b => {
      b.onclick = () => { b.blur(); alElegir(b.dataset.accion); };
    });
  }
  actualizar(duelo, mensaje, fase) {
    const j = duelo.jugador, rival = duelo.rival, arma = j.armaActual;
    const poner = (id, texto) => document.getElementById(id).textContent = texto;
    poner('nombreJugador', j.nombre + ' · ' + arma.nombre + ' ' + arma.balas + '/' + arma.capacidad());
    poner('nombreRival', rival.nombre);
    poner('vidaJugadorTxt', j.vida + ' / ' + j.vidaMax);
    poner('vidaRivalTxt', rival.vida + ' / ' + rival.vidaMax);
    document.getElementById('vidaJugador').style.width = (j.vida / j.vidaMax * 100) + '%';
    document.getElementById('vidaRival').style.width = (rival.vida / rival.vidaMax * 100) + '%';
    poner('mensajeDuelo', mensaje);
    poner('cuantosTonicos', j.tonicos);
    this.caja.querySelectorAll('button').forEach(b => {
      const accion = b.dataset.accion;
      b.hidden = (accion === 'salir') !== (fase === 'fin');
      b.disabled = fase === 'espera' || (fase === 'apuntando' && accion !== 'disparar');
    });
    document.getElementById('barraMira').style.visibility = fase === 'apuntando' ? 'visible' : 'hidden';
  }
  moverMira(valor) {
    document.getElementById('mira').style.left = (valor * 100) + '%';
  }
  dibujar(duelo, efecto, t) {
    const r = this.r;
    r.camara.x = 0;
    r.camara.y = 0;
    const cielo = ['#4b2340', '#7c2f43', '#b0453a', '#d96a32', '#ee9538', '#f6bd55'];
    cielo.forEach((c, i) => r.rect(0, i * 55, r.ancho, 56, c));
    r.elipse(480, 270, 90, 90, '#ffe39a');
    const mesa = (x, w, h) => {
      r.rect(x, 330 - h, w, h, '#6b2b2b');
      r.triangulo(x - 50, 330, x, 330 - h, x, 330, '#6b2b2b');
      r.triangulo(x + w, 330 - h, x + w + 50, 330, x + w, 330, '#6b2b2b');
    };
    mesa(60, 130, 110); mesa(700, 80, 150); mesa(840, 100, 80);
    r.rect(0, 330, r.ancho, 210, '#a9653a');
    r.rect(0, 330, r.ancho, 6, '#7c4526');
    const rodante = (t * 60) % 1100 - 60;                // planta rodadora
    r.elipse(rodante, 350 - Math.abs(Math.sin(t * 4)) * 12, 13, 13, '#6e4a24', 0.9);
    const escala = 2.6;
    this.figuras.vaquero(230, 390, duelo.jugador.colores, 1, 0, false, false, escala);
    this.figuras.vaquero(730, 390, duelo.rival.colores, -1, 0, !duelo.rival.estaVivo(), false, escala);
    const fogonazo = x => { r.elipse(x, 332, 22, 10, '#ffd24a'); r.elipse(x, 332, 10, 5, '#ffffff'); };
    if (efecto.jugador > 0) fogonazo(285);
    if (efecto.rival > 0) fogonazo(675);
    if (duelo.cubierto.jugador) r.rect(262, 326, 44, 66, '#8a5428');
    if (duelo.cubierto.rival) r.rect(654, 326, 44, 66, '#8a5428');
    r.presentar();
  }
  cerrar() { this.caja.hidden = true; }
}
