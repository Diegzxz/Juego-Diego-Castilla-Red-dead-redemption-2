// Controlador principal: crea modelo y vistas, y cambia de estado (patrón STATE).
class ControladorJuego {
  constructor() {
    const lienzo = document.getElementById('lienzo');
    this.render = new Renderizador(lienzo);
    this.panel = new VistaPanel();
    this.hud = new VistaHUD();
    this.vistaDuelo = new VistaDuelo(this.render);
    this.crearMundo();
    this.vistaMundo = new VistaMundo(this.render);
    this.entrada = new ControladorEntrada(this);
    this.guardado = new ControladorGuardado(this);
    this.caballos = new ControladorCaballo(this);
    this.estados = {
      exploracion: new ControladorExploracion(this),
      dialogo: new ControladorDialogo(this),
      duelo: new ControladorDuelo(this),
      tienda: new ControladorTienda(this)
    };
    this.estado = null; // null mientras está la portada
    this.tiempo = 0;
  }
  crearMundo() {
    this.mapa = new Mapa();
    this.jugador = new Jugador(14 * 48 + 48, 15 * 48);
    this.caballo = new Caballo('Relámpago', 8 * 48, 16 * 48 + 20);
    this.personajes = FabricaPersonajes.crearTodos();
    this.mision = new Mision(this.personajes.filter(p => p instanceof Forajido).length);
    this.hud.conectar(this.jugador, this.caballo, this.mision);
  }
  iniciar() {
    this.panel.portada(!!this.guardado.leer(),
      () => { this.guardado.borrar(); this.empezar(); },
      () => { this.guardado.cargar(); this.empezar(); });
    let anterior = performance.now();
    const ciclo = ahora => {
      const dt = Math.min((ahora - anterior) / 1000, 0.05);
      anterior = ahora;
      this.cuadro(dt);
      requestAnimationFrame(ciclo);
    };
    requestAnimationFrame(ciclo);
  }
  empezar() {
    this.panel.cerrar();
    this.hud.mostrar();
    this.cambiarEstado('exploracion');
    this.hud.mensaje('Bienvenido a Valle Seco. Busca al Sheriff.');
  }
  cambiarEstado(nombre, datos) {
    if (this.estado) this.estado.salir();
    this.estado = this.estados[nombre];
    this.nombreEstado = nombre;
    this.entrada.teclas.clear();
    this.hud.visible(nombre !== 'duelo');
    this.estado.entrar(datos);
  }
  volverAlCampamento() {
    this.jugador.x = 20 * 48 + 24;
    this.jugador.y = 21 * 48 + 24;
    this.jugador.montado = false;
    this.caballo.x = this.jugador.x + 60;
    this.caballo.y = this.jugador.y;
    this.jugador.curar(this.jugador.vidaMax);
  }
  tecla(codigo) {
    if (this.estado) this.estado.tecla(codigo);
  }
  cuadro(dt) {
    this.tiempo += dt;
    if (this.estado) this.estado.actualizar(dt);
    if (this.nombreEstado === 'duelo') {
      this.vistaMundo.ocultarRotulos();
      this.vistaDuelo.dibujar(this.estado.duelo, this.estado.efecto, this.tiempo);
    } else {
      this.vistaMundo.dibujar(this, this.tiempo);
      this.hud.energia(this.caballo.energia);
    }
  }
}
