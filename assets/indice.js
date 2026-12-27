/* =====================================================================
   ÍNDICE DE LA GUÍA: la única fuente de verdad.
   El menú, las migas de pan, "anterior/siguiente", el buscador, la portada
   y el glosario se generan desde aquí. No hay que tocar nada más.

   Para añadir un capítulo:
     1. Copia la plantilla de GUIA-DE-ESTILO.md a capitulos/<slug>.html
     2. Añade su entrada en "capitulos" (abajo)
     3. Escribe su slug en la lista "capitulos" de la parte que le toque
   Para añadir un término al glosario: una línea en "glosario".
   ===================================================================== */
window.GUIA = {
  titulo: 'Guía de reglas de Magic',
  reglasVersion: '19 de junio de 2026',

  partes: [
    {
      id: 'I',
      titulo: 'Cómo se juega un turno',
      descripcion: 'La base sobre la que se apoya todo lo demás: quién puede actuar, cuándo y en qué orden.',
      capitulos: ['prioridad-y-pila', 'el-turno', 'dano-de-combate']
    },
    {
      id: 'II',
      titulo: 'Cómo se combinan los efectos',
      descripcion: 'Tres sistemas que explican casi todas las interacciones raras de Commander.',
      capitulos: ['mapa-de-efectos', 'efectos-de-reemplazo', 'habilidades-disparadas', 'capas']
    },
    {
      id: 'III',
      titulo: 'Leer la mesa',
      descripcion: 'Saber qué esperar de cada rival y a quién contestar primero.',
      capitulos: ['identificar-amenaza', 'que-esperar-del-rival', 'barridos']
    }
  ],

  capitulos: {
    'prioridad-y-pila': {
      titulo: 'Prioridad y pila',
      en: 'Priority and the stack',
      resumen: 'La prioridad decide quién puede actuar en cada momento, y la pila decide en qué orden se resuelve lo que se va lanzando.',
      vease: ['el-turno', 'habilidades-disparadas']
    },
    'el-turno': {
      titulo: 'El turno, paso a paso',
      en: 'Turn structure',
      resumen: 'Un turno tiene cinco fases y casi todas se dividen en pasos. En cada uno cambia qué puedes hacer y quién puede responder.',
      vease: ['prioridad-y-pila', 'dano-de-combate']
    },
    'dano-de-combate': {
      titulo: 'Daño de combate',
      en: 'Combat damage: first strike and double strike',
      resumen: 'Si alguna criatura tiene first strike o double strike, el combate tiene dos pasos de daño en vez de uno.',
      vease: ['el-turno']
    },
    'mapa-de-efectos': {
      titulo: 'Antes, durante y después',
      en: 'How effects fit together',
      resumen: 'Reemplazo, disparadas y capas se confunden porque suenan parecido, pero actúan en momentos distintos. Una línea de tiempo los ordena.',
      vease: ['efectos-de-reemplazo', 'habilidades-disparadas', 'capas']
    },
    'efectos-de-reemplazo': {
      titulo: 'Efectos de reemplazo',
      en: 'Replacement effects',
      resumen: 'Un efecto de reemplazo cambia un suceso justo cuando está a punto de ocurrir: en vez de pasar una cosa, pasa otra. No usa la pila, así que no se puede responder.',
      vease: ['habilidades-disparadas', 'mapa-de-efectos']
    },
    'habilidades-disparadas': {
      titulo: 'Habilidades disparadas',
      en: 'Triggered abilities',
      resumen: 'Una habilidad disparada espera a que ocurra algo y entonces va a la pila, como cualquier hechizo. Por eso se puede responder.',
      vease: ['efectos-de-reemplazo', 'prioridad-y-pila']
    },
    'capas': {
      titulo: 'Capas',
      en: 'Layers',
      resumen: 'Cuando varios efectos continuos cambian a la vez cómo es un objeto, las capas fijan el orden en que se aplican: siempre de la 1 a la 7.',
      vease: ['mapa-de-efectos', 'efectos-de-reemplazo']
    },
    'identificar-amenaza': {
      titulo: 'Identificar la amenaza',
      en: 'Threat assessment',
      resumen: 'Dos preguntas por rival: cuánto le falta para ganar y cuánto te impide ganar a ti.',
      vease: ['que-esperar-del-rival', 'barridos']
    },
    'que-esperar-del-rival': {
      titulo: 'Qué esperar del rival',
      en: 'Reading your opponents',
      resumen: 'Sus colores dicen qué puede hacerte, su forma de jugar dice qué intenta y su maná dice qué puede responder.',
      vease: ['identificar-amenaza', 'barridos', 'prioridad-y-pila']
    },
    'barridos': {
      titulo: 'Barridos: qué te salva de cada uno',
      en: 'Board wipes',
      resumen: 'Destruir, dañar, exiliar o devolver a la mano no es lo mismo, y cada verbo pide una protección distinta.',
      vease: ['que-esperar-del-rival', 'efectos-de-reemplazo']
    }
  },

  /* id estable (para enlaces) · es · en · def (una o dos frases) · cap: "slug#ancla" · alt: otras formas de buscarlo */
  glosario: [
    { id: 'antimaleficio', es: 'Antimaleficio', en: 'Hexproof',
      def: 'Tus oponentes no pueden hacer objetivo a esta permanente. No protege de lo que afecta a todo sin elegir objetivo, como un barrido.',
      cap: 'barridos#por-que', alt: ['hexproof'] },
    { id: 'arq-fortaleza', es: 'Fortaleza', en: 'Pillowfort',
      def: 'Mazo que impide o encarece que le ataques.',
      cap: 'que-esperar-del-rival#arq-fortaleza', alt: ['pillowfort', 'propaganda', 'ensnaring bridge'] },
    { id: 'arq-bloqueo', es: 'Bloqueo', en: 'Stax / prison',
      def: 'Mazo que limita los recursos de todos: maná, enderezar o hechizos por turno.',
      cap: 'que-esperar-del-rival#arq-bloqueo', alt: ['stax', 'prison', 'winter orb'] },
    { id: 'arq-combo', es: 'Combo', en: 'Combo',
      def: 'Mazo que gana al juntar unas pocas cartas, a menudo en un solo turno.',
      cap: 'que-esperar-del-rival#arq-combo', alt: ['victoria alternativa', 'infinito', 'mill'] },
    { id: 'arq-control', es: 'Control', en: 'Control',
      def: 'Mazo que contesta a lo que hacen los demás y gana tarde.',
      cap: 'que-esperar-del-rival#arq-control', alt: ['counter', 'bounce', 'contrarrestar'] },
    { id: 'arq-enjambre', es: 'Enjambre', en: 'Tokens / go-wide',
      def: 'Mazo que llena la mesa de criaturas pequeñas y las agranda para atacar a la vez.',
      cap: 'que-esperar-del-rival#arq-enjambre', alt: ['fichas', 'tokens', 'go wide'] },
    { id: 'arq-voltron', es: 'Voltron', en: 'Voltron',
      def: 'Mazo que carga una sola criatura, casi siempre el comandante, para ganar con 21 de daño de comandante.',
      cap: 'que-esperar-del-rival#arq-voltron', alt: ['equipo', 'aura'] },
    { id: 'arq-sacrificio', es: 'Sacrificio', en: 'Aristocrats',
      def: 'Mazo que gana quitando vida cada vez que mueren criaturas.',
      cap: 'que-esperar-del-rival#arq-sacrificio', alt: ['aristocrats', 'aristocratas', 'drenar'] },
    { id: 'barrido', es: 'Barrido', en: 'Board wipe',
      def: 'Carta que quita muchas permanentes a la vez, normalmente todas las criaturas.',
      cap: 'barridos#tabla', alt: ['wipe', 'wrath', 'farewell'] },
    { id: 'contrahechizo', es: 'Contrahechizo', en: 'Counterspell',
      def: 'Hechizo que contrarresta a otro mientras está en la pila: no llega a resolverse. No tiene que ver con los contadores +1/+1.',
      cap: 'que-esperar-del-rival#mana-abierto', alt: ['counter', 'contrarrestar'] },
    { id: 'moler', es: 'Moler', en: 'Mill',
      def: 'Poner cartas de la parte superior de una biblioteca en el cementerio.',
      cap: 'que-esperar-del-rival#arq-cementerio', alt: ['mill'] },
    { id: 'freno', es: 'Freno', en: 'Lock',
      def: 'Cuánto te impide un rival desarrollar tu plan. Depende de lo que tu plan necesite.',
      cap: 'identificar-amenaza#dos-preguntas', alt: ['amenaza', 'threat'] },
    { id: 'identidad-de-color', es: 'Identidad de color', en: 'Color identity',
      def: 'Los colores de una carta más los de los símbolos de maná de su coste y de su texto. La del comandante manda: su mazo no puede llevar cartas de otros colores.',
      cap: 'que-esperar-del-rival#color', alt: ['colores', 'blanco', 'azul', 'negro', 'rojo', 'verde'] },
    { id: 'indestructible', es: 'Indestructible', en: 'Indestructible',
      def: 'No la destruyen ni los efectos que dicen «destruye» ni el daño letal. Sí se puede exiliar, devolver a la mano, sacrificar o dejar con resistencia 0.',
      cap: 'barridos#por-que', alt: [] },
    { id: 'reloj', es: 'Reloj', en: 'Clock',
      def: 'Cuánto le falta a un jugador para ganar. Reloj rápido significa que le falta poco.',
      cap: 'identificar-amenaza#dos-preguntas', alt: [] },
    { id: 'salir-de-fase', es: 'Salir de fase', en: 'Phasing',
      def: 'La permanente se trata como si no existiera hasta el siguiente paso de enderezar de su controlador. No cambia de zona.',
      cap: 'barridos#por-que', alt: ['phasing', 'phase out', 'teferi'] },
    { id: 'tutor', es: 'Tutor', en: 'Tutor',
      def: 'Carta que busca otra en la biblioteca. Suele decirse de las que encuentran una carta concreta, no de las que solo buscan tierras.',
      cap: 'identificar-amenaza#alarmas', alt: [] },
    { id: 'accion-basada-en-el-estado', es: 'Acción basada en el estado', en: 'State-based action',
      def: 'Comprobación automática que hace el juego, sin usar la pila, cada vez que alguien fuera a recibir prioridad. Por ejemplo, una criatura con resistencia 0 va al cementerio. Mover a tu comandante del cementerio o del exilio a la zona de mando es una de ellas.',
      cap: 'efectos-de-reemplazo#comandante', alt: ['sba'] },
    { id: 'accion-del-turno', es: 'Acción del turno', en: 'Turn-based action',
      def: 'Algo que el juego hace al empezar un paso, como enderezar, robar o declarar atacantes. No usa la pila.',
      cap: 'prioridad-y-pila#antes-de-la-prioridad', alt: ['turn-based'] },
    { id: 'apnap', es: 'APNAP', en: 'Active Player, Non-Active Player',
      def: 'Orden en el que se ponen en la pila las habilidades disparadas que coinciden a la vez: primero las del jugador activo y después las de los demás, en orden de turno. Como la última en entrar es la primera en resolverse, las del jugador activo se resuelven las últimas.',
      cap: 'habilidades-disparadas#apnap', alt: ['jugador activo', 'orden de turno'] },
    { id: 'autoreemplazo', es: 'Autoreemplazo', en: 'Self-replacement effect',
      def: 'Efecto de reemplazo que modifica al propio hechizo o habilidad que lo crea. Cuando hay varios reemplazos sobre el mismo suceso, se aplica antes que los demás.',
      cap: 'efectos-de-reemplazo#varios-escudos', alt: ['self-replacement'] },
    { id: 'capa', es: 'Capa', en: 'Layer',
      def: 'Cada uno de los siete pasos en que se ordenan los efectos continuos. Se aplican siempre de la 1 a la 7: copia, control, texto, tipo, color, habilidades, y fuerza y resistencia.',
      cap: 'capas#las-siete', alt: ['layers', 'regla 613'] },
    { id: 'cda', es: 'Habilidad que define características', en: 'Characteristic-defining ability (CDA)',
      def: 'Habilidad que fija una característica de la propia carta, como la fuerza y resistencia de Tarmogoyf, que dependen de los cementerios. Se aplica en la subcapa 7a.',
      cap: 'capas#las-siete', alt: ['cda', 'tarmogoyf'] },
    { id: 'clausula-si', es: 'Cláusula «si» de intervención', en: 'Intervening “if” clause',
      def: 'Condición «si» escrita dentro de una habilidad disparada. Se comprueba cuando se dispara y otra vez cuando se resuelve: si en alguno de los dos momentos no se cumple, no hace nada.',
      cap: 'habilidades-disparadas#si-intervencion', alt: ['intervening if', 'felidar sovereign'] },
    { id: 'dano-de-combate', es: 'Paso de daño de combate', en: 'Combat damage step',
      def: 'Paso del combate en el que las criaturas atacantes y bloqueadoras se hacen daño. El daño se hace sin usar la pila. Si hay first strike o double strike, hay un paso de daño extra antes.',
      cap: 'dano-de-combate', alt: ['combate'] },
    { id: 'dependencia', es: 'Dependencia', en: 'Dependency',
      def: 'Cuando aplicar un efecto cambiaría que otro exista, su texto o a qué se aplica, el segundo espera al primero aunque sea más antiguo. Manda sobre la marca de tiempo. Es un caso avanzado y poco frecuente.',
      cap: 'capas#misma-capa', alt: ['dependency'] },
    { id: 'doble-golpe', es: 'Doble golpe', en: 'Double strike',
      def: 'La criatura hace daño de combate en los dos pasos de daño: en el de first strike y en el normal.',
      cap: 'dano-de-combate', alt: ['double strike'] },
    { id: 'efecto-continuo', es: 'Efecto continuo', en: 'Continuous effect',
      def: 'Efecto que modifica objetos o reglas mientras dura, como «obtiene +1/+1» o «pierde todas las habilidades». Cuando hay varios sobre el mismo objeto, las capas fijan el orden.',
      cap: 'capas#que-son', alt: ['continuous'] },
    { id: 'efecto-de-prevencion', es: 'Efecto de prevención', en: 'Prevention effect',
      def: 'Escudo que impide que se haga cierto daño. Lleva la palabra prevent. Ese daño no se hace, así que nada que dependa de «cuando se hace daño» se dispara.',
      cap: 'efectos-de-reemplazo#prevencion', alt: ['prevent', 'prevenir', 'fog'] },
    { id: 'efecto-de-reemplazo', es: 'Efecto de reemplazo', en: 'Replacement effect',
      def: 'Efecto que cambia un suceso justo cuando está a punto de ocurrir: «si X fuera a pasar, en su lugar pasa Y». No usa la pila y no se puede responder.',
      cap: 'efectos-de-reemplazo#escudo', alt: ['instead', 'would', 'skip', 'enters with', 'en su lugar', 'escudo'] },
    { id: 'fase', es: 'Fase', en: 'Phase',
      def: 'Cada una de las cinco partes del turno: inicio, principal 1, combate, principal 2 y final.',
      cap: 'el-turno', alt: ['turno', 'fase principal', 'main phase'] },
    { id: 'habilidad-activada', es: 'Habilidad activada', en: 'Activated ability',
      def: 'Habilidad que decides activar tú, normalmente pagando un coste. Va a la pila y se puede responder.',
      cap: 'prioridad-y-pila#velocidades', alt: ['activated'] },
    { id: 'habilidad-disparada', es: 'Habilidad disparada', en: 'Triggered ability',
      def: 'Habilidad que espera a que ocurra algo y entonces va a la pila. Empieza por when, whenever o at.',
      cap: 'habilidades-disparadas#reconocer', alt: ['trigger', 'disparar', 'rhystic study', 'blood artist'] },
    { id: 'marca-de-tiempo', es: 'Marca de tiempo', en: 'Timestamp',
      def: 'El orden de llegada de un efecto. Dentro de una misma capa, los efectos se aplican del más antiguo al más reciente.',
      cap: 'capas#misma-capa', alt: ['timestamp'] },
    { id: 'morir', es: 'Morir', en: 'Die',
      def: 'Ir del campo de batalla al cementerio. Si algo manda a la criatura a otro sitio, como el exilio, no ha muerto y no se disparan las habilidades de «cuando muere».',
      cap: 'efectos-de-reemplazo#ejemplo-rip', alt: ['dies', 'muere'] },
    { id: 'paso', es: 'Paso', en: 'Step',
      def: 'Subdivisión de una fase. En casi todos los pasos los jugadores reciben prioridad; en el de enderezar no, y en el de limpieza normalmente tampoco.',
      cap: 'el-turno', alt: ['step', 'mantenimiento', 'upkeep'] },
    { id: 'pila', es: 'Pila', en: 'Stack',
      def: 'Zona donde esperan los hechizos y las habilidades hasta resolverse. Lo último que entra es lo primero que sale.',
      cap: 'prioridad-y-pila#pila', alt: ['stack', 'responder'] },
    { id: 'primer-golpe', es: 'Primer golpe', en: 'First strike',
      def: 'La criatura hace su daño de combate en un paso anterior al normal, así que puede matar a su rival antes de que le devuelva el golpe.',
      cap: 'dano-de-combate', alt: ['first strike'] },
    { id: 'prioridad', es: 'Prioridad', en: 'Priority',
      def: 'El derecho a actuar: lanzar un hechizo, activar una habilidad o pasar. Se reparte en cada paso, empezando por el jugador activo.',
      cap: 'prioridad-y-pila#prioridad', alt: ['priority'] },
    { id: 'subcapa', es: 'Subcapa', en: 'Sublayer',
      def: 'Cada una de las cuatro divisiones de la capa 7: 7a (definidas por la carta), 7b (valores fijos), 7c (modificadores y contadores) y 7d (intercambio).',
      cap: 'capas#las-siete', alt: ['7a', '7b', '7c', '7d', 'sublayer'] },
    { id: 'velocidad-de-conjuro', es: 'Velocidad de conjuro', en: 'Sorcery speed',
      def: 'Solo puedes jugarlo en tu fase principal, con la pila vacía. Es el caso de tierras, criaturas, conjuros, artefactos, encantamientos y planeswalkers.',
      cap: 'prioridad-y-pila#velocidades', alt: ['sorcery speed'] },
    { id: 'velocidad-de-instantaneo', es: 'Velocidad de instantáneo', en: 'Instant speed',
      def: 'Puedes jugarlo siempre que tengas prioridad. Es el caso de los instantáneos, las cartas con destello y la mayoría de las habilidades activadas.',
      cap: 'prioridad-y-pila#velocidades', alt: ['instant speed', 'flash', 'destello'] },
    { id: 'when-whenever-at', es: 'Cuando / Siempre que / Al comienzo de', en: 'When / Whenever / At',
      def: 'Las tres palabras con las que empieza una habilidad disparada. Para las reglas funcionan igual.',
      cap: 'habilidades-disparadas#reconocer', alt: ['when', 'whenever', 'at'] },
    { id: 'zona-de-mando', es: 'Zona de mando', en: 'Command zone',
      def: 'Zona donde está tu comandante cuando no está en juego. Si iba a ir a la mano o a la biblioteca, puedes ponerlo allí en su lugar; desde el cementerio o el exilio puedes moverlo después.',
      cap: 'efectos-de-reemplazo#comandante', alt: ['comandante', 'commander', 'command zone'] }
  ],

  /* Enlaces antiguos de la página de una sola hoja (#prioridad, #capas...) */
  anclasAntiguas: {
    prioridad: 'capitulos/prioridad-y-pila.html',
    turno: 'capitulos/el-turno.html',
    dano: 'capitulos/dano-de-combate.html',
    parte2: 'capitulos/mapa-de-efectos.html',
    reemplazo: 'capitulos/efectos-de-reemplazo.html',
    disparadas: 'capitulos/habilidades-disparadas.html',
    capas: 'capitulos/capas.html',
    resumen: 'capitulos/mapa-de-efectos.html'
  }
};
