// Guarda y carga la partida en el navegador (localStorage).
class ControladorGuardado extends ControladorBase {
  guardar() {
    const { jugador, mision, personajes } = this.juego;
    const datos = {
      dinero: jugador.dinero, tonicos: jugador.tonicos, vida: jugador.vida,
      armas: jugador.armas.map(a => ({ tipo: a.tipo, niveles: a.niveles })),
      actual: jugador.armaActual.tipo,
      progreso: mision.progreso, estado: mision.estado,
      derrotados: personajes.filter(p => p.derrotado).map(p => p.nombre)
    };
    try { localStorage.setItem('fronteraRoja', JSON.stringify(datos)); } catch (e) { /* sin almacenamiento */ }
  }
  leer() {
    try { return JSON.parse(localStorage.getItem('fronteraRoja')); } catch (e) { return null; }
  }
  cargar() {
    const datos = this.leer();
    if (!datos) return false;
    const { jugador, mision, personajes } = this.juego;
    Object.assign(jugador, { dinero: datos.dinero, tonicos: datos.tonicos, vida: datos.vida || jugador.vidaMax });
    jugador.armas = datos.armas.map(a => {
      const arma = new Arma(a.tipo);
      arma.niveles = a.niveles;
      arma.recargar();
      return arma;
    });
    jugador.equipar(datos.actual);
    mision.progreso = datos.progreso;
    mision.estado = datos.estado;
    personajes.forEach(p => { if (datos.derrotados.includes(p.nombre)) p.derrotado = true; });
    return true;
  }
  borrar() {
    try { localStorage.removeItem('fronteraRoja'); } catch (e) { /* sin almacenamiento */ }
  }
}
