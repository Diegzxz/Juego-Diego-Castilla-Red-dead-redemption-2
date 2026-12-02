// Lee el teclado y avisa al controlador del juego.
class ControladorEntrada extends ControladorBase {
  constructor(juego) {
    super(juego);
    this.teclas = new Set();
    window.addEventListener('keydown', e => {
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
      this.teclas.add(e.code);
      if (!e.repeat) this.juego.tecla(e.code);
    });
    window.addEventListener('keyup', e => this.teclas.delete(e.code));
    window.addEventListener('blur', () => this.teclas.clear());
  }
  presionada(...codigos) {
    return codigos.some(c => this.teclas.has(c));
  }
}
