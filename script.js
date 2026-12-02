/**
 * prompi — Medio de Comunicación Deportivo (Argentina)
 * Interactividad:
 * 1. Cambio de pestañas en Tabla de Posiciones / Resultados
 * 2. Lector editorial completo al hacer clic en cualquiera de las 12 noticias
 * 3. Avisos institucionales en footer
 */

const STORIES = {
  1: {
    section: 'SELECCIÓN ARGENTINA',
    title: 'Scaloni prueba un tridente inédito en Ezeiza para cerrar el año invicto ante su gente en el Monumental',
    subtitle: 'El cuerpo técnico ensayó con Julián Álvarez, Lautaro Martínez y Lionel Messi juntos desde el arranque en el último entrenamiento previo a la doble jornada.',
    meta: 'Por Redacción prompi · Predio Lionel Andrés Messi, Ezeiza · Hace 18 min',
    img: 'assets/news-seleccion.jpg',
    paragraphs: [
      'Con la clasificación encaminada y el liderazgo firme en las Eliminatorias Sudamericanas, Lionel Scaloni aprovechó el penúltimo ensayo en Ezeiza para probar una disposición ofensiva poco habitual: sostener juntos desde el primer minuto a Julián Álvarez, Lautaro Martínez y Lionel Messi, respaldados por un mediocampo de mucha dinámica.',
      'Rodrigo De Paul, Enzo Fernández y Alexis Mac Allister completaron la línea de volantes durante los cuarenta minutos de fútbol formal frente al sparring juvenil. La idea del cuerpo técnico pasa por presionar alto en la salida rival y generar superioridad por dentro cuando Messi se recueste entre líneas.',
      'En el fondo, la defensa volvería a contar con Nahuel Molina, Cristian Romero, Nicolás Otamendi y Nicolás Tagliafico, mientras Emiliano Martínez custodia el arco. Se espera un Estadio Más Monumental con entradas agotadas para despedir el calendario oficial de la Albiceleste.'
    ]
  },
  2: {
    section: 'FÚTBOL · LIGA PROFESIONAL',
    title: 'River acelera por dos refuerzos de jerarquía antes del cierre del libro de pases',
    subtitle: 'La secretaría técnica abrió conversaciones formales por un volante mixto y un lateral izquierdo que actúan en el fútbol brasileño.',
    meta: 'Por Tomás Etcheverry · Núñez, Buenos Aires · Hace 42 min',
    img: 'assets/news-river.jpg',
    paragraphs: [
      'Con el objetivo de potenciar las bandas y sumar recambio de mitad de cancha hacia adelante, la dirigencia de River Plate intensificó en las últimas horas los contactos por dos futbolistas con presente en el Brasileirao. Ambos nombres cuentan con el visto bueno directo del cuerpo técnico.',
      'En Núñez buscan evitar negociaciones extensas y apuntan a cerrar un préstamo con obligación de compra sujeta a objetivos, o bien adquirir un porcentaje mayoritario de la ficha. La prioridad inmediata pasa por incorporar un mediocampista con ida y vuelta que pueda alternar en la doble competencia.',
      'Mientras tanto, el plantel continúa su preparación semanal en el River Camp tras el triunfo 2-1 sobre Talleres, resultado que lo mantiene firme en zona de clasificación directa a la próxima edición de la Copa Libertadores.'
    ]
  },
  3: {
    section: 'FÚTBOL · LIGA PROFESIONAL',
    title: 'Boca recupera piezas clave en la defensa para visitar a Rosario Central en Arroyito',
    subtitle: 'Tras superar molestias musculares, la zaga central trabajó a la par del grupo y volvería al once titular el domingo por la noche.',
    meta: 'Por Redacción prompi · Casa Amarilla · Hace 1 h',
    img: 'assets/news-boca.jpg',
    paragraphs: [
      'Buenas noticias en el entrenamiento matutino de Boca Juniors: los dos zagueros titulares respondieron sin inconvenientes a las cargas físicas de la práctica y estarán a disposición para viajar rumbo a Rosario en un duelo determinante por las copas internacionales.',
      'El cuerpo técnico probó además con línea de cuatro en el fondo y doble cinco de marca y distribución, buscando neutralizar la velocidad por afuera del conjunto canalla en el Gigante de Arroyito.',
      'La delegación partirá el sábado por la tarde tras la última sesión de pelota parada en el predio de Ezeiza.'
    ]
  },
  4: {
    section: 'COPA LIBERTADORES',
    title: 'Racing defendió la ventaja en Avellaneda y se metió entre los cuatro mejores del continente',
    subtitle: 'Con un Cilindro colmado de bote a bote, la Academia sostuvo el cero en el complemento y espera rival brasileño en semifinales.',
    meta: 'Por Martín Alarcón · Avellaneda · Hace 2 h',
    img: 'assets/news-racing.jpg',
    paragraphs: [
      'Noche inolvidable en el Estadio Presidente Perón. Racing Club jugó con inteligencia táctica, golpeó en los momentos justos y cerró cada circuito de pase visitante para abrochar su clasificación a las semifinales de la Copa Libertadores.',
      'El orden defensivo en bloque medio y la solidaridad de sus extremos para retroceder fueron determinantes durante el último cuarto de hora, cuando la visita arriesgó con cuatro delanteros en cancha.',
      'La Academia aguarda ahora la confirmación de las fechas de ida y vuelta para volver a ilusionarse con levantar el trofeo más codiciado de Sudamérica.'
    ]
  },
  5: {
    section: 'FÚTBOL EUROPEO',
    title: 'Mac Allister y Dibu Martínez brillaron en otra jornada vibrante de la Premier League',
    subtitle: 'El mediocampista manejó los tiempos del triunfo en Anfield y el arquero marplatense respondió con tres tapadas decisivas.',
    meta: 'Corresponsalía Europa · Liverpool / Birmingham · Hace 2 h',
    img: 'assets/news-europa.jpg',
    paragraphs: [
      'Los campeones del mundo volvieron a ser protagonistas estelares en Inglaterra. En Anfield, Alexis Mac Allister firmó una actuación sobresaliente con un 93% de precisión en pases progresivos y un remate de media distancia que encaminó la victoria.',
      'En paralelo, Emiliano Martínez volvió a sostener la valla invicta con tres intervenciones de enorme mérito ante remates a quemarropa en el área chica, reafirmando su condición de referente indiscutido en Birmingham.',
      'Ambos futbolistas viajarán a Buenos Aires el próximo lunes para sumarse a la concentración de la Selección Argentina.'
    ]
  },
  6: {
    section: 'TENIS · ATP TOUR',
    title: 'Francisco Cerúndolo dio el golpe en polvo de ladrillo y avanzó a semifinales',
    subtitle: 'El tenista porteño remontó un set adverso con un revés agresivo y mañana enfrentará al segundo favorito del cuadro.',
    meta: 'Tenis prompi · Hace 3 h',
    img: 'assets/news-tenis.jpg',
    paragraphs: [
      'En dos horas y veintidós minutos de tenis de alto vuelo sobre polvo de ladrillo, Francisco Cerúndolo revirtió un inicio complicado para imponerse por 4-6, 6-3 y 6-2 frente a uno de los jugadores más regulares del circuito europeo.',
      'La clave estuvo en la profundidad de sus devoluciones sobre el segundo servicio rival y en la solidez con su derecha invertida para dominar el centro de la cancha.',
      'Con este triunfo, el argentino asegura escalar al menos tres posiciones en el ranking ATP publicado el próximo lunes.'
    ]
  },
  7: {
    section: 'BÁSQUET · LIGA NACIONAL',
    title: 'Instituto y Quimsa reeditaron un duelo de playoffs en Córdoba con un cierre para el infarto',
    subtitle: 'Un triple desde la esquina a cuatro segundos de la chicharra selló el 88-86 definitivo ante un Ángel Sandrín colmado.',
    meta: 'Crónica en Córdoba · Por Redacción prompi · Hace 3 h',
    img: 'assets/news-basquet.jpg',
    paragraphs: [
      'Alta Córdoba vivió una verdadera batalla basquetbolística entre dos de los máximos animadores de la Liga Nacional. Instituto y Quimsa alternaron el liderazgo del tanteador en diez oportunidades durante el último cuarto.',
      'Cuando todo indicaba que el encuentro se definiría en tiempo suplementario, una circulación rápida de perímetro dejó liberado al escolta albirrojo en la esquina derecha para clavar el triple del 88-86 a cuatro segundos del cierre.',
      'Con la victoria, la Gloria consolida su récord en casa y se perfila como candidato directo al número uno de la fase regular.'
    ]
  },
  8: {
    section: 'ASCENSO · PRIMERA NACIONAL',
    title: 'San Martín de Tucumán se hizo fuerte en La Ciudadela y quedó como único escolta de la zona',
    subtitle: 'Con dos goles en el segundo tiempo, el conjunto tucumano estiró a siete partidos su invicto como local y mete presión en la cima.',
    meta: 'San Miguel de Tucumán · Hace 4 h',
    img: 'assets/news-ascenso.jpg',
    paragraphs: [
      'Empujado por una multitud en La Ciudadela, San Martín de Tucumán resolvió un encuentro áspero con eficacia en la segunda mitad y se trepó al segundo escalón de la tabla.',
      'El Santo sostuvo el ritmo físico hasta el minuto noventa y encontró en sus laterales la llave para desnivelar por afuera.',
      'La próxima fecha visitará un reducto exigente en busca de descontar los dos puntos que lo separan de la punta.'
    ]
  },
  9: {
    section: 'FÚTBOL · LIGA PROFESIONAL',
    title: 'Independiente ajusta la pelota parada antes de recibir a San Lorenzo en Avellaneda',
    subtitle: 'El entrenador dedicó la mañana en Villa Domínico a ensayar marcas en córners defensivos y variantes en ataque por las bandas.',
    meta: 'Avellaneda · Hace 5 h',
    img: 'assets/news-rojo.jpg',
    paragraphs: [
      'Con el clásico ante San Lorenzo en el horizonte del domingo en el Libertadores de América - Ricardo Enrique Bochini, el plantel de Independiente realizó una práctica enfocada en los detalles tácticos.',
      'El técnico probó dos esquemas en ofensiva para ganar peso dentro del área rival y mantener la solidez defensiva que viene mostrando como local.',
      'Las entradas para socios ya superaron el 90% de disponibilidad habilitada.'
    ]
  },
  10: {
    section: 'SELECCIÓN ARGENTINA · SUB-20',
    title: 'La Sub-20 inicia una nueva semana de amistosos preparatorios en el predio de Ezeiza',
    subtitle: 'Tres juveniles que ya sumaron minutos este semestre en Primera División integran la lista de citados para los ensayos.',
    meta: 'Ezeiza · Hace 5 h',
    img: 'assets/news-sub20.jpg',
    paragraphs: [
      'La Selección Argentina Sub-20 retomó las actividades de cara a los compromisos internacionales de verano con una nómina de veinticuatro futbolistas del ámbito local.',
      'Se destacan tres volantes ofensivos que tuvieron rodaje reciente en la Liga Profesional y aportan experiencia competitiva a un grupo en plena consolidación.'
    ]
  },
  11: {
    section: 'TENIS · COPA DAVIS',
    title: 'Argentina ya tiene sede y superficie confirmadas para la próxima serie de local en Palermo',
    subtitle: 'El capitán nacional celebrará la vuelta al polvo de ladrillo al aire libre en el Buenos Aires Lawn Tennis Club.',
    meta: 'Palermo, CABA · Hace 6 h',
    img: 'assets/news-davis.jpg',
    paragraphs: [
      'La Asociación Argentina de Tenis oficializó que el tradicional estadio del Buenos Aires Lawn Tennis Club albergará la próxima eliminatoria de Copa Davis sobre polvo de ladrillo.',
      'La elección de la superficie apunta a potenciar el juego de base de los singlistas argentinos frente a un conjunto europeo que prefiere canchas rápidas.'
    ]
  },
  12: {
    section: 'AUTOMOVILISMO · FÓRMULA 1',
    title: 'Colapinto completó pruebas aerodinámicas clave y apunta a meterse entre los diez mejores',
    subtitle: 'El piloto bonaerense marcó buenos parciales en el segundo sector con compuesto medio y confía en el ritmo de carrera.',
    meta: 'Automovilismo prompi · Hace 6 h',
    img: 'assets/news-f1.jpg',
    paragraphs: [
      'Durante las tandas libres de este viernes, Franco Colapinto cumplió con el programa completo de evaluación aerodinámica y tandas largas con tanque lleno.',
      'El corredor argentino destacó la estabilidad del tren delantero en curvas de media velocidad y se mostró optimista de cara a la sesión clasificatoria.'
    ]
  },
  13: {
    section: 'FÚTBOL · LIGA PROFESIONAL',
    title: 'Vélez sostiene la cima en Liniers tras un triunfo clave que lo acerca al título',
    subtitle: 'El Fortín sacó tres puntos de oro ante Huracán con un Amalfitani colmado y depende de sí mismo en el cierre.',
    meta: 'Liniers, CABA · Hace 3 h',
    img: 'assets/news-velez.jpg',
    paragraphs: [
      'En una tarde eléctrica en el Estadio José Amalfitani, Vélez Sarsfield defendió el liderazgo de la Liga Profesional con un trabajado 1-0 frente a Huracán.',
      'La presión alta tras pérdida y la seguridad en el juego aéreo permitieron al conjunto de Liniers sostener la ventaja mínima y sacarle tres puntos de distancia a su escolta.'
    ]
  },
  14: {
    section: 'COPA ARGENTINA',
    title: 'El Kempes recibirá una semifinal vibrante con ambas hinchadas en Córdoba',
    subtitle: 'La organización confirmó el operativo policial y el reparto de cabeceras para definir al primer finalista federal.',
    meta: 'Córdoba · Hace 4 h',
    img: 'assets/news-kempes.jpg',
    paragraphs: [
      'El Estadio Mario Alberto Kempes volverá a ser escenario de una definición apasionante por Copa Argentina, con más de cincuenta mil espectadores distribuidos entre ambas parcialidades.',
      'Las puertas se abrirán tres horas antes del pitazo inicial bajo un operativo coordinado en los principales accesos de la capital cordobesa.'
    ]
  },
  15: {
    section: 'FÚTBOL INTERNACIONAL · CHAMPIONS',
    title: 'Real Madrid y Manchester City chocan en una noche decisiva en el Bernabéu',
    subtitle: 'El cruce de gigantes europeos pone en juego el liderazgo de la fase y enfrenta a dos máximos candidatos al trofeo.',
    meta: 'Madrid, España · Hace 5 h',
    img: 'assets/news-champions.jpg',
    paragraphs: [
      'El Santiago Bernabéu se prepara para otro capítulo de alto voltaje entre Real Madrid y Manchester City por la UEFA Champions League.',
      'Con estilos opuestos y figuras desequilibrantes en ambos planteles, el partido promete ritmo intenso desde el primer cuarto de hora.'
    ]
  },
  16: {
    section: 'FÚTBOL INTERNACIONAL · SERIE A',
    title: 'Lautaro Martínez lidera el ataque del Inter en San Siro para defender la punta',
    subtitle: 'El delantero argentino suma seis goles en sus últimos cinco partidos y encabeza la ilusión nerazzurra en Italia.',
    meta: 'Milán, Italia · Hace 5 h',
    img: 'assets/news-seriea.jpg',
    paragraphs: [
      'En gran momento goleador, Lautaro Martínez volverá a ser la referencia ofensiva del Inter en el Estadio Giuseppe Meazza ante un rival directo por puestos europeos.',
      'El capitán albiceleste atraviesa una racha implacable dentro del área y busca estirar su ventaja en la tabla de máximos artilleros del Calcio.'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initStandingsTabs();
  initArticleModal();
  initLegalNotice();
});

/* ==========================================================================
   1. PESTAÑAS DE TABLA DE POSICIONES Y RESULTADOS
   ========================================================================== */
function initStandingsTabs() {
  const tabs = document.querySelectorAll('.widget-tab');
  const panels = document.querySelectorAll('.widget-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-panel');

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panelEl = document.getElementById(`panel-${target}`);
      if (panelEl) panelEl.classList.add('active');
    });
  });
}

/* ==========================================================================
   2. LECTOR EDITORIAL AL CLICKEAR NOTICIAS O ENLACES DE SECCIONES DEL FOOTER
   ========================================================================== */
function initArticleModal() {
  const modal = document.getElementById('article-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');

  const mSection = document.getElementById('modal-section');
  const mTitle = document.getElementById('modal-title');
  const mSubtitle = document.getElementById('modal-subtitle');
  const mMeta = document.getElementById('modal-meta');
  const mImg = document.getElementById('modal-img');
  const mBody = document.getElementById('modal-body');

  if (!modal) return;

  const openStory = (storyId) => {
    const story = STORIES[storyId];
    if (!story) return;

    mSection.textContent = story.section;
    mTitle.textContent = story.title;
    mSubtitle.textContent = story.subtitle;
    mMeta.textContent = story.meta;
    mImg.style.display = 'block';
    mImg.src = story.img;
    mImg.alt = story.title;
    mBody.innerHTML = story.paragraphs.map(p => `<p>${p}</p>`).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.news-card[data-story] .news-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const card = link.closest('.news-card');
      const id = card ? card.getAttribute('data-story') : null;
      if (id) openStory(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* ==========================================================================
   3. ENLACES LEGALES E INSTITUCIONALES DEL FOOTER
   ========================================================================== */
function initLegalNotice() {
  const modal = document.getElementById('article-modal');
  const mSection = document.getElementById('modal-section');
  const mTitle = document.getElementById('modal-title');
  const mSubtitle = document.getElementById('modal-subtitle');
  const mMeta = document.getElementById('modal-meta');
  const mImg = document.getElementById('modal-img');
  const mBody = document.getElementById('modal-body');

  const legalDocs = {
    redaccion: {
      section: 'INSTITUCIONAL · prompi',
      title: 'Redacción Central prompi',
      subtitle: 'Periodismo deportivo independiente desde Buenos Aires hacia toda la Argentina.',
      body: ['Nuestro equipo de cronistas, analistas y corresponsales cubre diariamente la Liga Profesional, el Ascenso, la Selección Argentina, las copas internacionales y las principales disciplinas polideportivas.', 'Dirección editorial: Av. Corrientes 1420, Ciudad Autónoma de Buenos Aires · Contacto: redaccion@prompi.com.ar.']
    },
    publicidad: {
      section: 'COMERCIAL · prompi',
      title: 'Publicidad & Espacios Patrocinados',
      subtitle: 'Pautá en prompi a través de formatos display de alto impacto sin interrumpir la lectura.',
      body: ['Ofrecemos espacios leaderboard superiores, módulos laterales y banners in-feed segmentados por audiencia deportiva argentina.', 'Para solicitar nuestro Media Kit actualizado escribí a comercial@prompi.com.ar.']
    },
    terminos: {
      section: 'LEGALES · prompi',
      title: 'Términos y Condiciones de Uso',
      subtitle: 'Condiciones generales de acceso y reproducción de contenidos periodísticos.',
      body: ['Todos los artículos, crónicas, tablas estadísticas y marcas gráficas publicados en prompi pertenecen a prompi Medios Deportivos S.A.', 'Los espacios publicitarios son gestionados por anunciantes externos y prompi no realiza venta directa ni comercio electrónico en su portal informativo.']
    },
    privacidad: {
      section: 'LEGALES · prompi',
      title: 'Política de Privacidad',
      subtitle: 'Tratamiento de datos de navegación conforme a la Ley 25.326 de Protección de Datos Personales.',
      body: ['prompi no recopila información bancaria ni datos sensibles de lectura. Los enlaces publicitarios dirigen exclusivamente a los sitios oficiales de cada marca anunciante.']
    },
    contacto: {
      section: 'CONTACTO · prompi',
      title: 'Contacto Comercial y Prensa',
      subtitle: 'Vías oficiales de comunicación con nuestro medio.',
      body: ['Redacción periodística: redaccion@prompi.com.ar · Pauta y auspicios: comercial@prompi.com.ar · Teléfono de mesa de noticias: (011) 5218-4400.']
    }
  };

  document.querySelectorAll('.legal-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.getAttribute('data-legal');
      const doc = legalDocs[key];
      if (!doc || !modal) return;

      mSection.textContent = doc.section;
      mTitle.textContent = doc.title;
      mSubtitle.textContent = doc.subtitle;
      mMeta.textContent = 'prompi Medios Deportivos S.A. · Buenos Aires, Argentina';
      mImg.style.display = 'none';
      mBody.innerHTML = doc.body.map(p => `<p>${p}</p>`).join('');

      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      const resetImg = () => { mImg.style.display = 'block'; };
      document.getElementById('modal-close')?.addEventListener('click', resetImg, { once: true });
      document.getElementById('modal-backdrop')?.addEventListener('click', resetImg, { once: true });
    });
  });
}
