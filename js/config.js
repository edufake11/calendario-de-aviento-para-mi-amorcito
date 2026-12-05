/* ==========================================================================
   CALENDARIO DE ADVIENTO PARA ADRIANA · CONFIGURACIÓN
   --------------------------------------------------------------------------
   Todo lo que se puede personalizar está en este archivo.

   ► ANTES DE COMPARTIRLO CON ADRIANA cambia  produccion: false  →  true
     Así se desactiva por completo el modo de pruebas (#probar).

   Nota: GitHub Pages es un alojamiento estático. Cualquiera que sepa
   inspeccionar la página puede leer este archivo. El bloqueo de puertas
   es parte de la experiencia, no una medida de seguridad.
   ========================================================================== */

window.CALENDARIO = {
  produccion: true,


  para: "Adriana",
  de: "Jhoncena",
  anio: 2026,
  zonaHoraria: "America/Lima",   // las puertas se abren a las 00:00 de Lima
  firma: "Te amo",

  titulo: "Feliz Navidad, mi amor",
  subtitulo: "He guardado un poquito de nosotros detrás de cada puerta.",

  intro: {
    frase: "Durante 24 noches, una puerta se abrirá solo para ti.",
    fraseNavidad: "Ya es Navidad. Todo lo que abriste en diciembre sigue aquí, esperándote."
  },

  /* Mensajes al volver a la página (se elige uno al azar). */
  regresos: [
    "Volviste. Me encanta que vuelvas.",
    "Hola de nuevo, mi amor. Mañana a las 00:00 hay otra puerta.",
    "Cada vez que entras, este calendario se pone feliz. Yo también.",
    "Aquí sigue tu universo, guardadito para ti."
  ],

  /* ------------------------------------------------------------------------
     NUESTRA CANCIÓN · «Tú y yo» — La Misma Gente
     Sube tu archivo autorizado como  audio/tu-y-yo.mp3  (o cambia la ruta).
     Mientras el archivo no exista, suena la caja de música navideña y el
     reproductor de la canción no se muestra.
     enlaceOficial: opcional, un enlace oficial (Spotify, YouTube del canal
     oficial…) que aparece como «Escúchala en…» si el archivo no está.
     ------------------------------------------------------------------------ */
  cancion: {
    archivo: "audio/tu-y-yo.mp3",
    titulo: "Tú y yo",
    artista: "La Misma Gente",
    etiqueta: "Nuestra canción",
    frase: "Entre tantas canciones en el mundo, esta siempre será la nuestra.",
    enlaceOficial: "",
    textoEnlace: "Escúchala en su versión oficial"
  },

  final: {
    entrada: "La última puerta",
    despedida: "Feliz Navidad, Adriana",
    cierre: "Te amo muchoo, mi amorcito.",
    dedicatoria: "24 días, 24 sorpresas y una sola persona a quien dedicarle todas. Gracias por ser parte de mi historia, Adriana. Que nunca deje de sonar nuestra canción. Feliz Navidad, mi amor.",

    /* Sincronización con la canción (en segundos).
       inicioCancion: segundo de «Tú y yo» donde empieza el final.
       marcasFotos: en qué segundo (contado desde inicioCancion) aparece cada
       foto. Escucha la canción y anota los golpes o el coro que te gusten.
       Si la dejas vacía, sale una foto cada 2,8 segundos.
       Los demás momentos se cuentan desde la última foto.

       Ya sincronizado con «Tú y yo» (90 BPM, un compás = 2,667 s):
       una foto cada 2 compases desde los 5,3 s; el corazón se forma a los
       72 s, cuando entra el coro; la carta a los 77 s; «Feliz Navidad» y los
       fuegos artificiales a los 85 s, en el momento más alto de la canción;
       y la dedicatoria a los 93 s. */
    inicioCancion: 0,
    marcasFotos: [5.33, 10.67, 16, 21.33, 26.67, 32, 37.33, 42.67, 48, 53.33, 58.67, 64, 69.33],
    momentos: { corazon: 2.67, carta: 8, despedida: 16, dedicatoria: 24 }
  },

  /* ------------------------------------------------------------------------
     NUESTRO ANIVERSARIO · 16 de diciembre (puerta con  aniversario: true)
     Se abre como una experiencia propia: contador, película de fotos con
     «Tú y yo», joyero con la pulsera y la carta del día 16.
     inicioCancion: segundo de la canción donde empieza (64 s = justo antes
     del coro; las fotos entran con el coro, una por compás).
     ------------------------------------------------------------------------ */
  aniversario: {
    desde: "16.12.2024",
    hasta: "16.12.2026",
    dias: 730,
    textoDias: "días juntos",
    regalo: "Tu pulsera",
    inicioCancion: 64,
    inicioFotos: 8,        // segundos desde el inicio (= 72 s de la canción, entra el coro)
    fotoCada: 2.667,       // un compás de «Tú y yo»
    /* Videoclip: estas fotos son solo del día 16. Se barajan cada vez y salen
       todas, sin repetirse, en escenas de 1, 2 o 3 fotos al compás. */
    carpeta: "fotos/dia-16/aniversario/",
    fotos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg", "19.jpg", "20.jpg", "21.jpg", "22.jpg", "23.jpg", "24.jpg", "25.jpg", "26.jpg", "27.jpg", "28.jpg", "29.jpg"]
  },

  /* ------------------------------------------------------------------------
     LAS 24 SORPRESAS
     tipo: "carta" | "vale" | "regalo" | "rompecabezas" | "memoria"
           | "constelacion" | "final"
     Plantillas listas para usar (ver al final del archivo):
           "galeria" | "pregunta" | "audio" | "video" | "playlist"
     ------------------------------------------------------------------------ */
  sorpresas: [
    { tipo: "regalo", foto: "fotos/dia-01/foto.jpg", titulo: "Empieza la cuenta regresiva", texto: "Durante 24 días vas a encontrar aquí un poquito de nosotros.\nY para empezar con alegría: el slime de torta de cumpleaños que querías.\nVuelve cada noche a las 00:00: siempre habrá algo esperándote." },
    { tipo: "regalo", titulo: "Un poquito de verano", texto: "Cabe en tu mano y guarda un brillito de sol.\nAunque tu mejor brillo es cuando sonríes." },
    { tipo: "carta", foto: "fotos/dia-03/foto.jpg", titulo: "Mira esa carita", texto: "Si alguna vez no sabes cuánto te amo, piensa en cómo nos mira Moca.\nAsí, pero más." },
    { tipo: "regalo", titulo: "Una noche y un secreto dulce", texto: "Tu regalo de hoy tiene nombre de canción, como la nuestra.\nY además, aquí abajo te espera un vale para una noche especial.",
      cupon: { titulo: "Vale por una salida a ver las luces", texto: "Una noche para salir juntos a ver las luces de Navidad.\nTú dices a dónde, y el chocolate caliente va por mi cuenta." } },
    { tipo: "rompecabezas", foto: "fotos/dia-05/foto.jpg", titulo: "Nuestras fotos de la compu", texto: "Cualquier lugar se vuelve bonito si estás tú.\nHasta una computadora de la universidad." },
    { tipo: "regalo", titulo: "Un día con todo lo que tú elijas", texto: "Hoy tienes dos sorpresas.\nUna para disfrutar solo los dos: ya veremos quién se pone más rojo.\nY otra para usar el día que quieras: tu vale está aquí abajo.",
      cupon: { titulo: "Vale por un día con todo lo que tú elijas", texto: "Desayuno, plan, comida, peli y postre.\nTodo el día decides tú y yo solo digo que sí." } },
    { tipo: "carta", foto: "fotos/dia-07/foto.jpg", titulo: "Nuestro viaje", texto: "Uno de mis recuerdos favoritos.\nQuiero muchos viajes más contigo." },
    { tipo: "regalo", titulo: "El que querías para tu cumple", texto: "Sé que lo querías para tu cumpleaños y no pude dártelo.\nTarde, pero llegó: ahora sí es tuyo." },
    { tipo: "regalo", foto: "fotos/dia-09/foto.jpg", titulo: "Prueba de que estamos igual de locos", texto: "Por eso nos entendemos tan bien.\nHoy alguien pequeñito y suavecito, con disfraz de osito, quiere acompañarte a donde vayas.\nNo cambies nunca." },
    { tipo: "regalo", titulo: "Un secreto para tu espejo", texto: "Es pequeñito y te va a acompañar en tus mañanas frente al espejo.\nAunque sin nada ya eres la más bonita." },
    { tipo: "carta", foto: "fotos/dia-11/foto.jpg", titulo: "Esa laguna en Huaraz", texto: "Hacía frío, había viento y estaba nublado.\nY yo estaba feliz porque estaba contigo." },
    { tipo: "regalo", titulo: "Alguien quiere conocerte", texto: "Es amarillo, un poco travieso y no viene solo.\nPara que lo abraces cuando yo no esté." },
    { tipo: "carta", foto: "fotos/dia-13/foto.jpg", titulo: "Tu cara de «ya vámonos»", texto: "Hasta enojada eres la más bonita.\nGracias por aguantarme las fotos." },
    { tipo: "regalo", titulo: "Algo que nunca se marchita", texto: "Para que tu cuarto tenga un poquito de primavera todo el año.\nComo lo que siento por ti." },
    { tipo: "carta", foto: "fotos/dia-15/foto.jpg", titulo: "Mis dos dormilonas", texto: "Tú y Moca, juntitas en el sillón.\nUna de mis fotos favoritas: me da mucha ternura verlas así." },
    { tipo: "regalo", aniversario: true, etiqueta: "Nuestro aniversario", titulo: "Feliz aniversario, mi amor", texto: "Hoy cumplimos 2 años juntos.\n730 días eligiéndote, y te volvería a elegir todos.\nEsta pulsera tiene un corazón para que lleves el mío siempre contigo.\nTe amo." },
    { tipo: "memoria", fotos: ["fotos/dia-01/mini.jpg", "fotos/dia-03/mini.jpg", "fotos/dia-05/mini.jpg", "fotos/dia-07/mini.jpg", "fotos/dia-11/mini.jpg", "fotos/dia-15/mini.jpg"], foto: "fotos/dia-17/foto.jpg", titulo: "Mitad del camino y un poquito más", texto: "Ya van diecisiete puertas.\nQuedan siete sorpresas y muchas ganas de verte." },
    { tipo: "regalo", titulo: "Algo para llevar contigo", texto: "Es pequeñito y puede ir contigo a donde vayas.\nAsí me llevas a todos lados." },
    { tipo: "constelacion", foto: "fotos/dia-19/foto.jpg", titulo: "Lo que más espero", texto: "Pasar estas fiestas contigo.\nLo demás es decoración." },
    { tipo: "regalo", titulo: "Porque sí", texto: "Porque mereces algo bonito aunque no haya un motivo.\nY hoy el motivo es que te amo." },
    { tipo: "carta", foto: "fotos/dia-21/foto.jpg", titulo: "Moca también lo sabe", texto: "Que en brazos de quien te ama se duerme mejor.\nHoy es el día más largo del año, y aun así contigo se me pasa volando." },
    { tipo: "regalo", titulo: "Para que te rías cada noche", texto: "Tiene una foto tuya, de las graciosas 😜\nCada vez que lo uses te vas a reír y te vas a acordar de mí." },
    { tipo: "carta", foto: "fotos/dia-23/foto.jpg", titulo: "Casi", texto: "Mañana es Nochebuena.\nGracias por este año, por tu paciencia, por tu risa y por todas nuestras fotos borrosas." },
    { tipo: "final", regalo: true, foto: "fotos/dia-24/foto.jpg", titulo: "Feliz Navidad, mi amor", texto: "Esa noche en el Puente de los Suspiros pensé que no quería estar en ningún otro lugar.\nTu último regalo brilla, y es para que me lleves siempre contigo.\nTe amo muchoo, mi amorcito." }
  ]
};

/* --------------------------------------------------------------------------
   PLANTILLAS (cópialas dentro de "sorpresas" en lugar de un día).
   Rellena los campos con tus propios recuerdos; no hay nada inventado.

   Galería de Polaroids:
   { tipo: "galeria", titulo: "…", texto: "…",
     fotos: [{ src: "fotos/dia-07/foto.jpg", pie: "…" }, { src: "fotos/dia-11/foto.jpg", pie: "…" }] }

   Pregunta sobre nosotros:
   { tipo: "pregunta", titulo: "…", pregunta: "¿…?",
     opciones: ["…", "…", "…"], correcta: 0,
     acierto: "¡Sabía que te acordabas!", fallo: "Casi… inténtalo otra vez", texto: "…" }

   Mensaje de voz (sube el archivo a la carpeta audio/):
   { tipo: "audio", titulo: "…", src: "audio/mensaje.m4a", texto: "…" }

   Video de recuerdos (sube el archivo a la carpeta video/, mejor .mp4 corto):
   { tipo: "video", titulo: "…", src: "video/recuerdo.mp4", poster: "fotos/dia-07/foto.jpg", texto: "…" }

   Playlist (enlaces a Spotify, YouTube, etc.):
   { tipo: "playlist", titulo: "…", texto: "…",
     canciones: [{ titulo: "…", artista: "…", enlace: "https://…" }] }
   -------------------------------------------------------------------------- */
