// Patrón FACTORY: el único lugar donde se decide qué clase de personaje crear.
class FabricaPersonajes {
  static crear(tipo) {
    const datos = FabricaPersonajes.CATALOGO[tipo];
    if (!datos) throw new Error('Personaje desconocido: ' + tipo);
    const casilla = n => n * 48 + 24;
    const copia = { ...datos, x: casilla(datos.col), y: casilla(datos.fila) };
    return datos.rol === 'forajido' ? new Forajido(copia) : new NPC(copia);
  }
  static crearTodos() {
    return Object.keys(FabricaPersonajes.CATALOGO).map(t => FabricaPersonajes.crear(t));
  }
}
FabricaPersonajes.CATALOGO = {
  sheriff: { nombre: 'Sheriff Morales', rol: 'sheriff', col: 7, fila: 11,
    colores: { camisa: '#3b4a6b', sombrero: '#c9a25a' },
    frases: ['Forastero, una banda tiene al pueblo en vilo. ¿Me ayudas?'] },
  armero: { nombre: 'Don Eusebio, armero', rol: 'armero', col: 19, fila: 11,
    colores: { camisa: '#4f5d3a', sombrero: '#5a3b22' },
    frases: ['Un buen hierro bien ajustado salva vidas.'] },
  cantinera: { nombre: 'Rosa, la cantinera', rol: 'cantinera', col: 12, fila: 11,
    colores: { camisa: '#a83f5b', sombrero: '#3d1f14' },
    frases: ['Bienvenido al saloon. ¿Qué te sirvo?'] },
  viejo: { nombre: 'Viejo Jacinto', rol: 'viejo', col: 19, fila: 19,
    colores: { camisa: '#8c7b62', sombrero: '#6e6a60' },
    frases: ['Con H le silbas a tu caballo. Mantén SHIFT para galopar.',
             'En un duelo, detén la mira justo en el centro: tiro perfecto.',
             'Cubrirse reduce mucho el daño. No todo es disparar.',
             'Al Coyote no lo enfrentes sin mejorar tus armas.'] },
  tuerto: { nombre: 'Tuerto Salazar', rol: 'forajido', col: 15, fila: 23, vida: 70, danio: 12, punteria: 0.55,
    recompensa: 80, colores: { camisa: '#4a4038', sombrero: '#17120d' },
    frases: ['Este camino es mío. Paga... o desenfunda.'] },
  vibora: { nombre: 'La Víbora Rojas', rol: 'forajido', col: 33, fila: 13, vida: 100, danio: 17, punteria: 0.65,
    recompensa: 140, colores: { camisa: '#2f5d4a', sombrero: '#20160f' },
    frases: ['Cruzaste el puente equivocado, vaquero.'] },
  coyote: { nombre: 'El Coyote Vega', rol: 'forajido', col: 35, fila: 4, vida: 150, danio: 24, punteria: 0.72,
    recompensa: 250, colores: { camisa: '#1d1b1b', sombrero: '#6b1d16' },
    frases: ['Nadie sale vivo de mi cañón. ¿Quieres intentarlo?'] }
};
