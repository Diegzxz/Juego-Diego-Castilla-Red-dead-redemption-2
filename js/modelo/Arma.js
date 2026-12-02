// Arma con tres atributos que se pueden mejorar hasta nivel 3.
class Arma {
  constructor(tipo) {
    const base = Arma.CATALOGO[tipo];
    this.tipo = tipo;
    this.nombre = base.nombre;
    this.niveles = { danio: 0, precision: 0, tambor: 0 };
    this.balas = this.capacidad();
  }
  danio() { return Arma.CATALOGO[this.tipo].danio + 4 * this.niveles.danio; }
  precision() { return Arma.CATALOGO[this.tipo].precision + 0.05 * this.niveles.precision; }
  capacidad() { return Arma.CATALOGO[this.tipo].tambor + this.niveles.tambor; }
  puedeMejorar(atributo) { return this.niveles[atributo] < 3; }
  costoMejora(atributo) { return 50 * (this.niveles[atributo] + 1); }
  mejorar(atributo) {
    this.niveles[atributo]++;
    if (atributo === 'tambor') this.balas = this.capacidad();
  }
  disparar() {
    if (this.balas === 0) return false;
    this.balas--;
    return true;
  }
  recargar() { this.balas = this.capacidad(); }
}
Arma.CATALOGO = {
  revolver: { nombre: 'Revólver', danio: 18, precision: 0.75, tambor: 6, precio: 0 },
  escopeta: { nombre: 'Escopeta', danio: 32, precision: 0.62, tambor: 2, precio: 180 },
  rifle:    { nombre: 'Rifle',    danio: 28, precision: 0.85, tambor: 4, precio: 300 }
};
