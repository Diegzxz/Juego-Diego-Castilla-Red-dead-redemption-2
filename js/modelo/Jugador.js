// El vaquero que controla la persona: dinero, tónicos, armas y caballo.
class Jugador extends Personaje {
  constructor(x, y) {
    super('Forastero', x, y, 100, { camisa: '#7a2e22', sombrero: '#2b1a10' });
    this.dinero = 40;
    this.tonicos = 2;
    this.armas = [new Arma('revolver')];
    this.armaActual = this.armas[0];
    this.montado = false;
    this.direccion = 1;   // 1 derecha, -1 izquierda
    this.paso = 0;        // para animar al caminar
  }
  ganar(monto) {
    this.dinero += monto;
    this.notificar();
  }
  pagar(monto) {
    if (this.dinero < monto) return false;
    this.dinero -= monto;
    this.notificar();
    return true;
  }
  tiene(tipo) {
    return this.armas.find(a => a.tipo === tipo);
  }
  equipar(tipo) {
    const arma = this.tiene(tipo);
    if (arma) this.armaActual = arma;
    this.notificar();
  }
  comprarArma(tipo) {
    if (this.tiene(tipo) || !this.pagar(Arma.CATALOGO[tipo].precio)) return false;
    this.armas.push(new Arma(tipo));
    this.equipar(tipo);
    return true;
  }
  mejorarArma(atributo) {
    const arma = this.armaActual;
    if (!arma.puedeMejorar(atributo) || !this.pagar(arma.costoMejora(atributo))) return false;
    arma.mejorar(atributo);
    this.notificar();
    return true;
  }
  comprarTonico(precio) {
    if (!this.pagar(precio)) return false;
    this.tonicos++;
    this.notificar();
    return true;
  }
  usarTonico() {
    if (this.tonicos === 0) return false;
    this.tonicos--;
    this.curar(45);
    return true;
  }
}
