// Sitio de ejemplo según el giro. Todo ocurre en el navegador: los textos y dibujos ya están escritos aquí,
// no se usa IA ni se envía lo que la persona escribe.
{
  /* ---------- Colores: fondo, texto, acento, segundo acento, papel ---------- */
  const COLOR = {
    rojo: ['#F6C9C0', '#3B0D12', '#D8322B', '#F59A3C', '#FFF7F4'],
    verde: ['#CDE5C4', '#12301D', '#2F8A4B', '#F2B632', '#F8FCF5'],
    azul: ['#BFD9F2', '#0E2340', '#2563C9', '#F08A3C', '#F6FAFE'],
    sol: ['#FFD24A', '#2B1B08', '#E4572E', '#2A9D8F', '#FFFBEF'],
    lila: ['#DCCFF3', '#271444', '#7A3FD0', '#F26D7E', '#FBF8FF'],
    menta: ['#BDE6DC', '#0C2F33', '#12857A', '#F2785C', '#F5FCFA'],
    rosa: ['#F9C6D7', '#3D0B26', '#C72C6B', '#F0A03A', '#FFF7FA'],
    gris: ['#D5DAE1', '#171C26', '#E0561F', '#3F6EA8', '#F8F9FB'],
  };

  /* ---------- Giros ----------
     re: cómo reconocerlo · n: nombre si no escriben uno · c: color · e: estilo · t: titular · b: bajada
     s: servicios · a: botón · d: dibujo (a, b = acentos, k = texto, p = papel) · x: nota del giro · pag: página propia */
  const G = {
    barberia: { re: /^(barber|peluquer.* (hombre|caballero))/, n: 'Tu barbería', c: 'gris', e: 2, t: 'Corte y barba, con cita.', b: 'Elige día y hora por WhatsApp y llega directo a tu silla.', a: 'Apartar mi lugar',
      s: ['Corte|A máquina o tijera, con lavado.', 'Barba|Perfilado con navaja y toalla caliente.', 'Corte y barba|Los dos en la misma cita.', 'Corte infantil|Con paciencia y sin prisa.'],
      d: '<rect x="88" y="52" width="64" height="136" fill="p"/><path d="M88 84l64-32v28l-64 32zM88 140l64-32v28l-64 32zM88 188v-4l64-32v28l-16 8z" fill="a"/><path d="M88 112l64-32v0l-64 32zM88 112v-0zM88 168l64-32" stroke="b" stroke-width="10"/><rect x="76" y="36" width="88" height="22" rx="8" fill="k"/><rect x="76" y="184" width="88" height="22" rx="8" fill="k"/><circle cx="120" cy="26" r="13" fill="k"/>' },
    belleza: { re: /^(estetic|salon(es)? de bellez|bellez|unas|manicur|pedicur|peluquer|maquill|pestan|cejas|spa|masaj|depila|cosmet|facial)/, no: /canin|mascot|perr|gato/, n: 'Tu salón', c: 'rosa', e: 1, t: 'Un rato para ti, a la hora que puedas.', b: 'Uñas, cabello y cuidado de la piel con cita previa.', a: 'Agendar mi cita',
      s: ['Uñas|Manicura, gel y diseños a tu gusto.', 'Cabello|Corte, color y peinado.', 'Cejas y pestañas|Diseño según tu rostro.', 'Paquetes|Varios servicios en una sola visita.'],
      d: '<rect x="82" y="112" width="76" height="86" rx="20" fill="a"/><rect x="94" y="126" width="12" height="46" rx="6" fill="p"/><path d="M104 36h32l8 76h-48z" fill="k"/><path d="M170 78c20 6 32 22 32 42-20-4-32-20-32-42zM50 150c0-18 10-30 26-36 4 18-6 32-26 36z" fill="b"/>' },
    veterinaria: { re: /^(veterinar|mascot|estetica canina|canin|perr|gato|pet)/, n: 'Tu veterinaria', c: 'menta', e: 0, t: 'Cuidamos a quien te espera en la puerta.', b: 'Consulta, vacunas y estética para perros y gatos.', a: 'Agendar consulta',
      s: ['Consulta|Revisión general y seguimiento.', 'Vacunas|Con cartilla y recordatorio.', 'Baño y corte|Según la raza y el tipo de pelo.', 'Alimento y accesorios|Pregunta antes de venir.'], x: 'Aquí van el nombre y la cédula de quien atiende.',
      d: '<ellipse cx="120" cy="154" rx="50" ry="42" fill="a"/><ellipse cx="60" cy="112" rx="20" ry="27" transform="rotate(-24 60 112)" fill="a"/><ellipse cx="96" cy="72" rx="21" ry="29" fill="b"/><ellipse cx="146" cy="72" rx="21" ry="29" fill="b"/><ellipse cx="182" cy="112" rx="20" ry="27" transform="rotate(24 182 112)" fill="a"/>' },
    mecanico: { re: /^(mecanic|taller(es)? (mecanic|automot|de (auto|coche|carro|moto))|auto|llant|refaccion|hojalat|lavado de (auto|coche|carro)|carwash|vulcaniz|moto|afinac)/, n: 'Tu taller', c: 'gris', e: 2, t: 'Te decimos qué tiene antes de moverle.', b: 'Diagnóstico, presupuesto por escrito y aviso cuando tu coche esté listo.', a: 'Pedir una revisión',
      s: ['Afinación|Bujías, filtros y aceite.', 'Frenos|Revisión de balatas y discos.', 'Suspensión|Ruidos, amortiguadores y alineación.', 'Diagnóstico|Escaneo y explicación de la falla.'],
      d: '<circle cx="120" cy="120" r="84" fill="k"/><circle cx="120" cy="120" r="54" fill="b"/><g fill="p"><circle cx="120" cy="88" r="10"/><circle cx="150" cy="110" r="10"/><circle cx="139" cy="146" r="10"/><circle cx="101" cy="146" r="10"/><circle cx="90" cy="110" r="10"/></g><circle cx="120" cy="120" r="14" fill="a"/>' },
    cafeteria: { re: /^(caf|te\b|teter|jugos|juguer|malteada|smoothie)/, n: 'Tu cafetería', c: 'sol', e: 1, t: 'Tu mesa de siempre, con café recién hecho.', b: 'Café, pan y un lugar tranquilo para quedarte.', a: 'Ver el menú', p: 1,
      s: ['Café|Americano, capuchino y de olla.', 'Fríos|Frapés, tés y limonadas.', 'Para acompañar|Pan dulce, pasteles y galletas.', 'Desayunos|Molletes, chilaquiles y fruta.'],
      d: '<path d="M52 98h116v38c0 34-22 56-58 56s-58-22-58-56z" fill="a"/><path d="M168 112h10c26 0 26 44-4 46h-14" fill="none" stroke="a" stroke-width="14"/><ellipse cx="110" cy="98" rx="58" ry="14" fill="k"/><path d="M84 76c-10-14 10-20 0-36M112 72c-10-14 10-20 0-36M140 76c-10-14 10-20 0-36" fill="none" stroke="b" stroke-width="9" stroke-linecap="round"/><rect x="40" y="198" width="140" height="12" rx="6" fill="k"/>' },
    panaderia: { re: /^(panad|pastel|reposter|postre|pan\b|galleta|cupcake|donas|dulce|chocolat|helad|paleter|never)/, n: 'Tu pastelería', c: 'rosa', e: 0, t: 'Para partir en cachitos y repetir.', b: 'Pasteles por pedido y pan recién horneado.', a: 'Encargar un pastel', p: 1,
      s: ['Pasteles por pedido|Dinos sabor, tamaño y fecha.', 'Pan del día|Sale por la mañana y por la tarde.', 'Mesa de postres|Para fiestas y reuniones.', 'Postres individuales|Pasas, eliges y te lo llevas.'],
      d: '<rect x="50" y="126" width="140" height="62" rx="12" fill="a"/><rect x="74" y="82" width="92" height="52" rx="12" fill="b"/><path d="M50 138q17 26 35 0q17 26 35 0q18 26 35 0q18 26 35 0v-12H50z" fill="p"/><path d="M74 94q15 20 31 0q15 20 30 0q16 20 31 0V82H74z" fill="p"/><rect x="114" y="50" width="12" height="34" fill="k"/><path d="M120 22c12 14 10 24 0 26-10-2-12-12 0-26z" fill="a"/><rect x="36" y="188" width="168" height="14" rx="7" fill="k"/>' },
    restaurante: { re: /^(restaurant|comida|taqu|tacos|fonda|cocina|antojit|marisc|sushi|hamburgues|torta|birri|barbacoa|loncher|pollo|carnitas|cenadur|alitas|asado|food|snack|botana)/, n: 'Tu restaurante', c: 'rojo', e: 0, t: 'Ven con hambre.', b: 'Consulta el menú, pide para llevar o aparta tu mesa.', a: 'Hacer un pedido', p: 1, pag: 'restaurantes',
      s: ['Platillos de la casa|Los que más nos piden.', 'Para compartir|Porciones para la mesa completa.', 'Bebidas|Aguas frescas, refrescos y café.', 'Postres|Hechos aquí.'],
      d: '<path d="M34 158a86 86 0 0 1 172 0z" fill="b"/><path d="M52 150q10-24 24-6q8-28 26-6q12-28 28-2q14-24 28 2q14-18 30 12z" fill="a"/><path d="M34 170a86 78 0 0 1 172 0q0 12-12 12H46q-12 0-12-12z" fill="b"/><g fill="k"><circle cx="88" cy="146" r="5"/><circle cx="124" cy="130" r="5"/><circle cx="152" cy="152" r="5"/><circle cx="112" cy="162" r="5"/></g><path d="M64 88q12-26 34-22q-6 24-34 22zM128 70q14-22 36-12q-10 22-36 12z" fill="a"/>' },
    pizzeria: { re: /^pizz/, n: 'Tu pizzería', c: 'rojo', e: 2, t: 'Del horno a tu mesa.', b: 'Arma tu pedido por WhatsApp o ven a comer aquí.', a: 'Pedir una pizza', p: 1, pag: 'restaurantes',
      s: ['Clásicas|Pepperoni, hawaiana y mexicana.', 'De la casa|Recetas que solo hacemos aquí.', 'Mitad y mitad|Dos sabores en la misma pizza.', 'Para llevar|Te avisamos cuando esté lista.'],
      d: '<path d="M38 74q82-50 164 0l-82 134z" fill="b"/><path d="M30 78q90-62 180 0" fill="none" stroke="k" stroke-width="20" stroke-linecap="round"/><g fill="a"><circle cx="96" cy="92" r="15"/><circle cx="146" cy="96" r="15"/><circle cx="118" cy="138" r="15"/></g>' },
    floreria: { re: /^(flor|ramos|arreglos florales)/, n: 'Tu florería', c: 'verde', e: 1, t: 'Flores para decirlo sin tantas palabras.', b: 'Ramos del día, entregas y arreglos para eventos.', a: 'Pedir un ramo', p: 1, pag: 'florerias',
      s: ['Ramos del día|Con las flores que llegaron hoy.', 'Entrega a domicilio|Con tarjeta y mensaje.', 'Bodas y eventos|Ramo, mesas y arcos.', 'Condolencias|Arreglos sobrios, entregados a tiempo.'],
      d: '<path d="M120 120v92" stroke="k" stroke-width="9"/><path d="M120 178c26-24 50-22 62-14-12 22-38 30-62 14zM120 196c-24-22-46-20-56-12 10 20 34 26 56 12z" fill="a"/><g fill="b"><circle cx="120" cy="50" r="26"/><circle cx="158" cy="78" r="26"/><circle cx="144" cy="122" r="26"/><circle cx="96" cy="122" r="26"/><circle cx="82" cy="78" r="26"/></g><circle cx="120" cy="90" r="22" fill="k"/>' },
    dental: { re: /^(dent|odonto|ortodon)/, n: 'Tu consultorio dental', c: 'menta', e: 1, t: 'Te explicamos cada paso antes de empezar.', b: 'Valoración, limpieza y tratamientos con cita previa.', a: 'Pedir una cita', pag: 'dentistas', x: 'Aquí van tu universidad y tu cédula profesional.',
      s: ['Valoración|Revisión y plan por escrito.', 'Limpieza|Para adultos, niñas y niños.', 'Resinas|Del color de tus dientes.', 'Ortodoncia|Opciones según tu caso.'],
      d: '<path d="M72 48c22-10 34 6 48 6s26-16 48-6c34 16 26 64 12 92-8 18-8 58-26 58-16 0-14-48-34-48s-18 48-34 48c-18 0-18-40-26-58-14-28-22-76 12-92z" fill="a"/><path d="M76 68c-14 10-14 30-8 48" fill="none" stroke="p" stroke-width="10" stroke-linecap="round"/><path d="M196 34l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="b"/>' },
    eventos: { re: /^(salon(es)?( de)? (event|fiest)|event|fiest|banquet|boda|jardin(es)? de (event|fiest)|organizador|decorac.* (fiest|event)|globos|inflable|dj\b|sonido|grupo musical|mariachi)/, n: 'Tu salón de eventos', c: 'lila', e: 1, t: 'Tú trae a la gente. Nosotros ponemos el lugar.', b: 'Cuéntanos la fecha y cuántos serán, y te mandamos una cotización.', a: 'Pedir una cotización', pag: 'salones-de-eventos',
      s: ['Bodas|Ceremonia y recepción.', 'Quince años|Pista, mesas y espacio para el vals.', 'Fiestas infantiles|Con área para jugar.', 'Eventos de empresa|Montaje según tu programa.'],
      d: '<path d="M92 140q30 30 28 76M150 128q-28 30-30 88M66 96q50 50 54 120" fill="none" stroke="k" stroke-width="5"/><ellipse cx="66" cy="76" rx="32" ry="40" fill="b"/><ellipse cx="164" cy="90" rx="34" ry="42" fill="b"/><ellipse cx="114" cy="86" rx="40" ry="50" fill="a"/><path d="M96 62q8-14 22-14" stroke="p" stroke-width="8" fill="none" stroke-linecap="round"/>' },
    gimnasio: { re: /^(gim|gym|crossfit|entrena|yoga|pilates|box|artes marciales|karate|taekwon|danza|baile|zumba|natacion|futbol|padel|deport)/, n: 'Tu gimnasio', c: 'sol', e: 2, t: 'Empieza donde estés.', b: 'Revisa los horarios y ven a una clase para conocernos.', a: 'Conocer el lugar',
      s: ['Clases en grupo|Horarios de mañana y tarde.', 'Área de pesas|Con alguien que te orienta.', 'Entrenamiento personal|Según tu objetivo y tu condición.', 'Visita de prueba|Conoce el espacio antes de inscribirte.'],
      d: '<rect x="56" y="108" width="128" height="24" fill="k"/><rect x="48" y="66" width="30" height="108" rx="10" fill="a"/><rect x="162" y="66" width="30" height="108" rx="10" fill="a"/><rect x="24" y="84" width="26" height="72" rx="9" fill="b"/><rect x="190" y="84" width="26" height="72" rx="9" fill="b"/>' },
    legal: { re: /^(abogad|legal|juridic|notar|despacho( de| juridic|$)|asesoria legal)/, no: /contab|contad/, n: 'Tu despacho', c: 'azul', e: 1, t: 'Entiende tu caso antes de decidir.', b: 'Asesoría en lenguaje claro, con honorarios por escrito.', a: 'Pedir una consulta', x: 'Aquí van tu universidad y tu cédula profesional.',
      s: ['Familiar|Divorcios, pensiones y sucesiones.', 'Laboral|Contratos y despidos.', 'Civil|Contratos, rentas y propiedades.', 'Empresas|Constitución y acuerdos.'],
      d: '<path d="M40 88l80-46 80 46z" fill="a"/><rect x="48" y="92" width="144" height="14" fill="k"/><g fill="b"><rect x="60" y="112" width="22" height="66"/><rect x="109" y="112" width="22" height="66"/><rect x="158" y="112" width="22" height="66"/></g><rect x="48" y="180" width="144" height="12" fill="k"/><rect x="36" y="194" width="168" height="14" fill="a"/>' },
    contable: { re: /^(contad|contab|despacho contable|fiscal|asesor|consultor(a|es|ia)?\b|seguros|agente de seguros|administrac)/, n: 'Tu despacho', c: 'verde', e: 2, t: 'Tus cuentas, claras cada mes.', b: 'Acompañamos a personas y negocios con su contabilidad.', a: 'Agendar una llamada',
      s: ['Declaraciones|Mensuales y anuales.', 'Contabilidad|Orden mes con mes.', 'Nómina|Cálculo y recibos.', 'Asesoría|Resolvemos dudas antes de que crezcan.'],
      d: '<rect x="62" y="32" width="116" height="176" rx="16" fill="k"/><rect x="78" y="50" width="84" height="38" rx="6" fill="b"/><g fill="p"><rect x="78" y="102" width="22" height="22" rx="5"/><rect x="109" y="102" width="22" height="22" rx="5"/><rect x="78" y="134" width="22" height="22" rx="5"/><rect x="109" y="134" width="22" height="22" rx="5"/><rect x="78" y="166" width="53" height="22" rx="5"/><rect x="140" y="102" width="22" height="22" rx="5"/></g><rect x="140" y="134" width="22" height="54" rx="5" fill="a"/>' },
    construccion: { re: /^(construc|arquitect|remodel|albanil|ingenier|pintor|pintura|impermeab|yeso|tablaroca|pisos|canceler|vidri|alumini|herrer|soldad|domos|techos)/, n: 'Tu constructora', c: 'sol', e: 2, t: 'De la idea a la obra, con cuentas claras.', b: 'Visitamos el lugar, medimos y te damos un presupuesto por partidas.', a: 'Pedir un presupuesto',
      s: ['Obra nueva|Desde el proyecto hasta la entrega.', 'Remodelación|Cocinas, baños y ampliaciones.', 'Mantenimiento|Pintura, impermeabilizante y arreglos.', 'Proyecto|Planos y materiales definidos.'],
      d: '<path d="M48 150a72 72 0 0 1 144 0z" fill="a"/><path d="M104 82h32v68h-32z" fill="b"/><rect x="104" y="68" width="32" height="24" rx="8" fill="b"/><rect x="32" y="148" width="176" height="22" rx="11" fill="k"/>' },
    inmobiliaria: { re: /^(inmobil|bienes raices|casas|departament|renta de (casa|depa|cuarto)|terreno|broker)/, n: 'Tu inmobiliaria', c: 'azul', e: 0, t: 'Encuentra dónde poner tu sillón.', b: 'Casas, departamentos y terrenos con fotos, medidas y ubicación.', a: 'Agendar una visita',
      s: ['En venta|Con precio, metros y servicios.', 'En renta|Con requisitos claros desde el inicio.', 'Vende con nosotros|Fotos, publicación y visitas.', 'Trámites|Te decimos qué papeles hacen falta.'],
      d: '<path d="M30 118l90-78 90 78-12 14-78-66-78 66z" fill="k"/><path d="M56 122l64-54 64 54v80H56z" fill="a"/><rect x="104" y="146" width="34" height="56" fill="p"/><rect x="70" y="138" width="24" height="24" fill="b"/><rect x="148" y="138" width="24" height="24" fill="b"/>' },
    salud: { re: /^(medic|doctor|consultorio|clinic|pediatr|ginecol|dermat|fisio|quiropr|cardiol|enfermer|laboratorio|podolog|geriat|rehabil)/, n: 'Tu consultorio', c: 'menta', e: 1, t: 'Consulta con tiempo para tus preguntas.', b: 'Agenda por WhatsApp y recibe la confirmación de tu horario.', a: 'Agendar consulta', x: 'Aquí van tu universidad, tu cédula profesional y tu especialidad.',
      s: ['Primera consulta|Historia clínica y revisión.', 'Seguimiento|Para continuar tu tratamiento.', 'Estudios|Te explicamos qué llevar y cuándo.', 'Consulta a distancia|Si tu caso lo permite.'],
      d: '<rect x="44" y="60" width="152" height="136" rx="24" fill="a"/><path d="M90 60V46q0-12 12-12h36q12 0 12 12v14" fill="none" stroke="k" stroke-width="12"/><path d="M106 92h28v24h24v28h-24v24h-28v-24H82v-28h24z" fill="p"/>' },
    psicologia: { re: /^(psic|terap|coach|tanatolog)/, n: 'Tu consultorio', c: 'lila', e: 1, t: 'Un espacio para hablar con calma.', b: 'Sesiones en persona o en línea, con cita previa.', a: 'Pedir una primera sesión', x: 'Aquí van tu universidad y tu cédula profesional.',
      s: ['Terapia individual|A tu ritmo.', 'Pareja|Para hablar con alguien en medio.', 'Adolescentes|Con acuerdos claros con la familia.', 'En línea|Desde donde estés.'],
      d: '<path d="M60 44h84q26 0 26 26v38q0 26-26 26H98l-30 26v-26h-8q-26 0-26-26V70q0-26 26-26z" fill="a"/><path d="M116 96h66q24 0 24 24v32q0 24-24 24h-4v26l-28-26h-34q-24 0-24-24v-32q0-24 24-24z" fill="b"/><path d="M120 128h58M120 148h36" stroke="k" stroke-width="9" stroke-linecap="round"/>' },
    nutricion: { re: /^(nutri|dietist|comida saludable|suplement)/, n: 'Tu consultorio', c: 'verde', e: 0, t: 'Come bien sin dejar de comer rico.', b: 'Un plan que toma en cuenta tus horarios, tus gustos y tu bolsillo.', a: 'Agendar consulta', x: 'Aquí van tu universidad y tu cédula profesional.',
      s: ['Primera consulta|Hábitos, medidas y objetivos.', 'Plan de alimentación|Con comida que sí encuentras.', 'Seguimiento|Ajustes según cómo te sientas.', 'En línea|Con la misma atención.'],
      d: '<path d="M120 78c-24-22-78-12-78 46 0 46 32 84 56 84 10 0 14-6 22-6s12 6 22 6c24 0 56-38 56-84 0-58-54-68-78-46z" fill="a"/><path d="M120 80c0-20 4-34 14-46" fill="none" stroke="k" stroke-width="9" stroke-linecap="round"/><path d="M134 50c10-20 32-24 46-18-6 18-26 28-46 18z" fill="b"/><path d="M66 118c2-14 10-22 22-24" fill="none" stroke="p" stroke-width="9" stroke-linecap="round"/>' },
    ropa: { re: /^(ropa|boutique|moda|vestid|uniform|zapat|calzad|tenis|sastre|costur|bordad|bolsas|accesorio|playeras|estampad|serigraf|tienda de ropa|novias)/, n: 'Tu boutique', c: 'rosa', e: 2, t: 'Pruébatelo sin compromiso.', b: 'Mira lo que llegó esta semana y pregunta por tu talla.', a: 'Preguntar por mi talla', p: 1,
      s: ['Recién llegado|Lo nuevo de la semana.', 'Básicos|Lo que siempre hace falta.', 'Para ocasiones|Fiestas, trabajo y viajes.', 'Cambios|Con tu ticket y en buen estado.'],
      d: '<path d="M120 66V56q16-4 16-18a16 16 0 0 0-32 0" fill="none" stroke="k" stroke-width="8" stroke-linecap="round"/><path d="M120 62L36 116h168z" fill="none" stroke="k" stroke-width="10" stroke-linejoin="round"/><path d="M84 104l36 18 36-18 40 28-20 32-16-8v52H80v-52l-16 8-20-32z" fill="a"/><path d="M80 176h80v14H80z" fill="b"/>' },
    joyeria: { re: /^(joy|relojer|plateria|plata\b|anillo|bisuter)/, n: 'Tu joyería', c: 'lila', e: 1, t: 'Piezas que se quedan en la familia.', b: 'Anillos, dijes y reparaciones, con cita o en el mostrador.', a: 'Preguntar por una pieza', p: 1,
      s: ['Anillos|De compromiso y de diario.', 'Dijes y cadenas|En distintos largos.', 'Grabado|Nombres, fechas e iniciales.', 'Reparación|Revisamos tu pieza antes de cotizar.'],
      d: '<circle cx="120" cy="146" r="56" fill="none" stroke="b" stroke-width="18"/><path d="M84 46h72l22 26-58 52-58-52z" fill="a"/><path d="M62 72h116M98 72l22 52 22-52-22-26z" fill="none" stroke="p" stroke-width="5" stroke-linejoin="round"/>' },
    ferreteria: { re: /^(ferret|tlapal|materiales|herramient|electric|plomer|fontaner|cerraj|handyman|reparacion|aire acondicionado|clima|refrigerac|gas\b|mantenimiento|fumiga)/, no: /celular|comput|telefon/, n: 'Tu negocio', c: 'gris', e: 2, t: 'Lo que falla hoy, resuelto pronto.', b: 'Cuéntanos qué pasó, manda una foto y te decimos qué sigue.', a: 'Mandar una foto',
      s: ['Reparaciones|En casa, local u oficina.', 'Instalaciones|Con materiales a la vista.', 'Revisión|Antes de que se vuelva urgencia.', 'Materiales|Te decimos qué comprar y cuánto.'],
      d: '<g transform="rotate(38 120 120)"><rect x="106" y="86" width="28" height="126" rx="12" fill="a"/><path d="M62 38h96q22 0 26 30h-22q-4-8-14-8v28H84V68q-22 0-34 14 0-34 12-44z" fill="k"/></g><circle cx="190" cy="176" r="20" fill="b"/><path d="M178 176h24" stroke="k" stroke-width="7"/>' },
    muebles: { re: /^(muebl|carpint|tapic|colchon|decorac|interior|cocinas integrales|madera|cortinas|persian)/, n: 'Tu mueblería', c: 'sol', e: 1, t: 'Hecho a la medida de tu sala.', b: 'Mándanos las medidas y una foto del espacio. Lo demás lo vemos juntos.', a: 'Pedir una cotización',
      s: ['A la medida|Según tu espacio y tu presupuesto.', 'Salas y comedores|Elige madera y tela.', 'Restauración|Para lo que quieres conservar.', 'Entrega|Con armado en tu casa.'],
      d: '<rect x="66" y="40" width="108" height="96" rx="26" fill="a"/><rect x="44" y="96" width="34" height="78" rx="15" fill="b"/><rect x="162" y="96" width="34" height="78" rx="15" fill="b"/><rect x="66" y="122" width="108" height="50" rx="10" fill="a"/><path d="M72 146h96" stroke="p" stroke-width="6"/><path d="M66 174l-8 34M174 174l8 34" stroke="k" stroke-width="12" stroke-linecap="round"/>' },
    escuela: { re: /^(escuel|coleg|clases|curso|academ|guarder|kinder|preescolar|estancia infantil|maestr|profesor|tutor|regulariz|idioma|ingles|musica|instituto|capacitac|ludotec)/, n: 'Tu escuela', c: 'azul', e: 0, t: 'Aprender también puede dar ganas.', b: 'Conoce los grupos, los horarios y a quienes dan clase.', a: 'Pedir informes',
      s: ['Grupos|Por edad y por nivel.', 'Horarios|Entre semana y sábados.', 'Clase muestra|Para conocer cómo trabajamos.', 'Inscripciones|Requisitos y fechas en un solo lugar.'], x: 'Si tus estudios tienen reconocimiento oficial, aquí va el número.',
      d: '<g transform="rotate(35 120 120)"><rect x="98" y="52" width="44" height="116" fill="b"/><rect x="112" y="52" width="16" height="116" fill="a"/><path d="M98 168h44l-22 48z" fill="p"/><path d="M111 196h18l-9 20z" fill="k"/><rect x="98" y="26" width="44" height="28" rx="8" fill="a"/><rect x="98" y="48" width="44" height="10" fill="k"/></g>' },
    foto: { re: /^(foto|video|audiovis|estudio de foto|dron)/, n: 'Tu estudio', c: 'gris', e: 1, t: 'Las fotos que vas a querer enseñar.', b: 'Sesiones para familias, negocios y eventos.', a: 'Apartar una fecha',
      s: ['Retrato|En estudio o en exterior.', 'Eventos|Bodas, bautizos y graduaciones.', 'Producto|Para tu catálogo o tus redes.', 'Entrega|Galería privada para descargar.'],
      d: '<rect x="34" y="78" width="172" height="118" rx="22" fill="k"/><path d="M88 78l12-26h40l12 26z" fill="k"/><circle cx="120" cy="136" r="44" fill="p"/><circle cx="120" cy="136" r="32" fill="b"/><circle cx="110" cy="126" r="10" fill="p"/><rect x="172" y="92" width="20" height="12" rx="5" fill="a"/>' },
    lavanderia: { re: /^(lavand|tintor|planch|limpieza|lavado de (ropa|sala|alfomb)|aseo)/, n: 'Tu lavandería', c: 'azul', e: 0, t: 'Tú descansa. Nosotros lavamos.', b: 'Trae tu ropa o pide que pasemos por ella.', a: 'Pedir que pasen por ella', p: 1,
      s: ['Por kilo|Lavada, seca y doblada.', 'Edredones|Los grandes que no caben en casa.', 'Planchado|Por pieza, en gancho.', 'A domicilio|Recogemos y entregamos.'],
      d: '<rect x="48" y="32" width="144" height="176" rx="18" fill="a"/><rect x="48" y="66" width="144" height="7" fill="p"/><circle cx="70" cy="50" r="7" fill="p"/><rect x="132" y="44" width="44" height="12" rx="6" fill="b"/><circle cx="120" cy="138" r="52" fill="p"/><circle cx="120" cy="138" r="39" fill="k"/><path d="M82 142q19-16 38 0t38 0a39 39 0 0 1-76 0z" fill="b"/>' },
    hotel: { re: /^(hotel|hostal|cabana|posada|hosped|glamping|airbnb|motel|villas|turism|viajes|agencia de viaj|tour)/, n: 'Tu hotel', c: 'menta', e: 1, t: 'Llega de día. Quédate a ver la noche.', b: 'Revisa las habitaciones, lo que incluyen y cómo llegar.', a: 'Preguntar por mis fechas',
      s: ['Habitaciones|Capacidad, camas y servicios.', 'Qué hay cerca|Lo que vale la pena caminar.', 'Desayuno|Horario y opciones.', 'Reglas de la casa|Entradas, salidas y mascotas.'],
      d: '<circle cx="176" cy="60" r="24" fill="b"/><path d="M120 44L32 200h176z" fill="a"/><path d="M120 104l-46 96h92z" fill="k"/><path d="M120 128l-14 72h28z" fill="b"/><path d="M120 44l-10-16M120 44l10-16" stroke="k" stroke-width="8" stroke-linecap="round"/>' },
    optica: { re: /^(optic|lentes|optomet)/, n: 'Tu óptica', c: 'azul', e: 2, t: 'Lentes que ves y te ves bien.', b: 'Examen de la vista con cita y armazones para probarte sin prisa.', a: 'Agendar mi examen', x: 'Aquí va la cédula de quien hace el examen.',
      s: ['Examen de la vista|Con cita, para toda la familia.', 'Armazones|Para distintos rostros y presupuestos.', 'Lentes de contacto|Con prueba y explicación.', 'Ajustes|Para que no se resbalen.'],
      d: '<path d="M30 96q-6-22 8-34M210 96q6-22-8-34" fill="none" stroke="k" stroke-width="10" stroke-linecap="round"/><circle cx="72" cy="124" r="40" fill="b" stroke="k" stroke-width="13"/><circle cx="168" cy="124" r="40" fill="b" stroke="k" stroke-width="13"/><path d="M108 116q12-12 24 0" fill="none" stroke="k" stroke-width="11"/><path d="M52 118q4-14 18-16M148 118q4-14 18-16" fill="none" stroke="p" stroke-width="8" stroke-linecap="round"/>' },
    papeleria: { re: /^(papel|libr|imprent|copias|regalo|jugueter|juguete|manualidad|mercer|cibercaf|ciber)/, n: 'Tu papelería', c: 'lila', e: 0, t: 'Sí hay. Y si no, lo conseguimos.', b: 'Manda tu lista por WhatsApp y pasa cuando esté lista.', a: 'Mandar mi lista', p: 1,
      s: ['Útiles escolares|Por pieza o por lista completa.', 'Copias e impresiones|Manda tu archivo antes de venir.', 'Regalos|Con envoltura.', 'Oficina|Pedidos con factura.'],
      d: '<rect x="58" y="36" width="124" height="168" rx="12" fill="a"/><rect x="58" y="36" width="26" height="168" rx="12" fill="k"/><rect x="104" y="66" width="58" height="36" rx="5" fill="p"/><path d="M114 80h38M114 90h24" stroke="k" stroke-width="5"/><path d="M150 204v-60h20v72l-10-10z" fill="b"/>' },
    abarrotes: { re: /^(abarrot|tiend(a|ita)$|minisuper|super\b|supermercad|fruter|verduler|carnicer|pescader|cremer|tortill|poller|miscelan|mercad|salchichon|semillas|materias primas|agua purif|purificador)/, n: 'Tu tienda', c: 'verde', e: 0, t: 'Lo del diario, a la vuelta de tu casa.', b: 'Pide por WhatsApp y pasa por tu bolsa, o te la llevamos.', a: 'Hacer mi pedido', p: 1,
      s: ['Fruta y verdura|Lo que llegó hoy.', 'Despensa|Granos, aceite y enlatados.', 'Lácteos y huevo|Por pieza o por kilo.', 'Entrega cercana|Dinos tu calle y te confirmamos.'],
      d: '<circle cx="92" cy="86" r="26" fill="a"/><circle cx="140" cy="80" r="30" fill="b"/><path d="M168 98c-4-30 8-48 24-58 8 22 4 44-6 58z" fill="a"/><path d="M36 104h168l-20 92q-2 10-12 10H68q-10 0-12-10z" fill="k"/><path d="M76 126l8 58M120 126v58M164 126l-8 58" stroke="p" stroke-width="7" stroke-linecap="round"/>' },
    farmacia: { re: /^(farmac|botica|ortoped|equipo medico)/, n: 'Tu farmacia', c: 'menta', e: 2, t: 'Pregunta antes de salir de casa.', b: 'Te decimos si lo tenemos y a qué hora puedes pasar.', a: 'Preguntar si hay', x: 'Aquí van los datos de tu aviso de funcionamiento y tu responsable sanitario, si aplica.',
      s: ['Cuidado personal|Higiene, piel y cabello.', 'Bebés|Pañales, toallitas y fórmula.', 'Primeros auxilios|Lo básico para el botiquín.', 'Entrega cercana|Consulta zonas y horario.'],
      d: '<g transform="rotate(-40 120 120)"><rect x="34" y="84" width="172" height="72" rx="36" fill="a"/><path d="M120 84h50a36 36 0 0 1 0 72h-50z" fill="b"/><path d="M66 106h38" stroke="p" stroke-width="10" stroke-linecap="round"/></g>' },
    tatuajes: { re: /^(tatu|tattoo|piercing|perforac)/, n: 'Tu estudio', c: 'gris', e: 2, t: 'Piénsalo bien. Hazlo mejor.', b: 'Manda tu idea, el tamaño y la zona, y te damos una cita.', a: 'Mandar mi idea',
      s: ['Diseño propio|Dibujado para ti.', 'Línea fina|Piezas pequeñas y precisas.', 'Coberturas|Revisamos el tatuaje en persona.', 'Cuidados|Te explicamos qué hacer después.'], x: 'Solo mayores de edad. Aquí van los datos de tu permiso sanitario.',
      d: '<path d="M120 208C60 158 34 126 34 90c0-52 66-66 86-20 20-46 86-32 86 20 0 36-26 68-86 118z" fill="a"/><path d="M28 134l96-18 88 18-20 14 14 22-86-20-86 20 14-22z" fill="b"/><path d="M80 138h80" stroke="k" stroke-width="8" stroke-linecap="round"/>' },
    transporte: { re: /^(mudanz|transport|fletes?|paqueter|envios|logistic|taxi|grua|chofer|mensajer)/, n: 'Tu transporte', c: 'sol', e: 2, t: 'De aquí para allá, con todo completo.', b: 'Dinos qué mueves, desde dónde y qué día.', a: 'Cotizar un viaje',
      s: ['Mudanzas|Casa, departamento u oficina.', 'Fletes|Por viaje o por día.', 'Empaque|Cajas y protección para lo frágil.', 'Rutas|Locales y a otras ciudades.'],
      d: '<rect x="24" y="68" width="116" height="98" rx="8" fill="a"/><path d="M146 98h36l32 34v34h-68z" fill="b"/><path d="M160 110h18l18 20h-36z" fill="p"/><circle cx="68" cy="172" r="22" fill="k"/><circle cx="176" cy="172" r="22" fill="k"/><circle cx="68" cy="172" r="8" fill="p"/><circle cx="176" cy="172" r="8" fill="p"/>' },
    vivero: { re: /^(viver|jardin|plantas|suculent|paisajis|agro|abono)/, n: 'Tu vivero', c: 'verde', e: 0, t: 'Plantas que sí se te van a dar.', b: 'Cuéntanos cuánta luz tienes y te decimos cuál llevarte.', a: 'Pedir un consejo', p: 1,
      s: ['Plantas de interior|Para poca y mucha luz.', 'Para el jardín|Árboles, arbustos y pasto.', 'Macetas y tierra|En varios tamaños.', 'Mantenimiento|Poda y cuidado por visita.'],
      d: '<path d="M120 150c-4-50-34-80-76-84 0 50 30 80 76 84zM120 150c0-60 30-100 74-110 6 56-24 100-74 110z" fill="a"/><path d="M120 160c-2-60 0-90 4-122 24 34 22 84-4 122z" fill="b"/><path d="M70 146h100l-12 62H82z" fill="k"/><rect x="60" y="136" width="120" height="20" rx="6" fill="k"/>' },
    tecnologia: { re: /^(celular|telefon|comput|laptop|tecnolog|electronic|videojueg|consolas|camaras de seg|software|sistemas|reparacion de (cel|comp|tel|lap)|impresoras)/, n: 'Tu negocio', c: 'lila', e: 0, t: 'Que tu equipo te dure más.', b: 'Dinos el modelo y qué le pasa. Te respondemos con opciones.', a: 'Preguntar por mi equipo',
      s: ['Pantallas y baterías|Revisión antes de cotizar.', 'Limpieza|Para que deje de calentarse.', 'Respaldo|Cuidamos tus fotos y archivos.', 'Accesorios|Fundas, cables y cargadores.'],
      d: '<rect x="72" y="26" width="96" height="188" rx="20" fill="k"/><rect x="82" y="44" width="76" height="142" rx="6" fill="b"/><path d="M126 68l-28 52h20l-8 42 32-54h-22z" fill="p"/><circle cx="120" cy="200" r="6" fill="p"/>' },
  };
  const OTRO = { n: 'Tu negocio', c: 'azul', e: 0, t: 'Lo que haces, explicado en un minuto.', b: 'Aquí contamos qué ofreces, dónde estás y cómo te pueden contactar.', a: 'Escribir por WhatsApp',
    s: ['Tu producto o servicio principal|Qué es y para quién.', 'Lo que más te piden|Con foto y descripción.', 'Cómo trabajas|Pasos, tiempos y formas de pago.', 'Lo que te distingue|Contado con tus palabras.'],
    d: '<path d="M52 104h136v98H52z" fill="p" stroke="k" stroke-width="8"/><rect x="66" y="128" width="50" height="44" fill="b"/><rect x="132" y="128" width="38" height="74" fill="k"/><path d="M48 44h144l18 52H30z" fill="a"/><path d="M78 44h28l-6 52H66zM134 44h28l12 52h-34z" fill="p"/><path d="M30 96h36a18 18 0 0 1-36 0zM102 96h38a19 19 0 0 1-38 0zM174 96h36a18 18 0 0 1-36 0z" fill="a"/><path d="M66 96h36a18 18 0 0 1-36 0zM140 96h34a17 17 0 0 1-34 0z" fill="p"/>' };

  /* ---------- Filtros ---------- */
  const llano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const GROSERIAS = /^(put[aeio]s?|putit[oa]s?|put(on|ote|azo|eria)(es|s)?|hijueput\w*|hij[oa]?deput\w*|mierda\w*|pendej\w*|cabron\w*|culer\w*|culos?|culit[oa]s?|verg(a|as|on|ona|uda|udo|azo)|ching(a|ar|ada|ado|aderas?|on|ona|ue|uen|atumadre)|pinches?|mam(on|ona|ones|ada|adas|adora|alo)|joder|jodid[oa]s?|coger|cogid[oa]s?|cagad[ao]s?|cagar|cagon\w*|zorras?|perras|panoch\w*|pucha|pit[oa]s?|penes?|vaginas?|tetas?|tetona\w*|nalg\w*|porn\w*|xxx|sex(o|os|y|ual\w*|shop|oserv\w*)?|follar|maric(a|as|on|ones|onada)|jotos?|put\w*madre|retrasad[oa]s?|mongol(it|ic)[oa]s?|idiotas?|imbecil\w*|estupid\w*|nazis?|hitler|gonorrea|malparid\w*|fuck\w*|shit\w*|bitch\w*|dick|cock|pussy|ass|asshole|nigg\w*|cunt|violador\w*|pedofil\w*)$/;
  const DELICADOS = /\b(armas?|municion\w*|pistolas?|explosiv\w*|drog(a|as)|narco\w*|marihuana|mota|cannabis|cbd|cocaina|metanfetamina\w*|hongos magicos|escorts?|acompanantes?|prostitu\w*|table dance|striptease|burdel|prostibulo|(contenido|juguetes|solo|tienda) (para )?adultos|erotic\w*|casinos?|apuestas?|tragamonedas|vap(e|es|eo|eador|eadores|er)|cigarr\w*|tabaco\w*|tabaquer\w*|cripto\w*|bitcoin|prestam\w*|empeno|inversion\w*|pirat\w*|clon(es|ad[oa]s?)|falsific\w*|falsos?|documentos|titulos|hack\w*|bruj\w*|amarres|santeria|curas? milagros\w*|aborto\w*|sicari\w*|politic\w*|partido|esteroides|organos)\b/;
  const MARCAS = /\b(oxxo|7 ?eleven|starbucks|nike|adidas|puma|mc ?donald\w*|burger king|kfc|domino s|dominos|pizza hut|little caesars|subway|disney|marvel|pokemon|barbie|coca ?cola|pepsi\w*|pemex|walmart|soriana|chedraui|bodega aurrera|costco|bimbo|telcel|telmex|movistar|google|facebook|instagram|whatsapp|tiktok|amazon|netflix|mercado libre|ikea|gucci|chanel|louis vuitton|sanborns|liverpool|palacio de hierro|coppel|elektra|farmacias? (similares|guadalajara|del ahorro|benavides)|simi|bbva|banamex|banorte|santander|toyota|nissan|volkswagen|ferrari|apple|samsung|vips|cinepolis|cinemex|imss|issste|sat|cfe)\b/;
  const palabras = t => {
    const base = llano(t), leet = base.replace(/[0@431!5$7]/g, c => ({ 0: 'o', '@': 'a', 4: 'a', 3: 'e', 1: 'i', '!': 'i', 5: 's', $: 's', 7: 't' }[c]));
    const partes = [base, leet].flatMap(x => [x.split(/[^a-z]+/), x.replace(/[^a-z\s]/g, '').split(/\s+/)].flat());
    // Letras sueltas ("p u t o") y letras repetidas ("putooo")
    const sueltas = leet.split(/[^a-z]+/).join(' ').match(/\b(?:[a-z] ){2,}[a-z]\b/g) || [];
    return [...partes, ...sueltas.map(s => s.replace(/ /g, ''))].flatMap(p => [p, p.replace(/(.)\1+/g, '$1')]);
  };
  const limpio = t => t.replace(/\s+/g, ' ').trim();
  const revisar = (giro, nombre) => {
    if (llano(giro).replace(/[^a-z]/g, '').length < 2) return ['giro', 'Escribe a qué se dedica tu negocio, por ejemplo “barbería”.'];
    for (const [campo, v] of [['giro', giro], ['nombre', nombre]]) {
      if (!/^[\p{L}\p{N} .,&'’\-/]*$/u.test(v) || /\d{5,}|www|https?|\.(com|mx|net|org)\b/i.test(v)) return [campo, 'Usa solo letras y números, sin enlaces, correos ni teléfonos.', 'formato'];
      if (palabras(v).some(p => GROSERIAS.test(p))) return [campo, 'Hay una palabra que no podemos usar aquí. Prueba con otra.', 'groseria'];
      if (DELICADOS.test(llano(v))) return [campo, 'Para este tipo de negocio no hacemos ejemplos automáticos. Escríbenos y lo revisamos contigo.', 'delicado'];
      if (MARCAS.test(llano(v).replace(/[^a-z0-9]+/g, ' '))) return [campo, 'Eso parece una marca registrada. Usa el nombre de tu propio negocio.', 'marca'];
    }
  };
  const buscar = giro => {
    const t = llano(giro).replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim(), p = t.split(' ');
    // Primero la frase completa; después, desde cada palabra ("mi taller mecánico" → "taller mecánico")
    // "Clínica" y "consultorio" solo deciden si no hay una palabra más precisa ("clínica veterinaria")
    for (const lista of [p.filter(x => !/^(clinica|consultorio)s?$/.test(x)), p]) {
      for (let i = 0; i < lista.length; i++) {
        const resto = lista.slice(i).join(' ');
        for (const k in G) if (G[k].re.test(resto) && !(G[k].no && G[k].no.test(t))) return k;
      }
    }
    return null;
  };

  /* ---------- Límite: cinco ejemplos al día por navegador ---------- */
  const MAX = 5, hoy = () => new Date().toLocaleDateString('en-CA');
  let memoria = { dia: hoy(), n: 0 };
  const uso = () => {
    try { const g = JSON.parse(localStorage.getItem('ejemplos')); if (g && Number.isInteger(g.n)) memoria = g; } catch {}
    if (memoria.dia !== hoy()) memoria = { dia: hoy(), n: 0 };
    return memoria;
  };
  const gastar = () => { memoria = { dia: hoy(), n: uso().n + 1 }; try { localStorage.setItem('ejemplos', JSON.stringify(memoria)); } catch {} };

  /* ---------- Plantilla del sitio de ejemplo ---------- */
  const esc = t => t.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const LETRA = [
    ["'Bricolage Grotesque'", "'Bricolage Grotesque'", 'Bricolage+Grotesque:wght@400;600;800'],
    ["'Young Serif'", 'Figtree', 'Young+Serif&family=Figtree:wght@400;600'],
    ['Anton', 'Archivo', 'Anton&family=Archivo:wght@400;600'],
  ];
  const sitio = (g, nombre, estilo) => {
    const [f, k, a, b, p] = COLOR[g.c], [tit, txt, fam] = LETRA[estilo], n = esc(nombre || g.n);
    const dib = '<svg viewBox="0 0 240 240" aria-hidden="true">' + g.d.replace(/(fill|stroke)="([abkp])"/g, (_, x, c) => `${x}="${{ a, b, k, p }[c]}"`) + '</svg>';
    const serv = g.s.map(s => { const [h, d] = s.split('|'); return `<li><h3>${h}</h3><p>${d}</p>${g.p ? '<span>Tu precio</span>' : ''}</li>`; }).join('');
    return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ejemplo</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fam}&display=swap"><style>
*{box-sizing:border-box;min-width:0}html,body{margin:0;overflow:hidden}body{background:${p};color:${k};font:400 17px/1.5 ${txt},system-ui,sans-serif;overflow-wrap:break-word}
h1,h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}svg{display:block;width:100%;height:auto}
h1,h2,.n{font-family:${tit},system-ui,sans-serif;font-weight:${[800, 400, 400][estilo]};line-height:1.02;letter-spacing:${['-.035em', '-.02em', '0'][estilo]};text-wrap:balance}
h1{font-size:clamp(40px,6.4vw,${[86, 78, 96][estilo]}px)}h2{font-size:clamp(30px,4vw,52px)}h3{font-size:21px;font-weight:600;line-height:1.2}
.aviso{background:${k};color:${p};text-align:center;font-size:14px;padding:9px 20px}
.barra{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px 5vw}.barra .n{font-size:26px}.barra div{display:flex;gap:26px;font-weight:600;font-size:16px}
.b{display:inline-block;margin-top:28px;background:${k};color:${p};font-weight:600;padding:15px 28px;border-radius:${[30, 4, 0][estilo]}px}
.hero{background:${f};display:grid;align-items:center}.hero .l{font-size:clamp(18px,1.7vw,22px);max-width:27em;margin-top:18px}.dib{border-radius:50%;background:${p};padding:9%}
.serv,.lugar{padding:clamp(52px,7vw,96px) 5vw}.serv ul{display:grid;margin-top:36px}.serv span{display:inline-block;margin-top:14px;font-weight:600;font-size:15px;border:1.5px dashed ${k};border-radius:6px;padding:4px 10px}
.lugar{background:${k};color:${p};display:grid;grid-template-columns:1fr 1fr;gap:36px 6vw;align-items:center}.lugar dl{margin:22px 0 0}.lugar dl div{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-top:1px solid ${p}44}.lugar dd{margin:0;text-align:right}.mapa{border-radius:${[26, 4, 0][estilo]}px;overflow:hidden}
.x{margin-top:18px;font-size:15px}.pie{padding:24px 5vw;font-size:14px}
${[
`.hero{grid-template-columns:1.1fr .9fr;gap:4vw;padding:24px 5vw 64px;border-radius:0 0 48px 48px}.barra{background:${f}}.serv ul{grid-template-columns:repeat(4,1fr);gap:16px}.serv li{background:${f};border-radius:24px;padding:26px 22px}.serv li:nth-child(even){background:${k};color:${p}}.serv li:nth-child(even) span{border-color:${p}}.serv li p{margin-top:8px}`,
`.hero{grid-template-columns:.85fr 1.15fr;background:${p}}.hero>div:first-child{order:2;padding:56px 6vw}.arco{background:${f};align-self:stretch;display:grid;place-items:center;padding:48px 4vw}.dib{width:min(100%,400px);border-radius:300px 300px 0 0;padding:16% 10% 8%;margin-bottom:-48px;align-self:end}.serv{display:grid;grid-template-columns:.85fr 1.15fr;gap:20px 6vw;border-top:1px solid ${k}33}.serv ul{margin-top:0}.serv li{display:grid;grid-template-columns:1fr 1.3fr auto;gap:18px;align-items:baseline;padding:20px 0;border-bottom:1px solid ${k}33}.serv span{margin:0}`,
`.hero{padding:8px 5vw 0;grid-template-columns:1.25fr .75fr;gap:0 4vw}.barra{background:${f}}.hero h1{text-transform:uppercase;line-height:1.08}.hero>div:first-child{padding:28px 0 64px}.dib{background:none;border-radius:0;padding:0 0 24px}.serv h2,.lugar h2,.n{text-transform:uppercase;line-height:1.12}.serv ul{grid-template-columns:1fr 1fr;gap:0 6vw}.serv li{border-top:5px solid ${k};padding:18px 0 30px}.serv h3{font-size:25px}.serv li p{margin-top:6px}`][estilo]}
@media(max-width:700px){.barra div{display:none}.hero,.serv,.lugar{grid-template-columns:1fr!important}.hero{padding-top:12px}.hero>div:first-child{order:0!important;padding:20px 0 32px}.dib{width:min(78vw,320px);margin-inline:auto}${estilo === 1 ? '.hero{padding:0}.hero>div:first-child{padding:12px 5vw 36px}.serv li{grid-template-columns:1fr;gap:6px}.serv span{justify-self:start;margin-top:6px}' : ''}${estilo === 0 ? '.serv ul{grid-template-columns:1fr}.hero{padding-bottom:40px}' : ''}${estilo === 2 ? '.serv ul{grid-template-columns:1fr}' : ''}}
</style></head><body>
<p class="aviso">Ejemplo hecho por Campao. No es un negocio real.</p>
<header><div class="barra"><span class="n">${n}</span><div><span>Servicios</span><span>Horarios</span><span>Contacto</span></div></div>
<section class="hero"><div><h1>${g.t}</h1><p class="l">${g.b}</p><span class="b">${g.a}</span></div><div class="arco"><div class="dib">${dib}</div></div></section></header>
<section class="serv"><h2>${g.p ? 'Lo que encuentras aquí' : 'En qué te ayudamos'}</h2><ul>${serv}</ul></section>
<section class="lugar"><div><h2>Ven a vernos</h2><dl><div><dt>Lunes a viernes</dt><dd>Tu horario</dd></div><div><dt>Sábado</dt><dd>Tu horario</dd></div><div><dt>Dirección</dt><dd>Tu calle y colonia</dd></div><div><dt>WhatsApp</dt><dd>Tu número</dd></div></dl>${g.x ? `<p class="x">${g.x}</p>` : ''}</div>
<div class="mapa"><svg viewBox="0 0 480 320" aria-hidden="true"><path fill="${f}" d="M0 0h480v320H0z"/><g stroke="${p}" fill="none"><path stroke-width="22" d="M-10 220L490 120M150-10l60 340"/><path stroke-width="10" d="M-10 90l500-60M330-10l40 340M-10 300l500-70M40-10l50 340"/></g><path fill="${a}" d="M240 60c34 0 56 24 56 54 0 38-56 86-56 86s-56-48-56-86c0-30 22-54 56-54z"/><circle cx="240" cy="114" r="20" fill="${p}"/></svg></div></section>
<p class="pie">${n}. Sitio de ejemplo: los textos y dibujos son de muestra.</p></body></html>`;
  };

  /* ---------- Página ---------- */
  const $ = id => document.getElementById(id);
  const forma = $('forma'), error = $('error'), quedan = $('quedan'), res = $('resultado'), marco = $('marco'), caja = $('caja');
  let actual = null;
  // Solo se cuentan etiquetas fijas, nunca el giro ni el nombre que se escriben
  const contar = (path, title) => window.goatcounter?.count?.({ path, title: 'Sitio de ejemplo: ' + title, event: true });
  const wa = t => 'https://wa.me/522841241113?text=' + encodeURIComponent(t);
  const restantes = () => Math.max(0, MAX - uso().n);
  const estado = () => {
    const r = restantes(), fin = r === 0;
    quedan.textContent = fin ? 'Ya viste tus cinco ejemplos de hoy. Mañana puedes ver más, o escríbenos y lo platicamos.' : r === MAX ? 'Puedes ver cinco ejemplos al día.' : r === 1 ? 'Te queda un ejemplo por hoy.' : `Te quedan ${r} ejemplos por hoy.`;
    forma.querySelector('button[type=submit]').disabled = fin;
    $('limite').hidden = !fin;
  };
  const fallo = (campo, msj) => {
    for (const c of ['giro', 'nombre']) $(c).setAttribute('aria-invalid', c === campo);
    error.textContent = msj || '';
    if (campo) $(campo).focus();
  };
  const medir = () => { const d = marco.contentDocument; if (d?.body) marco.style.height = Math.ceil(d.body.getBoundingClientRect().height) + 'px'; };
  marco.addEventListener('load', () => { medir(); marco.contentDocument?.fonts?.ready.then(medir); });
  addEventListener('resize', medir);
  const pintar = () => { marco.srcdoc = sitio(actual.g, actual.nombre, actual.estilo); };

  forma.addEventListener('submit', e => {
    e.preventDefault();
    const giro = limpio($('giro').value), nombre = limpio($('nombre').value), mal = revisar(giro, nombre);
    if (mal) { if (mal[2]) contar('ejemplo-rechazado-' + mal[2], 'rechazado, ' + mal[2]); return fallo(...mal); }
    fallo();
    if (!restantes()) return estado();
    gastar(); estado();
    if (!restantes()) contar('ejemplo-limite', 'llegó al límite del día');
    const k = buscar(giro), g = k ? G[k] : OTRO;
    actual = { g, nombre, estilo: g.e };
    $('titulo').textContent = nombre ? `Así podría verse ${nombre}.` : 'Así podría verse tu negocio.';
    $('detalle').textContent = k ? 'Es un punto de partida. El tuyo llevaría tus fotos, tus textos, tus precios y tus colores.' : 'Todavía no tenemos un ejemplo para ese giro, así que te mostramos uno general. El tuyo lo haríamos con tus fotos, tus textos y tus colores.';
    $('quiero').href = wa(`Hola, vi el sitio de ejemplo para mi negocio${nombre ? ` "${nombre}"` : ''} (${giro}). Quiero un sitio así.`);
    const pag = $('pagina'); pag.hidden = !g.pag; if (g.pag) pag.href = `/sitios-web-para-${g.pag}.html`;
    res.hidden = false; pintar();
    contar('ejemplo-giro-' + (k || 'sin-reconocer'), k || 'giro sin reconocer');
    $('titulo').focus({ preventScroll: true });
    res.scrollIntoView();
  });
  $('estilo').addEventListener('click', () => { actual.estilo = (actual.estilo + 1) % 3; pintar(); });
  $('vista').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    for (const x of $('vista').children) x.setAttribute('aria-pressed', x === b);
    caja.classList.toggle('movil', b.dataset.v === 'movil'); medir();
  });
  $('otra').addEventListener('click', () => { forma.scrollIntoView({ block: 'center' }); $('giro').select(); });
  document.querySelector('.ideas').addEventListener('click', e => { if (e.target.matches('button')) { $('giro').value = e.target.textContent; fallo(); $('giro').focus(); } });
  estado();
}
