FRONTERA ROJA
Proyecto final - Juego 2D del oeste inspirado en Red Dead Redemption 2.
Proyecto académico sin fines comerciales. No usa imágenes, audio ni código
del juego original: todos los gráficos se dibujan con código propio.

ENLACES  (completar antes de entregar)
ENLACES
  Repositorio GitHub : https://github.com/Diegzxz/Juego-Diego-Castilla-Red-dead-redemption-2
  Juego desplegado   : https://diegzxz.github.io/Juego-Diego-Castilla-Red-dead-redemption-2/

CÓMO EJECUTARLO
  Abrir index.html en un navegador con WebGL (Chrome, Edge o Firefox).
  No requiere instalación. Sin internet solo cambia el tipo de letra.

CONTROLES
  WASD / flechas : moverse        E : hablar, montar o bajarse
  H : silbar al caballo           SHIFT : galopar
  1-5 : opciones                  ESPACIO : disparar en el duelo
  ESC : cerrar o huir

OBJETIVO
  Aceptar el encargo del Sheriff, vencer a los 3 forajidos y cobrar la recompensa.

TECNOLOGÍA
  JavaScript orientado a objetos, WebGL (gráficos), HTML y CSS (interfaz).

ARQUITECTURA MVC (una clase por archivo)
  js/modelo      : datos y reglas del juego (10 clases)
  js/vista       : lo que se ve en pantalla (5 clases)
  js/controlador : entrada del usuario y flujo (10 clases)
  js/interfaces  : interfaces
  js/main.js     : punto de arranque

PATRONES DE DISEÑO
  1. State    : ControladorJuego cambia entre ControladorExploracion,
                ControladorDialogo, ControladorDuelo y ControladorTienda.
  2. Observer : Entidad avisa los cambios; VistaHUD observa al Jugador.
  3. Factory  : FabricaPersonajes decide si crea un NPC o un Forajido.

CLASES ABSTRACTAS
  Entidad, Personaje, ControladorBase

INTERFACES
  Interactuable (la cumplen NPC y Caballo; Forajido la hereda de NPC)
  Observador    (la cumple VistaHUD)
  Nota: JavaScript no tiene "abstract" ni "interface". Las clases abstractas
  impiden crear objetos con new.target y las interfaces se verifican con la
  clase Interfaz (js/interfaces/Interfaz.js).

CASOS DE USO Y SU CONTROLADOR
  CU1 Explorar el mundo     -> ControladorExploracion
  CU2 Cabalgar              -> ControladorCaballo
  CU3 Interactuar con NPC   -> ControladorDialogo
  CU4 Batirse en duelo      -> ControladorDuelo
  CU5 Mejorar armas         -> ControladorTienda

DIAGRAMAS
  Carpeta diagramas/ (PNG y SVG).
