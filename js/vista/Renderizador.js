// Dibuja figuras 2D con WebGL. Todo se arma con triángulos de color.
class Renderizador {
  constructor(lienzo) {
    this.gl = lienzo.getContext('webgl');
    if (!this.gl) {
      document.body.textContent = 'Tu navegador no soporta WebGL.';
      throw new Error('Sin WebGL');
    }
    this.ancho = lienzo.width;
    this.alto = lienzo.height;
    this.datos = [];
    this.camara = { x: 0, y: 0 };
    this.cacheColor = {};
    this.prepararShaders();
  }
  prepararShaders() {
    const gl = this.gl;
    const compilar = (tipo, codigo) => {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, codigo);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl.VERTEX_SHADER,
      'attribute vec2 pos; attribute vec4 col; uniform vec2 tam; varying vec4 vcol;' +
      'void main(){ vec2 p = pos / tam * 2.0 - 1.0; gl_Position = vec4(p.x, -p.y, 0.0, 1.0); vcol = col; }'));
    gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER,
      'precision mediump float; varying vec4 vcol; void main(){ gl_FragColor = vcol; }'));
    gl.linkProgram(programa);
    gl.useProgram(programa);
    gl.uniform2f(gl.getUniformLocation(programa, 'tam'), this.ancho, this.alto);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const pos = gl.getAttribLocation(programa, 'pos'), col = gl.getAttribLocation(programa, 'col');
    gl.enableVertexAttribArray(pos);
    gl.enableVertexAttribArray(col);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(col, 4, gl.FLOAT, false, 24, 8);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }
  color(hex) {
    if (!this.cacheColor[hex]) {
      this.cacheColor[hex] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    }
    return this.cacheColor[hex];
  }
  triangulo(x1, y1, x2, y2, x3, y3, hex, alfa = 1) {
    const [r, g, b] = this.color(hex);
    const cx = this.camara.x, cy = this.camara.y;
    this.datos.push(x1 - cx, y1 - cy, r, g, b, alfa, x2 - cx, y2 - cy, r, g, b, alfa, x3 - cx, y3 - cy, r, g, b, alfa);
  }
  rect(x, y, w, h, hex, alfa = 1) {
    this.triangulo(x, y, x + w, y, x, y + h, hex, alfa);
    this.triangulo(x + w, y, x + w, y + h, x, y + h, hex, alfa);
  }
  elipse(x, y, rx, ry, hex, alfa = 1) {
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, b = (i + 1) / 16 * Math.PI * 2;
      this.triangulo(x, y, x + Math.cos(a) * rx, y + Math.sin(a) * ry,
                     x + Math.cos(b) * rx, y + Math.sin(b) * ry, hex, alfa);
    }
  }
  presentar() {
    const gl = this.gl;
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.datos), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES, 0, this.datos.length / 6);
    this.datos = [];
  }
}
