// Caso de uso 5: Mejorar armas (comprar, equipar y mejorar).
class ControladorTienda extends ControladorBase {
  entrar() { this.mostrar('Elige con calma, vaquero.'); }
  mostrar(mensaje) {
    const jugador = this.juego.jugador;
    const arma = jugador.armaActual;
    const armas = Object.entries(Arma.CATALOGO).map(([tipo, datos]) => {
      const propia = jugador.tiene(tipo);
      return {
        texto: datos.nombre + (propia ? (propia === arma ? ' (en uso)' : ' (equipar)') : ' · $' + datos.precio),
        accion: () => {
          if (propia) { jugador.equipar(tipo); this.cerrarTrato('Equipaste: ' + datos.nombre); }
          else this.cerrarTrato(jugador.comprarArma(tipo) ? '¡Buena compra!' : 'No te alcanza el dinero.');
        }
      };
    });
    const nombres = { danio: 'Daño', precision: 'Precisión', tambor: 'Tambor' };
    const mejoras = Object.entries(nombres).map(([atributo, nombre]) => ({
      texto: nombre + ' nivel ' + arma.niveles[atributo] + '/3' +
             (arma.puedeMejorar(atributo) ? ' · $' + arma.costoMejora(atributo) : ' · máximo'),
      accion: () => this.cerrarTrato(jugador.mejorarArma(atributo) ? 'Mejora instalada.' : 'No se puede: revisa dinero o nivel.')
    }));
    const ficha = arma.nombre + ' — daño ' + arma.danio() + ', precisión ' +
                  Math.round(arma.precision() * 100) + '%, balas ' + arma.capacidad();
    this.juego.panel.tienda(mensaje, ficha, jugador.dinero, armas, mejoras,
      () => this.juego.cambiarEstado('exploracion'));
  }
  cerrarTrato(mensaje) {
    this.juego.guardado.guardar();
    this.mostrar(mensaje);
  }
  tecla(codigo) { if (codigo === 'Escape') this.juego.cambiarEstado('exploracion'); }
  salir() { this.juego.panel.cerrar(); }
}
