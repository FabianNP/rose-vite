export const PRODUCTS = [
  // ROPA
  { id: 1, name: "Vestido Luna Llena", category: "ropa", price: 1280, tag: "Nuevo", desc: "Fluido y etéreo, confeccionado en seda natural con bordados lunares dorados. Para las noches que merecen ser eternas.", material: "Seda natural", color: "Negro medianoche" },
  { id: 2, name: "Kimono Celestial", category: "ropa", price: 890, tag: "Bestseller", desc: "Inspirado en los mantos de las sacerdotisas del oriente. Estampado con constelaciones dibujadas a mano.", material: "Rayón japonés", color: "Índigo profundo" },
  { id: 3, name: "Blusa Constelación", category: "ropa", price: 640, tag: null, desc: "Bordados de hilo dorado que mapean las 12 constelaciones. Cuello en V con encaje artesanal.", material: "Algodón orgánico", color: "Blanco lunar" },
  { id: 4, name: "Falda Galaxia", category: "ropa", price: 720, tag: "Nuevo", desc: "Capas de tul con micro lentejuelas que imitan el polvo estelar. Movimiento hipnótico al caminar.", material: "Tul y lentejuelas", color: "Negro estelar" },
  { id: 5, name: "Top Sagrado", category: "ropa", price: 480, tag: null, desc: "Tejido con la flor de vida bordada en el centro. Corte estructurado de tiro alto.", material: "Jersey de lyocell", color: "Tierra dorada" },
  { id: 6, name: "Capa Ritual", category: "ropa", price: 1640, tag: "Edición Limitada", desc: "Capa larga con capucha, forro satinado y cierre de cristal de cuarzo ahumado. Una pieza de colección.", material: "Terciopelo y satin", color: "Borgoña oscuro" },

  // ACCESORIOS
  { id: 7, name: "Collar Flor de Vida", category: "accesorios", price: 420, tag: "Nuevo", desc: "Colgante de plata 925 con la geometría sagrada de la Flor de Vida. Cadena ajustable de 45-55cm.", material: "Plata 925", color: "Plateado" },
  { id: 8, name: "Pulsera Cuarzo Rosa", category: "accesorios", price: 280, tag: null, desc: "Cuarzos rosas naturales entrelazados con hilo de seda dorado. Activa el amor propio y la compasión.", material: "Cuarzo rosa natural", color: "Rosa cuarzo" },
  { id: 9, name: "Aretes Lunas", category: "accesorios", price: 320, tag: "Bestseller", desc: "Lunas crecientes en baño de oro de 18k con piedras de labradorita. Capturan la luz del cosmos.", material: "Baño de oro 18k", color: "Dorado labradorita" },
  { id: 10, name: "Anillo Saturno", category: "accesorios", price: 380, tag: null, desc: "Diseño de anillo con aro de Saturno tallado en plata. Simboliza los ciclos y la sabiduría del tiempo.", material: "Plata 925", color: "Plateado" },
  { id: 11, name: "Diadema Estelar", category: "accesorios", price: 460, tag: "Nuevo", desc: "Diadema con estrellas de cristal Swarovski y ramas de bronce artesanal. La corona que mereces.", material: "Bronce y Swarovski", color: "Dorado champagne" },
  { id: 12, name: "Bolso Constelación", category: "accesorios", price: 980, tag: null, desc: "Mini bolso de cuero vegano con mapa estelar bordado. Cierre magnético con grabado de la luna.", material: "Cuero vegano", color: "Negro con dorado" },

  // HOGAR
  { id: 13, name: "Tapiz Mandala Dorado", category: "hogar", price: 760, tag: null, desc: "Tapiz tejido a mano con patrón de mandala en hilos dorados y terracota. 150x200cm.", material: "Algodón y lino", color: "Dorado y terracota" },
  { id: 14, name: "Portavelas Cosmos", category: "hogar", price: 540, tag: "Nuevo", desc: "Set de 3 portavelas de cristal soplado con incrustaciones de minerales. Crean constelaciones de luz.", material: "Cristal soplado", color: "Ahumado y dorado" },
  { id: 15, name: "Cojín Astrológico", category: "hogar", price: 480, tag: null, desc: "Bordado con el zodiaco completo en hilo de seda. Relleno de plumas naturales. 50x50cm.", material: "Terciopelo y seda", color: "Azul noche" },
  { id: 16, name: "Difusor Lunar", category: "hogar", price: 620, tag: "Bestseller", desc: "Difusor de cerámica con forma de luna llena. Incluye blend exclusivo Rose: sándalo, jazmín y vetiver.", material: "Cerámica artesanal", color: "Blanco luna" },
  { id: 17, name: "Espejo Ritual", category: "hogar", price: 1200, tag: "Edición Limitada", desc: "Espejo octagonal con marco de latón grabado con runas de protección. 80x80cm.", material: "Latón y cristal biselado", color: "Latón antiguo" },
  { id: 18, name: "Set Cristales Sagrados", category: "hogar", price: 840, tag: "Nuevo", desc: "Colección de 7 cristales uno por chakra en caja de madera de bambú grabada con la flor de vida.", material: "Cristales naturales", color: "Multicolor" },
];

export const TAROT_CARDS = [
  { id: 0, name: "El Loco", arcana: "Mayor", number: "0", emoji: "🌟", meaning: "Nuevos comienzos, espontaneidad, aventura y potencial ilimitado. El universo te invita a dar el salto.", reversed: "Imprudencia, riesgo desmedido, necesitas más planificación antes de actuar." },
  { id: 1, name: "El Mago", arcana: "Mayor", number: "I", emoji: "✨", meaning: "Voluntad, habilidad y poder de manifestación. Tienes todas las herramientas para crear tu realidad.", reversed: "Ilusión, manipulación o subutilización de tus talentos naturales." },
  { id: 2, name: "La Sacerdotisa", arcana: "Mayor", number: "II", emoji: "🌙", meaning: "Intuición, sabiduría oculta y misterio. Confía en tu voz interior; hay más de lo que parece.", reversed: "Secretos reprimidos, intuición bloqueada. Es momento de escuchar tu interior." },
  { id: 3, name: "La Emperatriz", arcana: "Mayor", number: "III", emoji: "🌸", meaning: "Abundancia, fertilidad y conexión con la naturaleza. Es tiempo de florecer y recibir.", reversed: "Dependencia, sofocamiento o bloqueo creativo. Reconecta con tu esencia femenina." },
  { id: 4, name: "El Emperador", arcana: "Mayor", number: "IV", emoji: "👑", meaning: "Autoridad, estructura y estabilidad. Es momento de tomar el control con sabiduría y firmeza.", reversed: "Rigidez, control excesivo o abuso de poder. Suelta el control que no te pertenece." },
  { id: 5, name: "El Hierofante", arcana: "Mayor", number: "V", emoji: "🔮", meaning: "Tradición, enseñanza espiritual y conformidad. Busca guía en la sabiduría ancestral.", reversed: "Dogma, rebelión o ruptura con lo convencional. Es hora de cuestionar las normas." },
  { id: 6, name: "Los Enamorados", arcana: "Mayor", number: "VI", emoji: "💫", meaning: "Amor, armonía y elecciones del corazón. Una decisión importante se acerca, sigue tu corazón.", reversed: "Desequilibrio, valores en conflicto. Revisa qué o a quién realmente valoras." },
  { id: 7, name: "El Carro", arcana: "Mayor", number: "VII", emoji: "⚡", meaning: "Victoria, determinación y control. Avanza con confianza; tienes la fuerza para superar todo obstáculo.", reversed: "Falta de dirección, agresividad. Necesitas alinear tu voluntad antes de avanzar." },
  { id: 8, name: "La Fuerza", arcana: "Mayor", number: "VIII", emoji: "🦁", meaning: "Valor interior, paciencia y compasión. Tu mayor poder está en la suavidad, no en la fuerza bruta.", reversed: "Inseguridad, duda propia. Recuerda que eres más fuerte de lo que crees." },
  { id: 9, name: "El Ermitaño", arcana: "Mayor", number: "IX", emoji: "🕯️", meaning: "Introspección, soledad y búsqueda interior. Retírate del ruido para encontrar tu propia luz.", reversed: "Aislamiento, reclusión. No temas pedir ayuda; la comunidad también es sabiduría." },
  { id: 10, name: "La Rueda de la Fortuna", arcana: "Mayor", number: "X", emoji: "⭕", meaning: "Ciclos, destino y puntos de inflexión. Los cambios que vienen son parte de un plan cósmico mayor.", reversed: "Mala suerte temporal, resistencia al cambio. Fluye con los ciclos del universo." },
  { id: 11, name: "La Justicia", arcana: "Mayor", number: "XI", emoji: "⚖️", meaning: "Equilibrio, verdad y karma. Las acciones tienen consecuencias; actúa desde la integridad.", reversed: "Injusticia, deshonestidad. Examina si estás siendo honesto contigo mismo." },
  { id: 12, name: "El Colgado", arcana: "Mayor", number: "XII", emoji: "🌊", meaning: "Pausa, rendición y perspectiva nueva. El universo te pide que sueltes el control y confíes.", reversed: "Martirio, resistencia. Dejar ir no es perder; es abrirse a algo mejor." },
  { id: 13, name: "La Muerte", arcana: "Mayor", number: "XIII", emoji: "🦋", meaning: "Transformación, finales y renacimiento. Algo debe terminar para que algo nuevo y mejor pueda nacer.", reversed: "Resistencia al cambio, estancamiento. Abraza la transformación que se avecina." },
  { id: 14, name: "La Templanza", arcana: "Mayor", number: "XIV", emoji: "🌅", meaning: "Moderación, paciencia y equilibrio divino. Hay magia en el punto medio; fluye con gracia.", reversed: "Desequilibrio, excesos. Busca armonía entre tus mundos interno y externo." },
  { id: 15, name: "El Diablo", arcana: "Mayor", number: "XV", emoji: "🔗", meaning: "Sombra, tentación y patrones limitantes. Examina qué cadenas invisibles te están reteniendo.", reversed: "Liberación, recuperación del poder. Rompes las cadenas que te limitaban." },
  { id: 16, name: "La Torre", arcana: "Mayor", number: "XVI", emoji: "⚡", meaning: "Revelación repentina, destrucción de lo falso. Lo que cae debía caer; el caos abre espacio a la verdad.", reversed: "Evitar el desastre, resistir el cambio necesario. La transformación llegará de todas formas." },
  { id: 17, name: "La Estrella", arcana: "Mayor", number: "XVII", emoji: "⭐", meaning: "Esperanza, inspiración y renovación cósmica. Después de la oscuridad, tu luz guía el camino.", reversed: "Desesperanza, desconexión espiritual. Recuerda que la estrella sigue ahí, aunque no la veas." },
  { id: 18, name: "La Luna", arcana: "Mayor", number: "XVIII", emoji: "🌑", meaning: "Ilusión, miedos profundos y el inconsciente. No todo es lo que parece; explora tus sombras con valentía.", reversed: "Confusión liberada, miedos superados. La claridad emerge de las aguas oscuras." },
  { id: 19, name: "El Sol", arcana: "Mayor", number: "XIX", emoji: "☀️", meaning: "Éxito, alegría y vitalidad radiante. El universo celebra contigo; este es un momento de plenitud.", reversed: "Pesimismo temporal, bloqueo de alegría. La luz está más cerca de lo que crees." },
  { id: 20, name: "El Juicio", arcana: "Mayor", number: "XX", emoji: "🎺", meaning: "Despertar, absolución y vocación. Escuchas un llamado más alto; es tiempo de responder.", reversed: "Auto-duda, miedo al juicio. Confía en tu propio proceso de transformación." },
  { id: 21, name: "El Mundo", arcana: "Mayor", number: "XXI", emoji: "🌍", meaning: "Completitud, logro e integración. Has llegado a un punto de maestría; celebra y prepárate para el siguiente ciclo.", reversed: "Incompletitud, falta de cierre. Hay un paso final que debes dar para completar tu ciclo." },
];

export const CARD_POSITIONS = [
  { name: "Pasado", desc: "Lo que te trajo aquí", icon: "◁" },
  { name: "Presente", desc: "Tu momento actual", icon: "◈" },
  { name: "Futuro", desc: "Lo que se aproxima", icon: "▷" },
];
