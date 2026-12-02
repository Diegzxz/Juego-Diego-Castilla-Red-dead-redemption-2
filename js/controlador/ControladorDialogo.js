// Caso de uso 3: Interactuar con NPCs.
class ControladorDialogo extends ControladorBase {
  entrar(npc) {
    this.npc = npc;
    this.mostrar(npc.interactuar());
  }
  mostrar(texto) {
    this.juego.panel.dialogo(this.npc.nombre, texto, this.opciones());
  }
  opciones() {
    const { jugador, mision } = this.juego;
    const npc = this.npc;
    const lista = [];
    if (npc.rol === 'sheriff') {
      if (mision.estado === 'sin_aceptar') lista.push({ texto: 'Aceptar el encargo', accion: () => {
        mision.aceptar();
        this.guardarYMostrar('Tuerto ronda al sur, la Víbora cruzando el puente y el Coyote en el cañón del noreste.');
      }});
      if (mision.estado === 'activa' && mision.completa()) lista.push({ texto: 'Cobrar $' + mision.recompensa, accion: () => {
        jugador.ganar(mision.cobrar());
        this.guardarYMostrar('El pueblo está en paz gracias a ti. ¡Eres una leyenda, forastero!');
      }});
    }
    if (npc.rol === 'armero') lista.push({ texto: 'Ver armas y mejoras', accion: () => this.juego.cambiarEstado('tienda') });
    if (npc.rol === 'cantinera') {
      lista.push({ texto: 'Comprar tónico ($25)', accion: () =>
        this.guardarYMostrar(jugador.comprarTonico(25) ? 'Aquí tienes. Úsalo en los duelos.' : 'Sin dinero no hay tónico.') });
      lista.push({ texto: 'Plato de estofado ($10)', accion: () => {
        if (!jugador.pagar(10)) return this.mostrar('Vuelve cuando tengas diez dólares.');
        jugador.curar(jugador.vidaMax);
        this.guardarYMostrar('Como nuevo. Tu vida está completa.');
      }});
    }
    if (npc instanceof Forajido) lista.push({ texto: '¡Duelo! (premio $' + npc.premio() + ')',
      accion: () => this.juego.cambiarEstado('duelo', npc) });
    lista.push({ texto: 'Adiós', accion: () => this.juego.cambiarEstado('exploracion') });
    return lista;
  }
  guardarYMostrar(texto) {
    this.juego.guardado.guardar();
    this.juego.hud.alCambiar();
    this.mostrar(texto);
  }
  tecla(codigo) {
    if (codigo === 'Escape') this.juego.cambiarEstado('exploracion');
    else this.juego.panel.elegirConTecla(codigo);
  }
  salir() { this.juego.panel.cerrar(); }
}
