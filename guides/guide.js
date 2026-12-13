/*
 * Language switch for the install guides. English lives in the HTML; this file holds the
 * Spanish text. The choice is shared with the home page (same localStorage key).
 */
(function () {
  var ES = {
    /* ---- shared by every guide ---- */
    'g.skip': 'Saltar al contenido',
    'g.home': '← salchi',
    'g.homeAria': 'Volver a la página de Salchi',
    'g.get': 'Consigue Salchi',
    'g.install': '📥 Instalación',
    'g.first': '👋 La primera vez que lo abras',
    'g.firstIntro': 'Salchi te pregunta dos cosas, y luego ya puedes cambiarlas cuando quieras en ⚙️ ajustes:',
    'g.firstLang': '<b>Tu idioma.</b> Habla 46 idiomas y el tuyo ya viene marcado.',
    'g.firstWhere': '<b>Dónde guardar tus tareas:</b>',
    'g.pathLocal': '💾 En este ordenador',
    'g.pathLocalText': 'Sin cuentas ni configuración: empiezas ya. Tus tareas no salen de aquí.',
    'g.pathNotion': '☁️ En Notion',
    'g.pathNotionText': 'La misma lista en todos tus ordenadores y en el móvil. Unos 3 minutos para conectarlo, una sola vez.',
    'g.local': '💾 Tareas en este ordenador',
    'g.localText': 'Elige <b>En este ordenador</b> y ya está: escribe en <b>apuntar algo…</b> y pulsa <kbd>Intro</kbd>. No hay cuentas ni nada que configurar, y nada sale de tu ordenador.',
    'g.localCal': '<b>Google Calendar:</b> haz clic derecho en una tarea con fecha → <b>Añadir a Google Calendar</b>. Se abre el navegador con el evento ya relleno (título, día y hora): solo tienes que darle a <b>Guardar</b>. La sincronización automática necesita Notion, porque algo tiene que funcionar en la nube mientras tu ordenador está apagado.',
    'g.notion': '☁️ Tareas en Notion',
    'g.notionIntro': 'Elige <b>En Notion</b> y Salchi abre sus ⚙️ ajustes para conectarlo (una sola vez, unos 3 minutos):',
    'g.notionToken': 'Ve a <a href="https://www.notion.so/profile/integrations">notion.so/profile/integrations</a> → <b>Nueva integración</b>. Elige <b>Interna</b>, llámala <i>Salchi</i> y copia el token (empieza por <code>ntn_</code>).',
    'g.notionPage': 'En Notion, crea una página vacía, por ejemplo <i>Salchi</i>, y en <b>••• → Conexiones</b> añade tu integración <i>Salchi</i>.',
    'g.notionLink': 'Copia el enlace de la página (<b>••• → Copiar enlace</b>).',
    'g.notionPaste': 'En Salchi, pega el <b>token</b> y, en <b>Enlace de la página de Notion</b>, el enlace. Pulsa <b>Conectar</b>. Salchi crea la lista <i>Salchi</i> dentro de la página.',
    'g.notionSecond': '<b>¿Otro ordenador?</b> Pega <b>el mismo token y el mismo enlace</b>. Salchi encuentra la lista que ya existe y los dos ordenadores la comparten: lo que apuntes en uno aparece en el otro en unos 20 segundos.',
    'g.notionCal': '<b>Google Calendar:</b> configura una vez el <a href="https://github.com/claudialbombin/salchi-helper/tree/main/GoogleCalendar">pequeño script</a> (unos 3 minutos). Desde entonces, cada tarea con fecha aparece en un calendario <i>Salchi 🐕</i>, se mueve si cambias la fecha y desaparece al tacharla. Funciona en los servidores de Google, así que sigue funcionando con tu ordenador apagado.',
    'g.use': '🐕 Cómo se usa',
    'g.useHover': 'Pasa el ratón por el perro',
    'g.useHoverText': 'Se abre la lista; aléjate y se vuelve a plegar.',
    'g.useDrag': 'Arrastra el perro o la cabecera de la lista',
    'g.useDragText': 'Mueve a Salchi a cualquier sitio, incluso pegado al borde de la pantalla.',
    'g.useType': 'Escribe en <b>apuntar algo…</b> y pulsa <kbd>Intro</kbd>',
    'g.useTypeText': 'Añade una tarea.',
    'g.useCircle': 'Haz clic en el círculo',
    'g.useCircleText': 'Tacha la tarea.',
    'g.useDate': 'El 📅 junto a la caja de texto, o el de cada tarea',
    'g.useDateText': 'Le pone fecha (y hora, si quieres). Las atrasadas se ponen en rojo y las de hoy en naranja, y la lista se ordena sola.',
    'g.useRight': 'Clic derecho en una tarea',
    'g.useRightText': 'Todas las acciones: <b>Hecho</b>, <b>Cambiar fecha…</b>, <b>Quitar fecha</b> y, según dónde guardes tus tareas, <b>Abrir en Notion</b>, <b>Abrir en Google Calendar</b>, <b>Añadir a Google Calendar</b> o <b>Borrar</b>.',
    'g.usePin': '📌 Fijar',
    'g.usePinText': 'Deja la lista abierta.',
    'g.useBadge': 'Un ❗ rojo en el perro',
    'g.useBadgeText': 'Algo ha fallado: pasa el ratón para leer el mensaje.',
    'g.switch': '🔀 Cambiar entre Notion y este ordenador',
    'g.switchText': 'Abre ⚙️ ajustes y elige la otra opción en <b>Dónde guardar tus tareas</b>. Salchi se ofrece a <b>copiar tus tareas pendientes</b>: se copian, no se mueven, así que también se quedan donde estaban, y las que el otro lado ya tiene no se copian dos veces. Si no se puede llegar a Notion, no cambia nada.',
    'g.update': '🔄 Actualizar y desinstalar',
    'g.upgrade': '<b>¿Vienes de la versión 1.x?</b> Instala la nueva encima de la antigua: Salchi reconoce tus tareas guardadas o tu conexión con Notion y no te vuelve a preguntar.',
    'g.trouble': '🩺 Si algo falla',
    'g.troubleError': 'El perro tiene un “!” rojo y la lista muestra un error',
    'g.troubleErrorText': 'Pasa el ratón para leerlo. Casi siempre es una de estas: no hay conexión a internet; el token se pegó incompleto; o la página no está compartida con tu integración (<b>••• → Conexiones</b> en Notion).',
    'g.footerBack': '← Volver a Salchi',
    'g.footerMade': 'Hecho con 💛 por Claudia López Bombín',

    /* ---- shared by the Notion / no-Notion pages ---- */
    'g.fullGuides': 'Guías completas:',
    'n.calendar': '🗓️ Google Calendar',

    /* ---- Notion only ---- */
    'n.imgAlt': 'El perro salchicha llevando una tarea entre un portátil y un móvil',
    'n.title': 'Tus tareas en Notion',
    'n.subtitle': 'La misma lista en todos tus ordenadores y en el móvil, y sincronización automática con Google Calendar.',
    'n.intro': 'Cuando Salchi te pregunte dónde guardar tus tareas, elige <b>☁️ En Notion</b> (o cámbialo luego en ⚙️ ajustes → <b>Dónde guardar tus tareas</b>). Necesitas una cuenta gratuita de Notion y unos 3 minutos, una sola vez.',
    'n.other': '¿Prefieres algo más sencillo? <a href="../no-notion/">Guarda tus tareas en este ordenador</a>: sin cuenta y sin nada que configurar.',
    'n.desk': '🪟🐧 Conectar Notion en Windows y Linux',
    'n.mac': '🍎 Conectar Notion en un Mac',
    'n.several': '💻💻 En varios ordenadores',
    'n.phone': 'En el móvil, abre la lista en la app de Notion: es la misma lista.',
    'n.ai': '🤖 Asistentes de IA',
    'n.aiText': 'Un asistente conectado a tu Notion (como Claude) puede añadir tareas a tu lista por ti: aparecen en Salchi como cualquier otra.',
    'n.troubleList': 'Salchi ha creado una lista nueva en vez de usar la mía',
    'n.troubleListText': 'Pega el enlace de la <b>página</b> que contiene la lista <i>Salchi</i> (en Windows y Linux), o el enlace de la propia lista (en un Mac), y comprueba que esa página está compartida con la misma integración.',

    /* ---- this computer only ---- */
    'l.imgAlt': 'El perro salchicha guardando tareas en una caja de este ordenador',
    'l.title': 'Tus tareas en este ordenador',
    'l.subtitle': 'Sin cuenta, sin nada que configurar, y nada sale de tu ordenador.',
    'l.intro': 'Cuando Salchi te pregunte dónde guardar tus tareas, elige <b>💾 En este ordenador</b> (<b>En este Mac</b> en un Mac). Y ya está: escribe en <b>apuntar algo…</b> y pulsa <kbd>Intro</kbd>.',
    'l.other': '¿Quieres la misma lista en varios ordenadores y en el móvil? <a href="../notion/">Guarda tus tareas en Notion</a>.',
    'l.where': '📁 Dónde se guardan tus tareas',
    'l.history': 'Las tareas que tachas se quedan en un historial dentro del mismo archivo, así que no se pierde nada.',
    'l.delete': '🗑️ Borrar tareas',
    'l.deleteText': 'Pasa el ratón por una tarea y pulsa su <b>✕</b>, o haz clic derecho → <b>Borrar</b>. Las borradas desaparecen para siempre; las tachadas van al historial.',

    /* ---- Mac ---- */
    'mac.title': 'Salchi para Mac',
    'mac.subtitle': 'Una app nativa de macOS, para chip Apple e Intel. macOS 13 o posterior.',
    'mac.imgAlt': 'Salchi flotando sobre un escritorio de Mac, con su contador en la barra de menús',
    'mac.download': 'Descargar Salchi-mac.zip',
    'mac.step1': 'Descarga <b>Salchi-mac.zip</b>, ábrelo con doble clic y arrastra <b>Salchi</b> a <b>Aplicaciones</b>.',
    'mac.step2': 'Ábrelo. La primera vez, macOS bloquea las apps de desarrolladores no identificados: ve a <b>Ajustes del Sistema → Privacidad y seguridad</b>, baja hasta abajo y pulsa <b>Abrir igualmente</b>. Solo hace falta una vez.',
    'mac.step3': 'Salchi aparece en la esquina inferior derecha, con un <code>🐕</code> en la barra de menús. Activa <b>Abrir al iniciar sesión</b> en ⚙️ ajustes si lo quieres todos los días.',
    'mac.build': '<b>¿Tienes el código?</b> En la carpeta <code>Mac</code> del repositorio, ejecuta <code>./build_app.sh</code>: crea <code>Salchi.app</code> y una copia para compartir, <code>Salchi-mac.zip</code>.',
    'mac.localWhere': 'Tus tareas se guardan en <code>~/Library/Application Support/Salchi/tasks.json</code>.',
    'mac.notionToken': 'Ve a <a href="https://www.notion.so/profile/integrations">notion.so/profile/integrations</a> → <b>Nueva integración</b>. Elige <b>Interna</b>, llámala <i>Salchi</i> y copia el token (empieza por <code>ntn_</code>).',
    'mac.notionDb': 'Elige la base de datos de Notion donde vivirán tus tareas: si ya usas Salchi en Windows o Linux, abre la lista <i>Salchi</i> que creó dentro de tu página; si empiezas de cero, crea una base de datos con una columna de título llamada <b>Tarea</b> y una casilla llamada <b>Hecho</b> (Salchi añade solo las columnas de fecha).',
    'mac.notionShare': 'En esa base de datos: <b>••• → Conexiones</b> → añade tu integración <i>Salchi</i>, y copia su enlace (<b>••• → Copiar enlace</b>).',
    'mac.notionPaste': 'En Salchi, pega el <b>token</b> y, en <b>ID o enlace de la base de datos</b>, el enlace. Pulsa <b>Conectar</b>. El token se guarda en el Llavero de tu Mac.',
    'mac.updateText': '<b>Actualizar:</b> descarga el zip nuevo y sustituye la app en Aplicaciones. Se conservan tus tareas y ajustes.',
    'mac.uninstallText': '<b>Desinstalar:</b> sal de Salchi desde el <code>🐕</code> de la barra de menús y arrastra la app de Aplicaciones a la Papelera.',
    'mac.oldApp': 'Si tenías <i>Salchi sin Notion</i> en Aplicaciones, ya no hace falta: puedes borrarla.',
    'mac.troubleOpen': '“No se puede abrir Salchi porque Apple no puede comprobarla”',
    'mac.troubleOpenText': 'Ve a <b>Ajustes del Sistema → Privacidad y seguridad</b> y pulsa <b>Abrir igualmente</b>. Hace falta una vez, porque la app no está firmada por un desarrollador registrado de Apple.',
    'mac.troubleBuild': 'Al compilar sale un error de “module cache path”',
    'mac.troubleBuildText': 'La carpeta se movió después de compilar. El script limpia la caché y lo reintenta solo; si aun así falla, borra la carpeta <code>.build</code> y vuelve a ejecutarlo.',

    /* ---- Windows ---- */
    'win.title': 'Salchi para Windows',
    'win.subtitle': 'Un instalador de un clic, sin permisos de administrador. Windows 10 y 11.',
    'win.imgAlt': 'Salchi flotando sobre un escritorio de Windows, con su icono en el área de notificación',
    'win.download': 'Descargar Salchi-Setup.exe',
    'win.step1': 'Descarga <b>Salchi-Setup.exe</b> y ábrelo con doble clic.',
    'win.step2': 'Si Windows dice <i>“Windows protegió su PC”</i>, pulsa <b>Más información → Ejecutar de todas formas</b>. Aparece porque el instalador no está firmado con un certificado de pago; solo pasa una vez.',
    'win.step3': 'Elige el idioma de Salchi en el menú que aparece (el tuyo ya viene marcado) y pulsa <b>OK</b>.',
    'win.step4': 'Y ya está: sin asistente ni contraseña de administrador. Salchi aparece en la esquina inferior derecha y en el área de notificación, y se abre al iniciar Windows (puedes quitarlo en ⚙️ ajustes).',
    'win.firstLang': '<b>Tu idioma</b> ya lo eligiste en el instalador. Habla 46 idiomas.',
    'win.localWhere': 'Tus tareas se guardan en <code>%APPDATA%\\Salchi\\tasks.json</code>.',
    'win.updateText': '<b>Actualizar:</b> ejecuta el instalador nuevo; sustituye la versión anterior y conserva tus tareas y ajustes.',
    'win.uninstallText': '<b>Desinstalar:</b> <b>Configuración → Aplicaciones → Aplicaciones instaladas → Salchi → Desinstalar</b>.',
    'win.dataText': '<b>Tus datos:</b> <code>%APPDATA%\\Salchi\\</code> (el token de Notion va cifrado con la protección de datos de Windows).',
    'win.troubleDog': 'No veo al perro',
    'win.troubleDogText': 'Haz clic en el icono del perro junto al reloj (puede estar escondido bajo la flecha <b>^</b>) para volver a mostrarlo.',
    'win.troubleSmart': 'SmartScreen no me deja ejecutarlo',
    'win.troubleSmartText': 'Pulsa primero <b>Más información</b>: el botón <b>Ejecutar de todas formas</b> solo aparece después.',

    /* ---- Linux ---- */
    'linux.title': 'Salchi para Linux',
    'linux.subtitle': 'Un .deb para Ubuntu, Debian y Mint, y un AppImage para cualquier otra distribución. x86_64, X11 y Wayland.',
    'linux.imgAlt': 'Instalando Salchi desde una terminal de Linux mientras el perro salchicha teclea',
    'linux.downloadDeb': 'Descargar .deb',
    'linux.downloadAppImage': 'Descargar AppImage',
    'linux.deb': '<b>Ubuntu, Debian, Linux Mint (.deb):</b> descarga <b>salchi_amd64.deb</b> e instálalo con <code>sudo apt install ./salchi_amd64.deb</code>, o ábrelo con doble clic y elige <b>Instalar</b>. Luego abre <b>Salchi</b> desde el menú de aplicaciones.',
    'linux.appimage': '<b>Cualquier otra distribución (AppImage):</b> descarga <b>Salchi.AppImage</b>, hazlo ejecutable con <code>chmod +x Salchi.AppImage</code> (o clic derecho → <b>Propiedades → Permitir ejecutar como programa</b>) y ábrelo con doble clic.',
    'linux.after': 'Salchi aparece en la esquina inferior derecha y en la bandeja del sistema, y se abre al iniciar sesión (puedes quitarlo en ⚙️ ajustes).',
    'linux.localWhere': 'Tus tareas se guardan en <code>~/.config/Salchi/tasks.json</code>.',
    'linux.updateText': '<b>Actualizar:</b> instala el .deb nuevo encima del antiguo, o sustituye el archivo AppImage. Se conservan tus tareas y ajustes.',
    'linux.uninstallText': '<b>Desinstalar:</b> <code>sudo apt remove salchi</code> con el .deb (también quita su perfil de AppArmor), o borra el AppImage y <code>~/.config/autostart/salchi.desktop</code>.',
    'linux.troubleFuse': 'El AppImage no hace nada en Ubuntu 22.04 o anterior',
    'linux.troubleFuseText': 'Instala FUSE 2: <code>sudo apt install libfuse2</code>.',
    'linux.troubleTray': 'No veo el icono de la bandeja (GNOME)',
    'linux.troubleTrayText': 'Instala la extensión de GNOME <i>AppIndicator and KStatusNotifierItem Support</i>. Ubuntu ya la trae.',
    'linux.troubleWayland': 'Se abre pero la ventana no se mueve en Wayland',
    'linux.troubleWaylandText': 'Salchi funciona a través de XWayland, que viene en todos los escritorios Wayland importantes. Comprueba que XWayland no esté desactivado en tu compositor.',

    /* ---- page not found ---- */
    'e.imgAlt': 'Salchi, un perro salchicha tecleando en un escritorio diminuto',
    'e.title': 'Esta página no está',
    'e.text': 'Salchi ha olfateado por todas partes y no la encuentra. Puede que el enlace sea antiguo o esté mal escrito.',
    'e.back': 'Volver a Salchi',

    /* ---- legal pages ---- */
    'g.legal': 'Aviso legal',
    'g.privacy': 'Privacidad',
    'g.terms': 'Términos',
    'p.title': 'Privacidad',
    'x.draft': '<b>Borrador.</b> Este texto todavía no lo ha revisado un abogado. Última actualización: 13 de diciembre de 2026.',
    'p.who': 'Quién es responsable',
    'p.whoText': 'Claudia López Bombín, que hace Salchi como proyecto personal, gratuito y de código abierto. Contacto: [PENDIENTE: completar email de contacto].',
    'p.site': 'Esta web',
    'p.siteText': 'Esta web no pone cookies ni tiene analíticas, publicidad o formularios. Si eliges un idioma, tu navegador lo recuerda en su almacenamiento local (<code>salchi-lang</code>), solo para mostrarte la web en ese idioma. Se queda ahí hasta que borres los datos del sitio, y nunca se nos envía.',
    'p.hosting': 'La web y las descargas están alojadas en GitHub, una empresa de Estados Unidos, que registra la dirección IP de los visitantes por seguridad. La base legal es el interés legítimo en que la web sea segura y esté disponible. GitHub decide cuánto tiempo guarda esos registros y nosotros no tenemos acceso a ellos: consulta su <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">declaración de privacidad</a> (en inglés).',
    'p.contact': 'Si nos escribes',
    'p.contactText': 'Tu dirección y tu mensaje se usan solo para responderte, porque nos lo has pedido. Se guardan durante [PENDIENTE: completar cuánto tiempo]. Los avisos que abras <a href="https://github.com/claudialbombin/salchi-helper/issues">en GitHub</a> son públicos: no incluyas datos personales en ellos.',
    'p.app': 'La app Salchi',
    'p.appLocal': '<b>En este ordenador:</b> tus tareas se guardan en un archivo de tu ordenador y Salchi no las envía a quien desarrolla la app. Si usas «Añadir a Google Calendar», los datos de esa tarea se envían a Google al abrirse el enlace.',
    'p.appNotion': '<b>En Notion:</b> Salchi habla directamente con Notion usando el token que pegas, y guarda ese token en tu ordenador. Notion trata tus tareas según su propia política de privacidad. Si configuras el script opcional del calendario, funciona en tu propia cuenta de Google.',
    'p.rights': 'Tus derechos',
    'p.rightsText': 'Puedes pedir acceder a tus datos personales, corregirlos o suprimirlos, limitar su uso u oponerte a él, o recibir una copia para llevártela a otro sitio (portabilidad), escribiendo al contacto de arriba. Si estás en España, también puedes reclamar ante la <a href="https://www.aepd.es/">Agencia Española de Protección de Datos (AEPD)</a>.',
    'a.title': 'Aviso legal',
    'a.owner': 'Quién está detrás de esta web',
    'a.ownerList': '<li><b>Titular:</b> Claudia López Bombín</li><li><b>NIF:</b> [PENDIENTE: completar, si es obligatorio]</li><li><b>Dirección:</b> [PENDIENTE: completar]</li><li><b>Email:</b> [PENDIENTE: completar email de contacto]</li>',
    'a.what': 'Para qué sirve',
    'a.whatText': 'Presenta Salchi, una app gratuita de tareas, y explica cómo instalarla y usarla. Aquí no se vende nada ni hay publicidad.',
    'a.links': 'Otras webs',
    'a.linksText': 'Algunos enlaces llevan a webs de otras empresas, como GitHub, Notion o Google. Cada una tiene sus propias condiciones y su política de privacidad. Salchi es un proyecto independiente y no está afiliado a ellas.',
    'a.more': 'Más información',
    'a.moreText': 'Consulta también <a href="../privacidad/">Privacidad</a> y <a href="../terminos/">Términos</a>.',
    't.title': 'Términos y condiciones',
    't.what': 'Qué ofrece',
    't.whatText': 'Salchi es una app gratuita que mantiene tu lista de tareas a la vista en Mac, Windows y Linux. No hace falta registrarse ni pagar. Guardar las tareas en Notion necesita una cuenta de Notion, con sus propias condiciones.',
    't.licence': 'Usarla y compartirla',
    't.licenceText': 'Salchi se publica con la <a href="https://github.com/claudialbombin/salchi-helper/blob/main/LICENSE">licencia MIT</a> (en inglés): puedes usarla, copiarla, cambiarla y compartirla si conservas el aviso de autoría y de licencia. Las tipografías de la web tienen su propia licencia, la SIL Open Font License.',
    't.asis': 'Sin garantías',
    't.asisText': 'Salchi se ofrece tal cual. Puede tener fallos o dejar de actualizarse, así que guarda una copia de lo que sea importante. Nada de esto te quita los derechos que te da la ley.',
    't.changes': 'Cambios y dudas',
    't.changesText': 'Estos términos pueden cambiar; la fecha de arriba indica la última versión. Para dudas o fallos, escríbenos <a href="https://github.com/claudialbombin/salchi-helper/issues">en GitHub</a> (es público).',
  };

  var lang = 'en';

  function apply(next) {
    lang = next === 'es' ? 'es' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!('en' in el.dataset)) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === 'es' && ES[el.dataset.i18n] ? ES[el.dataset.i18n] : el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      if (!('enAlt' in el.dataset)) el.dataset.enAlt = el.alt;
      el.alt = lang === 'es' && ES[el.dataset.i18nAlt] ? ES[el.dataset.i18nAlt] : el.dataset.enAlt;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      if (!('enAria' in el.dataset)) el.dataset.enAria = el.getAttribute('aria-label');
      el.setAttribute('aria-label', lang === 'es' && ES[el.dataset.i18nAria] ? ES[el.dataset.i18nAria] : el.dataset.enAria);
    });
    var title = document.querySelector('h1');
    if (title) document.title = title.textContent + ' · salchi';
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  /** Saves the language only when it was chosen (button or ?lang= link), never just for visiting. */
  function remember() {
    try { localStorage.setItem('salchi-lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.lang);
      remember();
    });
  });

  // English unless ?lang=es is in the link or the visitor chose Spanish before (on any page).
  var fromLink = new URLSearchParams(location.search).get('lang');
  var initial = fromLink;
  if (!initial) { try { initial = localStorage.getItem('salchi-lang'); } catch (e) {} }
  apply(initial || 'en');
  if (fromLink) remember();
})();
