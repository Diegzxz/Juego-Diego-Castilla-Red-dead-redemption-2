// NPC con el que se puede hacer un duelo.
class Forajido extends NPC {
  constructor(datos) {
    super(datos);
    this.danio = datos.danio;
    this.punteria = datos.punteria;
    this.recompensa = datos.recompensa;
    this.derrotado = false;
  }
  textoAccion() {
    return 'Encarar a ' + this.nombre;
  }
  interactuar() {
    return this.derrotado ? '¿Quieres la revancha, forastero? Esta vez pago menos.' : super.interactuar();
  }
  premio() {
    return this.derrotado ? Math.round(this.recompensa * 0.3) : this.recompensa;
  }
  // Inteligencia sencilla del rival: decide qué hace en su turno.
  decidirAccion(azar) {
    const r = azar();
    if (r < 0.15) return 'cubrirse';
    if (r < 0.30) return 'apuntar';
    return 'disparar';
  }
}
