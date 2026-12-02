// El encargo del sheriff: acabar con la banda.
class Mision {
  constructor(total) {
    this.titulo = 'La banda del Coyote';
    this.total = total;
    this.progreso = 0;
    this.estado = 'sin_aceptar'; // sin_aceptar, activa, cobrada
    this.recompensa = 200;
  }
  aceptar() { if (this.estado === 'sin_aceptar') this.estado = 'activa'; }
  registrar(derrotados) { this.progreso = Math.min(this.total, derrotados); }
  completa() { return this.progreso >= this.total; }
  cobrar() {
    if (this.estado !== 'activa' || !this.completa()) return 0;
    this.estado = 'cobrada';
    return this.recompensa;
  }
  resumen() {
    if (this.estado === 'sin_aceptar') return 'Visita al Sheriff';
    if (this.estado === 'cobrada') return 'Misión cumplida';
    return this.completa() ? 'Cobra la recompensa' : 'Forajidos: ' + this.progreso + '/' + this.total;
  }
}
