/* =============================================================================
 *  Easter Bunny Tracker  -  i18n.js
 *
 *  Lightweight internationalization layer for the tracker page.
 *
 *  - Static text is translated via `data-i18n` (textContent),
 *    `data-i18n-html` (innerHTML, for text that contains markup) and
 *    `data-i18n-attr` (attributes, e.g. "aria-label:help.close; title:...").
 *  - Dynamic strings written by main.js read from I18N.t(key).
 *  - The chosen language is persisted in the same settings blob as the rest of
 *    the tracker (eb_tracker_settings_v1, via saveSettings/loadSettings from
 *    config.js) under the `language` key, so it survives reloads on this device.
 *
 *  English is always the default and the fallback for any missing key.
 *
 *  Loaded AFTER config.js (needs loadSettings/saveSettings) and BEFORE main.js
 *  (so I18N.getLang() is correct the first time main.js renders labels).
 * ============================================================================= */

window.I18N = (function () {
    "use strict";

    const DEFAULT_LANG = "en";
    const RTL_LANGS = [];

    // Order here is the order shown in the Settings dropdown.
    // `label` is the language's own endonym so speakers can recognise it.
    const LANGUAGES = [
        { code: "en", label: "English" },
        { code: "es", label: "Español" },
        { code: "fr", label: "Français" },
        { code: "de", label: "Deutsch" },
        { code: "pt", label: "Português" },
        { code: "zh", label: "中文（简体）" },
        { code: "hi", label: "हिन्दी" },
        { code: "ru", label: "Русский" },
    ];

    /* ------------------------------------------------------------------ *
     *  Translation tables. Keys are shared across every language; English
     *  is the source of truth. Emoji are kept verbatim; only words change.
     * ------------------------------------------------------------------ */
    const TRANSLATIONS = {
        en: {
            "loading.text": "Loading tracker…",
            "hud.title": "Easter Bunny Tracker",
            "hud.collapse": "Collapse stats",
            "hud.status": "Status:",
            "hud.arriving": "Arriving in:",
            "hud.deliveringFor": "Delivering for:",
            "hud.arriveAtLocation": "Easter Bunny will arrive at your location in about",
            "hud.lastSpotted": "Last spotted:",
            "hud.travelingSpeed": "Traveling speed:",
            "hud.eggsDelivered": "Eggs delivered:",
            "hud.carrotsEaten": "Carrots eaten:",
            "hud.loadingRoute": "Loading route…",
            "hud.loadingShort": "Loading...",
            "hud.countdownToTakeoff": "Countdown to takeoff:",

            "status.complete": "Easter Island, Chile - The Easter Bunny has completed his journey",
            "status.preparingTakeoff": "Preparing for takeoff…",
            "status.liftoff": "Takeoff clearance granted — lifting off!",
            "status.preparing": "Preparing…",
            "status.delivering": "Delivering in {city}",
            "status.heading": "Heading to: {dest}",
            "eta.delivering": "Currently delivering eggs in {city}",

            "help.title": "Easter Bunny Tracker - Help Section",
            "help.close": "Close help",
            "tab.about": "About",
            "tab.settings": "Settings",
            "tab.tos": "Terms of Service",
            "tab.privacy": "Privacy Policy",
            "tab.faq": "FAQ",
            "tab.donate": "Donate",
            "tab.contact": "Contact",

            "about.p1": "The Easter Bunny Tracker is an interactive, real-time tracking experience that follows the Easter Bunny's journey as he prepares for and delivers Easter baskets around the world. Designed to be informative, fun, and easy to follow, the tracker provides live updates, location progress, and journey statistics during the Easter season.",
            "about.p2": "Development of the Easter Bunny Tracker began in 2025, with the goal of creating a modern, map-based tracker inspired by traditional holiday tracking experiences. After a year of development, testing, and refinement, 2026 marked the tracker's first official year of live Easter Bunny tracking.",
            "about.p3": "The tracker is built to balance realism with imagination, offering users a way to follow the Bunny's progress without revealing too much too early. Certain details are intentionally introduced over time to preserve the excitement and mystery of the journey.",
            "about.note": "The Easter Bunny Tracker is intended for entertainment and seasonal enjoyment and is updated annually to improve accuracy, performance, and presentation.",

            "settings.autosave": "All changes are saved automatically.",
            "settings.lang.title": "🌐 Language",
            "settings.lang.desc": "Choose the language used for the tracker's text. Your choice is saved on this device.",
            "settings.map.title": "🗺️ Map",
            "settings.map.desc1": "Enable 3D Tracking to display the Easter Bunny as a 3D model on a 3D globe. When zoomed out far enough, the model automatically switches to the 2D sprite. Disabling 3D Tracking uses a flat 2D map with the classic Bunny image.",
            "settings.map.note": "When 3D Tracking is enabled, the globe is rendered in 3D. When disabled, the map is always flat 2D.",
            "settings.map.desc2html": "Switch between the Standard and Satellite map style. | <strong>If Standard style does not load for you, then switch to Satellite style.</strong>",
            "settings.audio.title": "🎵 Audio",
            "settings.audio.desc": "Toggle background music. Some browsers may require a page interaction before audio can start.",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "Choose whether travel speed is shown in miles per hour or kilometres per hour.",
            "settings.hud.streamerDesc": "Streamer Mode hides the \"Bunny arrives at your location in about…\" estimate, preventing viewers of your broadcast from inferring your location.",
            "settings.tracking.title": "📍 Tracking",
            "settings.tracking.hopDesc": "Toggle a hop animation on the Easter Bunny while traveling (2D only).",
            "settings.tracking.trailsDesc": "Show a trail line along the route between visited locations.",
            "settings.stats.title": "👁️ Stat Visibility",
            "settings.stats.desc": "Choose which statistics are shown in the HUD panel.",

            "tos.p1": "Read the full Terms of Service on a separate page.",
            "tos.link": "Open Terms of Service →",
            "tos.note": "By using this website, you agree to the Terms of Service.",
            "privacy.p1": "The full Privacy Policy is available on a separate page.",
            "privacy.link": "Open Privacy Policy →",
            "privacy.note": "This explains what information may be processed when you use the tracker.",
            "faq.p1": "Have questions about the tracker? Browse the Frequently Asked Questions page for answers about how the tracker works, settings, streaming, privacy, and more.",
            "faq.link": "Open FAQ →",
            "faq.note": "Covers topics including the Easter Bunny, using the tracker, streaming, technical questions, and privacy.",
            "donate.p1": "Hey there. I am Roblify, the developer of the Easter Bunny Tracker website. This is a website I love and have passion for, as it makes Easter more fun for everyone with the ability to track the Easter Bunny as he is delivering eggs around the globe. Maintaining this website, alongside you using the website to track requires me to pay money to keep the website up and running. Donating through Ko-fi would be a great \"Thank you\" message to me personally, and your donation would make maintaining the website less of a financial burden, more than you realize.",
            "donate.note": "Donations are optional and go directly to the developer.",
            "contact.p1": "If you have any questions, concerns, or feedback regarding the Easter Bunny Tracker, you're welcome to reach out directly.",
            "contact.email": "Email: support@easterbunnytracker.org",
            "contact.note": "Please allow some time for a response.",

            "city.title": "Current city info",
            "city.time": "Time at city:",
            "city.moreInfo": "More info:",
            "city.direction": "Traveling direction:",
            "city.population": "Population:",
            "city.elevation": "Elevation:",
            "city.note": "Note: The information listed here may not always be accurate.",

            "btn.tracking3d.on": "3D Tracking: On",
            "btn.tracking3d.off": "3D Tracking: Off",
            "btn.mapStyle.satellite": "Map style: Satellite",
            "btn.mapStyle.standard": "Map style: Standard",
            "btn.music.on": "Music: On",
            "btn.music.off": "Music: Off",
            "btn.speed.mph": "Distance converted in: MPH",
            "btn.speed.kmh": "Distance converted in: KM/H",
            "btn.streamer.enabled": "Streamer Mode: Enabled",
            "btn.streamer.disabled": "Streamer Mode: Disabled",
            "btn.hop.on": "Bunny Hop Animation: On",
            "btn.hop.off": "Bunny Hop Animation: Off",
            "btn.trails.on": "Travel Trails: On",
            "btn.trails.off": "Travel Trails: Off",
            "btn.cityInfo.hide": "🏙️ Hide City Info",
            "btn.cityInfo.show": "🏙️ Show City Info",
            "btn.lock.unlock": "🔓 Unlock Camera",
            "btn.lock.lock": "🔒 Lock to Bunny",
            "stat.eggs": "Eggs Delivered",
            "stat.carrots": "Carrots Eaten",
            "stat.arrival": "Arrival Estimate",
            "stat.last": "Last Spotted",
            "stat.speed": "Traveling Speed",
            "state.shown": "Shown",
            "state.hidden": "Hidden",
        },

        es: {
            "loading.text": "Cargando el rastreador…",
            "hud.title": "Rastreador del Conejo de Pascua",
            "hud.collapse": "Contraer estadísticas",
            "hud.status": "Estado:",
            "hud.arriving": "Llega en:",
            "hud.deliveringFor": "Entregando desde hace:",
            "hud.arriveAtLocation": "El Conejo de Pascua llegará a tu ubicación en aproximadamente",
            "hud.lastSpotted": "Visto por última vez:",
            "hud.travelingSpeed": "Velocidad de viaje:",
            "hud.eggsDelivered": "Huevos entregados:",
            "hud.carrotsEaten": "Zanahorias comidas:",
            "hud.loadingRoute": "Cargando la ruta…",
            "hud.loadingShort": "Cargando...",
            "hud.countdownToTakeoff": "Cuenta atrás para el despegue:",

            "status.complete": "Isla de Pascua, Chile - El Conejo de Pascua ha completado su viaje",
            "status.preparingTakeoff": "Preparando el despegue…",
            "status.liftoff": "Autorización de despegue concedida — ¡despegando!",
            "status.preparing": "Preparando…",
            "status.delivering": "Entregando en {city}",
            "status.heading": "Rumbo a: {dest}",
            "eta.delivering": "Entregando huevos ahora en {city}",

            "help.title": "Rastreador del Conejo de Pascua - Sección de ayuda",
            "help.close": "Cerrar ayuda",
            "tab.about": "Acerca de",
            "tab.settings": "Ajustes",
            "tab.tos": "Términos del servicio",
            "tab.privacy": "Política de privacidad",
            "tab.faq": "Preguntas frecuentes",
            "tab.donate": "Donar",
            "tab.contact": "Contacto",

            "about.p1": "El Rastreador del Conejo de Pascua es una experiencia interactiva de seguimiento en tiempo real que sigue el viaje del Conejo de Pascua mientras se prepara y entrega canastas de Pascua por todo el mundo. Diseñado para ser informativo, divertido y fácil de seguir, el rastreador ofrece actualizaciones en vivo, progreso de ubicación y estadísticas del viaje durante la temporada de Pascua.",
            "about.p2": "El desarrollo del Rastreador del Conejo de Pascua comenzó en 2025, con el objetivo de crear un rastreador moderno basado en mapas e inspirado en las experiencias tradicionales de seguimiento navideño. Tras un año de desarrollo, pruebas y mejoras, 2026 marcó el primer año oficial de seguimiento en vivo del Conejo de Pascua.",
            "about.p3": "El rastreador está diseñado para equilibrar el realismo con la imaginación, ofreciendo a los usuarios una forma de seguir el progreso del Conejo sin revelar demasiado antes de tiempo. Algunos detalles se introducen intencionadamente con el tiempo para conservar la emoción y el misterio del viaje.",
            "about.note": "El Rastreador del Conejo de Pascua está pensado para el entretenimiento y el disfrute de la temporada, y se actualiza cada año para mejorar su precisión, rendimiento y presentación.",

            "settings.autosave": "Todos los cambios se guardan automáticamente.",
            "settings.lang.title": "🌐 Idioma",
            "settings.lang.desc": "Elige el idioma del texto del rastreador. Tu elección se guarda en este dispositivo.",
            "settings.map.title": "🗺️ Mapa",
            "settings.map.desc1": "Activa el Seguimiento 3D para mostrar al Conejo de Pascua como un modelo 3D sobre un globo en 3D. Al alejar lo suficiente, el modelo cambia automáticamente al sprite 2D. Al desactivar el Seguimiento 3D se usa un mapa plano en 2D con la imagen clásica del Conejo.",
            "settings.map.note": "Cuando el Seguimiento 3D está activado, el globo se muestra en 3D. Cuando está desactivado, el mapa siempre es plano en 2D.",
            "settings.map.desc2html": "Cambia entre el estilo de mapa Estándar y Satélite. | <strong>Si el estilo Estándar no se carga, cambia al estilo Satélite.</strong>",
            "settings.audio.title": "🎵 Audio",
            "settings.audio.desc": "Activa o desactiva la música de fondo. Algunos navegadores pueden requerir una interacción con la página antes de reproducir audio.",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "Elige si la velocidad de viaje se muestra en millas por hora o en kilómetros por hora.",
            "settings.hud.streamerDesc": "El Modo Streamer oculta la estimación de «El Conejo llega a tu ubicación en aproximadamente…», evitando que los espectadores de tu transmisión deduzcan tu ubicación.",
            "settings.tracking.title": "📍 Seguimiento",
            "settings.tracking.hopDesc": "Activa o desactiva una animación de salto en el Conejo de Pascua mientras viaja (solo en 2D).",
            "settings.tracking.trailsDesc": "Muestra una línea de recorrido a lo largo de la ruta entre las ubicaciones visitadas.",
            "settings.stats.title": "👁️ Visibilidad de estadísticas",
            "settings.stats.desc": "Elige qué estadísticas se muestran en el panel HUD.",

            "tos.p1": "Lee los Términos del servicio completos en una página aparte.",
            "tos.link": "Abrir los Términos del servicio →",
            "tos.note": "Al usar este sitio web, aceptas los Términos del servicio.",
            "privacy.p1": "La Política de privacidad completa está disponible en una página aparte.",
            "privacy.link": "Abrir la Política de privacidad →",
            "privacy.note": "Esto explica qué información puede procesarse cuando usas el rastreador.",
            "faq.p1": "¿Tienes preguntas sobre el rastreador? Consulta la página de Preguntas frecuentes para obtener respuestas sobre cómo funciona el rastreador, los ajustes, la transmisión, la privacidad y más.",
            "faq.link": "Abrir Preguntas frecuentes →",
            "faq.note": "Cubre temas como el Conejo de Pascua, el uso del rastreador, la transmisión, preguntas técnicas y la privacidad.",
            "donate.p1": "Hola. Soy Roblify, el desarrollador del sitio web del Rastreador del Conejo de Pascua. Este es un sitio que amo y por el que siento pasión, ya que hace que la Pascua sea más divertida para todos al permitir seguir al Conejo de Pascua mientras entrega huevos por todo el mundo. Mantener este sitio, junto con el uso que haces de él para rastrear, me obliga a pagar dinero para mantenerlo en funcionamiento. Donar a través de Ko-fi sería un gran mensaje de «gracias» para mí personalmente, y tu donación haría que mantener el sitio fuera menos una carga económica, más de lo que imaginas.",
            "donate.note": "Las donaciones son opcionales y van directamente al desarrollador.",
            "contact.p1": "Si tienes preguntas, dudas o comentarios sobre el Rastreador del Conejo de Pascua, puedes ponerte en contacto directamente.",
            "contact.email": "Correo: support@easterbunnytracker.org",
            "contact.note": "Ten en cuenta que una respuesta puede tardar un poco.",

            "city.title": "Información de la ciudad actual",
            "city.time": "Hora en la ciudad:",
            "city.moreInfo": "Más información:",
            "city.direction": "Dirección de viaje:",
            "city.population": "Población:",
            "city.elevation": "Altitud:",
            "city.note": "Nota: La información aquí mostrada puede no ser siempre exacta.",

            "btn.tracking3d.on": "Seguimiento 3D: Activado",
            "btn.tracking3d.off": "Seguimiento 3D: Desactivado",
            "btn.mapStyle.satellite": "Estilo de mapa: Satélite",
            "btn.mapStyle.standard": "Estilo de mapa: Estándar",
            "btn.music.on": "Música: Activada",
            "btn.music.off": "Música: Desactivada",
            "btn.speed.mph": "Distancia convertida en: MPH",
            "btn.speed.kmh": "Distancia convertida en: KM/H",
            "btn.streamer.enabled": "Modo Streamer: Activado",
            "btn.streamer.disabled": "Modo Streamer: Desactivado",
            "btn.hop.on": "Animación de salto: Activada",
            "btn.hop.off": "Animación de salto: Desactivada",
            "btn.trails.on": "Rastros de viaje: Activados",
            "btn.trails.off": "Rastros de viaje: Desactivados",
            "btn.cityInfo.hide": "🏙️ Ocultar info de ciudad",
            "btn.cityInfo.show": "🏙️ Mostrar info de ciudad",
            "btn.lock.unlock": "🔓 Desbloquear cámara",
            "btn.lock.lock": "🔒 Fijar al Conejo",
            "stat.eggs": "Huevos entregados",
            "stat.carrots": "Zanahorias comidas",
            "stat.arrival": "Estimación de llegada",
            "stat.last": "Visto por última vez",
            "stat.speed": "Velocidad de viaje",
            "state.shown": "Visible",
            "state.hidden": "Oculto",
        },

        fr: {
            "loading.text": "Chargement du traqueur…",
            "hud.title": "Traqueur du Lapin de Pâques",
            "hud.collapse": "Réduire les statistiques",
            "hud.status": "Statut :",
            "hud.arriving": "Arrive dans :",
            "hud.deliveringFor": "En livraison depuis :",
            "hud.arriveAtLocation": "Le Lapin de Pâques arrivera à votre position dans environ",
            "hud.lastSpotted": "Vu pour la dernière fois :",
            "hud.travelingSpeed": "Vitesse de déplacement :",
            "hud.eggsDelivered": "Œufs livrés :",
            "hud.carrotsEaten": "Carottes mangées :",
            "hud.loadingRoute": "Chargement de l'itinéraire…",
            "hud.loadingShort": "Chargement...",
            "hud.countdownToTakeoff": "Compte à rebours avant le décollage :",

            "status.complete": "Île de Pâques, Chili - Le Lapin de Pâques a terminé son voyage",
            "status.preparingTakeoff": "Préparation du décollage…",
            "status.liftoff": "Autorisation de décollage accordée — décollage !",
            "status.preparing": "Préparation…",
            "status.delivering": "Livraison à {city}",
            "status.heading": "En route vers : {dest}",
            "eta.delivering": "Livraison des œufs en cours à {city}",

            "help.title": "Traqueur du Lapin de Pâques - Section d'aide",
            "help.close": "Fermer l'aide",
            "tab.about": "À propos",
            "tab.settings": "Paramètres",
            "tab.tos": "Conditions d'utilisation",
            "tab.privacy": "Politique de confidentialité",
            "tab.faq": "FAQ",
            "tab.donate": "Faire un don",
            "tab.contact": "Contact",

            "about.p1": "Le Traqueur du Lapin de Pâques est une expérience de suivi interactive en temps réel qui suit le voyage du Lapin de Pâques tandis qu'il prépare et distribue les paniers de Pâques à travers le monde. Conçu pour être informatif, amusant et facile à suivre, le traqueur fournit des mises à jour en direct, la progression des positions et des statistiques de voyage pendant la période de Pâques.",
            "about.p2": "Le développement du Traqueur du Lapin de Pâques a commencé en 2025, avec pour objectif de créer un traqueur moderne basé sur une carte, inspiré des expériences traditionnelles de suivi des fêtes. Après une année de développement, de tests et d'améliorations, 2026 a marqué la première année officielle de suivi en direct du Lapin de Pâques.",
            "about.p3": "Le traqueur est conçu pour équilibrer réalisme et imagination, offrant aux utilisateurs un moyen de suivre la progression du Lapin sans trop en révéler trop tôt. Certains détails sont volontairement introduits au fil du temps afin de préserver l'excitation et le mystère du voyage.",
            "about.note": "Le Traqueur du Lapin de Pâques est destiné au divertissement et au plaisir saisonnier, et il est mis à jour chaque année pour améliorer sa précision, ses performances et sa présentation.",

            "settings.autosave": "Toutes les modifications sont enregistrées automatiquement.",
            "settings.lang.title": "🌐 Langue",
            "settings.lang.desc": "Choisissez la langue du texte du traqueur. Votre choix est enregistré sur cet appareil.",
            "settings.map.title": "🗺️ Carte",
            "settings.map.desc1": "Activez le Suivi 3D pour afficher le Lapin de Pâques sous forme de modèle 3D sur un globe en 3D. Lorsque vous dézoomez suffisamment, le modèle bascule automatiquement vers le sprite 2D. Désactiver le Suivi 3D utilise une carte plate en 2D avec l'image classique du Lapin.",
            "settings.map.note": "Lorsque le Suivi 3D est activé, le globe est rendu en 3D. Lorsqu'il est désactivé, la carte est toujours plate en 2D.",
            "settings.map.desc2html": "Basculez entre le style de carte Standard et Satellite. | <strong>Si le style Standard ne se charge pas, passez au style Satellite.</strong>",
            "settings.audio.title": "🎵 Audio",
            "settings.audio.desc": "Activez ou désactivez la musique de fond. Certains navigateurs peuvent nécessiter une interaction avec la page avant de lancer l'audio.",
            "settings.hud.title": "📊 ATH",
            "settings.hud.speedDesc": "Choisissez si la vitesse de déplacement est affichée en miles par heure ou en kilomètres par heure.",
            "settings.hud.streamerDesc": "Le Mode Streamer masque l'estimation « Le Lapin arrive à votre position dans environ… », empêchant les spectateurs de votre diffusion de déduire votre position.",
            "settings.tracking.title": "📍 Suivi",
            "settings.tracking.hopDesc": "Activez ou désactivez une animation de saut sur le Lapin de Pâques pendant le déplacement (2D uniquement).",
            "settings.tracking.trailsDesc": "Affichez une ligne de trajet le long de l'itinéraire entre les lieux visités.",
            "settings.stats.title": "👁️ Visibilité des statistiques",
            "settings.stats.desc": "Choisissez quelles statistiques sont affichées dans le panneau ATH.",

            "tos.p1": "Lisez l'intégralité des Conditions d'utilisation sur une page distincte.",
            "tos.link": "Ouvrir les Conditions d'utilisation →",
            "tos.note": "En utilisant ce site web, vous acceptez les Conditions d'utilisation.",
            "privacy.p1": "La Politique de confidentialité complète est disponible sur une page distincte.",
            "privacy.link": "Ouvrir la Politique de confidentialité →",
            "privacy.note": "Ceci explique quelles informations peuvent être traitées lorsque vous utilisez le traqueur.",
            "faq.p1": "Vous avez des questions sur le traqueur ? Parcourez la page Foire aux questions pour des réponses sur le fonctionnement du traqueur, les paramètres, le streaming, la confidentialité et plus encore.",
            "faq.link": "Ouvrir la FAQ →",
            "faq.note": "Couvre des sujets comme le Lapin de Pâques, l'utilisation du traqueur, le streaming, les questions techniques et la confidentialité.",
            "donate.p1": "Bonjour. Je suis Roblify, le développeur du site Traqueur du Lapin de Pâques. C'est un site que j'aime et pour lequel j'ai de la passion, car il rend Pâques plus amusant pour tous en permettant de suivre le Lapin de Pâques pendant qu'il distribue des œufs autour du globe. Maintenir ce site, en plus de votre utilisation pour le suivi, m'oblige à payer pour le garder en ligne et opérationnel. Faire un don via Ko-fi serait un grand « merci » pour moi personnellement, et votre don rendrait la maintenance du site moins lourde financièrement, bien plus que vous ne l'imaginez.",
            "donate.note": "Les dons sont facultatifs et vont directement au développeur.",
            "contact.p1": "Si vous avez des questions, des préoccupations ou des commentaires concernant le Traqueur du Lapin de Pâques, n'hésitez pas à nous contacter directement.",
            "contact.email": "E-mail : support@easterbunnytracker.org",
            "contact.note": "Merci de prévoir un peu de temps pour obtenir une réponse.",

            "city.title": "Infos sur la ville actuelle",
            "city.time": "Heure dans la ville :",
            "city.moreInfo": "Plus d'infos :",
            "city.direction": "Direction de déplacement :",
            "city.population": "Population :",
            "city.elevation": "Altitude :",
            "city.note": "Remarque : les informations indiquées ici ne sont pas toujours exactes.",

            "btn.tracking3d.on": "Suivi 3D : Activé",
            "btn.tracking3d.off": "Suivi 3D : Désactivé",
            "btn.mapStyle.satellite": "Style de carte : Satellite",
            "btn.mapStyle.standard": "Style de carte : Standard",
            "btn.music.on": "Musique : Activée",
            "btn.music.off": "Musique : Désactivée",
            "btn.speed.mph": "Distance convertie en : MPH",
            "btn.speed.kmh": "Distance convertie en : KM/H",
            "btn.streamer.enabled": "Mode Streamer : Activé",
            "btn.streamer.disabled": "Mode Streamer : Désactivé",
            "btn.hop.on": "Animation de saut : Activée",
            "btn.hop.off": "Animation de saut : Désactivée",
            "btn.trails.on": "Traces de trajet : Activées",
            "btn.trails.off": "Traces de trajet : Désactivées",
            "btn.cityInfo.hide": "🏙️ Masquer infos ville",
            "btn.cityInfo.show": "🏙️ Afficher infos ville",
            "btn.lock.unlock": "🔓 Déverrouiller la caméra",
            "btn.lock.lock": "🔒 Fixer sur le Lapin",
            "stat.eggs": "Œufs livrés",
            "stat.carrots": "Carottes mangées",
            "stat.arrival": "Estimation d'arrivée",
            "stat.last": "Vu pour la dernière fois",
            "stat.speed": "Vitesse de déplacement",
            "state.shown": "Affiché",
            "state.hidden": "Masqué",
        },

        de: {
            "loading.text": "Tracker wird geladen…",
            "hud.title": "Osterhasen-Tracker",
            "hud.collapse": "Statistiken einklappen",
            "hud.status": "Status:",
            "hud.arriving": "Ankunft in:",
            "hud.deliveringFor": "Liefert seit:",
            "hud.arriveAtLocation": "Der Osterhase erreicht deinen Standort in etwa",
            "hud.lastSpotted": "Zuletzt gesichtet:",
            "hud.travelingSpeed": "Reisegeschwindigkeit:",
            "hud.eggsDelivered": "Gelieferte Eier:",
            "hud.carrotsEaten": "Gegessene Karotten:",
            "hud.loadingRoute": "Route wird geladen…",
            "hud.loadingShort": "Laden...",
            "hud.countdownToTakeoff": "Countdown bis zum Start:",

            "status.complete": "Osterinsel, Chile - Der Osterhase hat seine Reise abgeschlossen",
            "status.preparingTakeoff": "Start wird vorbereitet…",
            "status.liftoff": "Startfreigabe erteilt — Abheben!",
            "status.preparing": "Vorbereitung…",
            "status.delivering": "Liefert in {city}",
            "status.heading": "Unterwegs nach: {dest}",
            "eta.delivering": "Liefert gerade Eier in {city}",

            "help.title": "Osterhasen-Tracker - Hilfebereich",
            "help.close": "Hilfe schließen",
            "tab.about": "Über",
            "tab.settings": "Einstellungen",
            "tab.tos": "Nutzungsbedingungen",
            "tab.privacy": "Datenschutzrichtlinie",
            "tab.faq": "FAQ",
            "tab.donate": "Spenden",
            "tab.contact": "Kontakt",

            "about.p1": "Der Osterhasen-Tracker ist ein interaktives Echtzeit-Tracking-Erlebnis, das die Reise des Osterhasen verfolgt, während er Osterkörbe rund um die Welt vorbereitet und ausliefert. Der Tracker ist informativ, unterhaltsam und leicht verständlich gestaltet und bietet während der Osterzeit Live-Updates, Standortfortschritte und Reisestatistiken.",
            "about.p2": "Die Entwicklung des Osterhasen-Trackers begann 2025 mit dem Ziel, einen modernen, kartenbasierten Tracker zu schaffen, inspiriert von traditionellen Feiertags-Tracking-Erlebnissen. Nach einem Jahr Entwicklung, Tests und Verfeinerung war 2026 das erste offizielle Jahr des Live-Trackings des Osterhasen.",
            "about.p3": "Der Tracker wurde entwickelt, um Realismus und Fantasie auszubalancieren, und bietet Nutzern eine Möglichkeit, den Fortschritt des Hasen zu verfolgen, ohne zu früh zu viel zu verraten. Bestimmte Details werden bewusst nach und nach eingeführt, um die Spannung und das Geheimnis der Reise zu bewahren.",
            "about.note": "Der Osterhasen-Tracker ist für Unterhaltung und saisonales Vergnügen gedacht und wird jährlich aktualisiert, um Genauigkeit, Leistung und Darstellung zu verbessern.",

            "settings.autosave": "Alle Änderungen werden automatisch gespeichert.",
            "settings.lang.title": "🌐 Sprache",
            "settings.lang.desc": "Wähle die Sprache für den Text des Trackers. Deine Auswahl wird auf diesem Gerät gespeichert.",
            "settings.map.title": "🗺️ Karte",
            "settings.map.desc1": "Aktiviere 3D-Tracking, um den Osterhasen als 3D-Modell auf einem 3D-Globus anzuzeigen. Wenn du weit genug herauszoomst, wechselt das Modell automatisch zum 2D-Sprite. Durch Deaktivieren des 3D-Trackings wird eine flache 2D-Karte mit dem klassischen Hasenbild verwendet.",
            "settings.map.note": "Wenn 3D-Tracking aktiviert ist, wird der Globus in 3D dargestellt. Wenn deaktiviert, ist die Karte immer flach in 2D.",
            "settings.map.desc2html": "Wechsle zwischen dem Kartenstil Standard und Satellit. | <strong>Falls der Standard-Stil bei dir nicht lädt, wechsle zum Satelliten-Stil.</strong>",
            "settings.audio.title": "🎵 Audio",
            "settings.audio.desc": "Hintergrundmusik ein- oder ausschalten. Einige Browser erfordern eine Interaktion mit der Seite, bevor Audio starten kann.",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "Wähle, ob die Reisegeschwindigkeit in Meilen pro Stunde oder Kilometern pro Stunde angezeigt wird.",
            "settings.hud.streamerDesc": "Der Streamer-Modus blendet die Schätzung „Der Hase erreicht deinen Standort in etwa…\" aus und verhindert, dass Zuschauer deines Streams deinen Standort ableiten können.",
            "settings.tracking.title": "📍 Verfolgung",
            "settings.tracking.hopDesc": "Eine Hüpf-Animation des Osterhasen während der Reise ein- oder ausschalten (nur 2D).",
            "settings.tracking.trailsDesc": "Eine Spurlinie entlang der Route zwischen besuchten Orten anzeigen.",
            "settings.stats.title": "👁️ Sichtbarkeit der Statistiken",
            "settings.stats.desc": "Wähle, welche Statistiken im HUD-Panel angezeigt werden.",

            "tos.p1": "Lies die vollständigen Nutzungsbedingungen auf einer separaten Seite.",
            "tos.link": "Nutzungsbedingungen öffnen →",
            "tos.note": "Durch die Nutzung dieser Website stimmst du den Nutzungsbedingungen zu.",
            "privacy.p1": "Die vollständige Datenschutzrichtlinie ist auf einer separaten Seite verfügbar.",
            "privacy.link": "Datenschutzrichtlinie öffnen →",
            "privacy.note": "Dies erklärt, welche Informationen bei der Nutzung des Trackers verarbeitet werden können.",
            "faq.p1": "Fragen zum Tracker? Auf der Seite mit häufig gestellten Fragen findest du Antworten dazu, wie der Tracker funktioniert, zu Einstellungen, Streaming, Datenschutz und mehr.",
            "faq.link": "FAQ öffnen →",
            "faq.note": "Behandelt Themen wie den Osterhasen, die Nutzung des Trackers, Streaming, technische Fragen und Datenschutz.",
            "donate.p1": "Hallo. Ich bin Roblify, der Entwickler der Osterhasen-Tracker-Website. Dies ist eine Website, die ich liebe und für die ich Leidenschaft empfinde, denn sie macht Ostern für alle schöner, indem man den Osterhasen verfolgen kann, während er rund um den Globus Eier verteilt. Diese Website zu betreiben – neben deiner Nutzung zum Verfolgen – kostet mich Geld, um sie am Laufen zu halten. Eine Spende über Ko-fi wäre ein großartiges „Danke\" an mich persönlich, und deine Spende würde die Pflege der Website finanziell erheblich erleichtern, mehr als du denkst.",
            "donate.note": "Spenden sind freiwillig und gehen direkt an den Entwickler.",
            "contact.p1": "Wenn du Fragen, Anliegen oder Feedback zum Osterhasen-Tracker hast, kannst du dich gerne direkt melden.",
            "contact.email": "E-Mail: support@easterbunnytracker.org",
            "contact.note": "Bitte rechne mit etwas Zeit bis zu einer Antwort.",

            "city.title": "Infos zur aktuellen Stadt",
            "city.time": "Uhrzeit in der Stadt:",
            "city.moreInfo": "Mehr Infos:",
            "city.direction": "Reiserichtung:",
            "city.population": "Bevölkerung:",
            "city.elevation": "Höhe:",
            "city.note": "Hinweis: Die hier aufgeführten Informationen sind möglicherweise nicht immer korrekt.",

            "btn.tracking3d.on": "3D-Tracking: An",
            "btn.tracking3d.off": "3D-Tracking: Aus",
            "btn.mapStyle.satellite": "Kartenstil: Satellit",
            "btn.mapStyle.standard": "Kartenstil: Standard",
            "btn.music.on": "Musik: An",
            "btn.music.off": "Musik: Aus",
            "btn.speed.mph": "Distanz umgerechnet in: MPH",
            "btn.speed.kmh": "Distanz umgerechnet in: KM/H",
            "btn.streamer.enabled": "Streamer-Modus: Aktiviert",
            "btn.streamer.disabled": "Streamer-Modus: Deaktiviert",
            "btn.hop.on": "Hüpf-Animation: An",
            "btn.hop.off": "Hüpf-Animation: Aus",
            "btn.trails.on": "Reisespuren: An",
            "btn.trails.off": "Reisespuren: Aus",
            "btn.cityInfo.hide": "🏙️ Stadtinfo ausblenden",
            "btn.cityInfo.show": "🏙️ Stadtinfo anzeigen",
            "btn.lock.unlock": "🔓 Kamera entsperren",
            "btn.lock.lock": "🔒 An Hasen koppeln",
            "stat.eggs": "Gelieferte Eier",
            "stat.carrots": "Gegessene Karotten",
            "stat.arrival": "Ankunftsschätzung",
            "stat.last": "Zuletzt gesichtet",
            "stat.speed": "Reisegeschwindigkeit",
            "state.shown": "Sichtbar",
            "state.hidden": "Verborgen",
        },

        pt: {
            "loading.text": "Carregando o rastreador…",
            "hud.title": "Rastreador do Coelho da Páscoa",
            "hud.collapse": "Recolher estatísticas",
            "hud.status": "Estado:",
            "hud.arriving": "Chega em:",
            "hud.deliveringFor": "Entregando há:",
            "hud.arriveAtLocation": "O Coelho da Páscoa chegará à sua localização em cerca de",
            "hud.lastSpotted": "Visto pela última vez:",
            "hud.travelingSpeed": "Velocidade de viagem:",
            "hud.eggsDelivered": "Ovos entregues:",
            "hud.carrotsEaten": "Cenouras comidas:",
            "hud.loadingRoute": "Carregando a rota…",
            "hud.loadingShort": "Carregando...",
            "hud.countdownToTakeoff": "Contagem regressiva para a decolagem:",

            "status.complete": "Ilha de Páscoa, Chile - O Coelho da Páscoa concluiu sua jornada",
            "status.preparingTakeoff": "Preparando a decolagem…",
            "status.liftoff": "Autorização de decolagem concedida — decolando!",
            "status.preparing": "Preparando…",
            "status.delivering": "Entregando em {city}",
            "status.heading": "Rumo a: {dest}",
            "eta.delivering": "Entregando ovos agora em {city}",

            "help.title": "Rastreador do Coelho da Páscoa - Seção de ajuda",
            "help.close": "Fechar ajuda",
            "tab.about": "Sobre",
            "tab.settings": "Configurações",
            "tab.tos": "Termos de Serviço",
            "tab.privacy": "Política de Privacidade",
            "tab.faq": "Perguntas frequentes",
            "tab.donate": "Doar",
            "tab.contact": "Contato",

            "about.p1": "O Rastreador do Coelho da Páscoa é uma experiência de rastreamento interativa e em tempo real que acompanha a jornada do Coelho da Páscoa enquanto ele prepara e entrega cestas de Páscoa ao redor do mundo. Projetado para ser informativo, divertido e fácil de acompanhar, o rastreador fornece atualizações ao vivo, progresso de localização e estatísticas da jornada durante a temporada de Páscoa.",
            "about.p2": "O desenvolvimento do Rastreador do Coelho da Páscoa começou em 2025, com o objetivo de criar um rastreador moderno baseado em mapas, inspirado nas experiências tradicionais de rastreamento de feriados. Após um ano de desenvolvimento, testes e aprimoramento, 2026 marcou o primeiro ano oficial de rastreamento ao vivo do Coelho da Páscoa.",
            "about.p3": "O rastreador foi criado para equilibrar realismo e imaginação, oferecendo aos usuários uma forma de acompanhar o progresso do Coelho sem revelar demais cedo demais. Certos detalhes são introduzidos intencionalmente ao longo do tempo para preservar a emoção e o mistério da jornada.",
            "about.note": "O Rastreador do Coelho da Páscoa destina-se ao entretenimento e à diversão sazonal, e é atualizado anualmente para melhorar a precisão, o desempenho e a apresentação.",

            "settings.autosave": "Todas as alterações são salvas automaticamente.",
            "settings.lang.title": "🌐 Idioma",
            "settings.lang.desc": "Escolha o idioma do texto do rastreador. Sua escolha é salva neste dispositivo.",
            "settings.map.title": "🗺️ Mapa",
            "settings.map.desc1": "Ative o Rastreamento 3D para exibir o Coelho da Páscoa como um modelo 3D em um globo 3D. Ao afastar o zoom o suficiente, o modelo muda automaticamente para o sprite 2D. Desativar o Rastreamento 3D usa um mapa plano 2D com a imagem clássica do Coelho.",
            "settings.map.note": "Quando o Rastreamento 3D está ativado, o globo é renderizado em 3D. Quando desativado, o mapa é sempre plano em 2D.",
            "settings.map.desc2html": "Alterne entre o estilo de mapa Padrão e Satélite. | <strong>Se o estilo Padrão não carregar para você, mude para o estilo Satélite.</strong>",
            "settings.audio.title": "🎵 Áudio",
            "settings.audio.desc": "Ative ou desative a música de fundo. Alguns navegadores podem exigir uma interação com a página antes de o áudio começar.",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "Escolha se a velocidade de viagem é exibida em milhas por hora ou quilômetros por hora.",
            "settings.hud.streamerDesc": "O Modo Streamer oculta a estimativa \"O Coelho chega à sua localização em cerca de…\", impedindo que os espectadores da sua transmissão deduzam sua localização.",
            "settings.tracking.title": "📍 Rastreamento",
            "settings.tracking.hopDesc": "Ative ou desative uma animação de salto no Coelho da Páscoa enquanto ele viaja (somente 2D).",
            "settings.tracking.trailsDesc": "Mostre uma linha de trilha ao longo da rota entre os locais visitados.",
            "settings.stats.title": "👁️ Visibilidade das estatísticas",
            "settings.stats.desc": "Escolha quais estatísticas são exibidas no painel HUD.",

            "tos.p1": "Leia os Termos de Serviço completos em uma página separada.",
            "tos.link": "Abrir os Termos de Serviço →",
            "tos.note": "Ao usar este site, você concorda com os Termos de Serviço.",
            "privacy.p1": "A Política de Privacidade completa está disponível em uma página separada.",
            "privacy.link": "Abrir a Política de Privacidade →",
            "privacy.note": "Isto explica quais informações podem ser processadas quando você usa o rastreador.",
            "faq.p1": "Tem perguntas sobre o rastreador? Navegue pela página de Perguntas Frequentes para obter respostas sobre como o rastreador funciona, configurações, transmissão, privacidade e muito mais.",
            "faq.link": "Abrir Perguntas Frequentes →",
            "faq.note": "Abrange tópicos como o Coelho da Páscoa, o uso do rastreador, transmissão, perguntas técnicas e privacidade.",
            "donate.p1": "Olá. Sou Roblify, o desenvolvedor do site Rastreador do Coelho da Páscoa. Este é um site que amo e pelo qual tenho paixão, pois torna a Páscoa mais divertida para todos ao permitir acompanhar o Coelho da Páscoa enquanto ele entrega ovos pelo mundo. Manter este site, junto com o seu uso para rastrear, exige que eu pague para mantê-lo no ar e funcionando. Doar pelo Ko-fi seria um ótimo \"obrigado\" para mim pessoalmente, e sua doação tornaria a manutenção do site menos um peso financeiro, mais do que você imagina.",
            "donate.note": "As doações são opcionais e vão diretamente para o desenvolvedor.",
            "contact.p1": "Se você tiver perguntas, dúvidas ou comentários sobre o Rastreador do Coelho da Páscoa, fique à vontade para entrar em contato diretamente.",
            "contact.email": "E-mail: support@easterbunnytracker.org",
            "contact.note": "Por favor, aguarde algum tempo para uma resposta.",

            "city.title": "Informações da cidade atual",
            "city.time": "Hora na cidade:",
            "city.moreInfo": "Mais informações:",
            "city.direction": "Direção de viagem:",
            "city.population": "População:",
            "city.elevation": "Altitude:",
            "city.note": "Nota: As informações aqui listadas podem nem sempre ser precisas.",

            "btn.tracking3d.on": "Rastreamento 3D: Ativado",
            "btn.tracking3d.off": "Rastreamento 3D: Desativado",
            "btn.mapStyle.satellite": "Estilo de mapa: Satélite",
            "btn.mapStyle.standard": "Estilo de mapa: Padrão",
            "btn.music.on": "Música: Ativada",
            "btn.music.off": "Música: Desativada",
            "btn.speed.mph": "Distância convertida em: MPH",
            "btn.speed.kmh": "Distância convertida em: KM/H",
            "btn.streamer.enabled": "Modo Streamer: Ativado",
            "btn.streamer.disabled": "Modo Streamer: Desativado",
            "btn.hop.on": "Animação de salto: Ativada",
            "btn.hop.off": "Animação de salto: Desativada",
            "btn.trails.on": "Trilhas de viagem: Ativadas",
            "btn.trails.off": "Trilhas de viagem: Desativadas",
            "btn.cityInfo.hide": "🏙️ Ocultar info da cidade",
            "btn.cityInfo.show": "🏙️ Mostrar info da cidade",
            "btn.lock.unlock": "🔓 Desbloquear câmera",
            "btn.lock.lock": "🔒 Fixar no Coelho",
            "stat.eggs": "Ovos entregues",
            "stat.carrots": "Cenouras comidas",
            "stat.arrival": "Estimativa de chegada",
            "stat.last": "Visto pela última vez",
            "stat.speed": "Velocidade de viagem",
            "state.shown": "Visível",
            "state.hidden": "Oculto",
        },

        zh: {
            "loading.text": "正在加载追踪器…",
            "hud.title": "复活节兔子追踪器",
            "hud.collapse": "收起统计信息",
            "hud.status": "状态：",
            "hud.arriving": "将在以下时间到达：",
            "hud.deliveringFor": "已派送：",
            "hud.arriveAtLocation": "复活节兔子抵达你所在位置大约还需",
            "hud.lastSpotted": "最后出现：",
            "hud.travelingSpeed": "行进速度：",
            "hud.eggsDelivered": "已派送彩蛋：",
            "hud.carrotsEaten": "吃掉的胡萝卜：",
            "hud.loadingRoute": "正在加载路线…",
            "hud.loadingShort": "加载中...",
            "hud.countdownToTakeoff": "起飞倒计时：",

            "status.complete": "智利复活节岛 - 复活节兔子已完成他的旅程",
            "status.preparingTakeoff": "正在准备起飞…",
            "status.liftoff": "已获得起飞许可——升空！",
            "status.preparing": "正在准备…",
            "status.delivering": "正在{city}派送",
            "status.heading": "前往：{dest}",
            "eta.delivering": "正在{city}派送彩蛋",

            "help.title": "复活节兔子追踪器 - 帮助中心",
            "help.close": "关闭帮助",
            "tab.about": "关于",
            "tab.settings": "设置",
            "tab.tos": "服务条款",
            "tab.privacy": "隐私政策",
            "tab.faq": "常见问题",
            "tab.donate": "捐赠",
            "tab.contact": "联系",

            "about.p1": "复活节兔子追踪器是一种互动式实时追踪体验，跟随复活节兔子准备并在世界各地派送复活节篮子的旅程。追踪器设计得既有信息量又有趣、易于跟随，在复活节期间提供实时更新、位置进度和旅程统计数据。",
            "about.p2": "复活节兔子追踪器的开发始于 2025 年，目标是打造一款受传统节日追踪体验启发的、基于地图的现代追踪器。经过一年的开发、测试和完善，2026 年成为该追踪器首个正式的复活节兔子实时追踪年份。",
            "about.p3": "该追踪器旨在平衡真实感与想象力，为用户提供一种跟随兔子进度的方式，而不会过早透露太多。某些细节会随时间有意逐步呈现，以保留旅程的兴奋感和神秘感。",
            "about.note": "复活节兔子追踪器仅供娱乐和节日消遣之用，并每年更新以提升准确性、性能和呈现效果。",

            "settings.autosave": "所有更改都会自动保存。",
            "settings.lang.title": "🌐 语言",
            "settings.lang.desc": "选择追踪器文字使用的语言。你的选择会保存在此设备上。",
            "settings.map.title": "🗺️ 地图",
            "settings.map.desc1": "启用 3D 追踪可将复活节兔子显示为 3D 地球上的 3D 模型。缩小到足够程度时，模型会自动切换为 2D 精灵图。禁用 3D 追踪则使用带有经典兔子图像的平面 2D 地图。",
            "settings.map.note": "启用 3D 追踪时，地球以 3D 呈现。禁用时，地图始终为平面 2D。",
            "settings.map.desc2html": "在标准和卫星地图样式之间切换。| <strong>如果标准样式无法加载，请切换到卫星样式。</strong>",
            "settings.audio.title": "🎵 音频",
            "settings.audio.desc": "开关背景音乐。某些浏览器可能需要先与页面交互才能播放音频。",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "选择行进速度以每小时英里还是每小时千米显示。",
            "settings.hud.streamerDesc": "主播模式会隐藏“兔子抵达你所在位置大约还需…”的估算，防止你直播的观众推断出你的位置。",
            "settings.tracking.title": "📍 追踪",
            "settings.tracking.hopDesc": "开关复活节兔子行进时的跳跃动画（仅限 2D）。",
            "settings.tracking.trailsDesc": "沿着已访问地点之间的路线显示轨迹线。",
            "settings.stats.title": "👁️ 统计可见性",
            "settings.stats.desc": "选择在 HUD 面板中显示哪些统计数据。",

            "tos.p1": "请在单独页面阅读完整的服务条款。",
            "tos.link": "打开服务条款 →",
            "tos.note": "使用本网站即表示你同意服务条款。",
            "privacy.p1": "完整的隐私政策可在单独页面查看。",
            "privacy.link": "打开隐私政策 →",
            "privacy.note": "这说明了你使用追踪器时可能处理哪些信息。",
            "faq.p1": "对追踪器有疑问吗？浏览常见问题页面，了解追踪器如何工作、设置、直播、隐私等方面的解答。",
            "faq.link": "打开常见问题 →",
            "faq.note": "涵盖复活节兔子、追踪器使用、直播、技术问题和隐私等主题。",
            "donate.p1": "你好。我是 Roblify，复活节兔子追踪器网站的开发者。这是一个我热爱并充满热情的网站，因为它让每个人都能追踪在全球各地派送彩蛋的复活节兔子，从而使复活节更有趣。维护这个网站，加上你使用它来追踪，都需要我付费才能让网站持续运行。通过 Ko-fi 捐赠对我个人而言是一句很棒的“谢谢”，你的捐赠会让维护网站的经济负担大大减轻，远超你的想象。",
            "donate.note": "捐赠是自愿的，并直接交给开发者。",
            "contact.p1": "如果你对复活节兔子追踪器有任何问题、疑虑或反馈，欢迎直接联系。",
            "contact.email": "邮箱：support@easterbunnytracker.org",
            "contact.note": "回复可能需要一些时间，敬请谅解。",

            "city.title": "当前城市信息",
            "city.time": "城市当地时间：",
            "city.moreInfo": "更多信息：",
            "city.direction": "行进方向：",
            "city.population": "人口：",
            "city.elevation": "海拔：",
            "city.note": "注意：此处列出的信息可能并不总是准确。",

            "btn.tracking3d.on": "3D 追踪：开",
            "btn.tracking3d.off": "3D 追踪：关",
            "btn.mapStyle.satellite": "地图样式：卫星",
            "btn.mapStyle.standard": "地图样式：标准",
            "btn.music.on": "音乐：开",
            "btn.music.off": "音乐：关",
            "btn.speed.mph": "距离换算为：MPH",
            "btn.speed.kmh": "距离换算为：KM/H",
            "btn.streamer.enabled": "主播模式：已启用",
            "btn.streamer.disabled": "主播模式：已禁用",
            "btn.hop.on": "兔子跳跃动画：开",
            "btn.hop.off": "兔子跳跃动画：关",
            "btn.trails.on": "行进轨迹：开",
            "btn.trails.off": "行进轨迹：关",
            "btn.cityInfo.hide": "🏙️ 隐藏城市信息",
            "btn.cityInfo.show": "🏙️ 显示城市信息",
            "btn.lock.unlock": "🔓 解锁镜头",
            "btn.lock.lock": "🔒 锁定到兔子",
            "stat.eggs": "已派送彩蛋",
            "stat.carrots": "吃掉的胡萝卜",
            "stat.arrival": "到达预估",
            "stat.last": "最后出现",
            "stat.speed": "行进速度",
            "state.shown": "显示",
            "state.hidden": "隐藏",
        },

        hi: {
            "loading.text": "ट्रैकर लोड हो रहा है…",
            "hud.title": "ईस्टर बनी ट्रैकर",
            "hud.collapse": "आँकड़े छिपाएँ",
            "hud.status": "स्थिति:",
            "hud.arriving": "आगमन में:",
            "hud.deliveringFor": "डिलीवरी हो रही है:",
            "hud.arriveAtLocation": "ईस्टर बनी आपके स्थान पर लगभग इतने समय में पहुँचेगा",
            "hud.lastSpotted": "आख़िरी बार देखा गया:",
            "hud.travelingSpeed": "यात्रा गति:",
            "hud.eggsDelivered": "पहुँचाए गए अंडे:",
            "hud.carrotsEaten": "खाई गई गाजर:",
            "hud.loadingRoute": "मार्ग लोड हो रहा है…",
            "hud.loadingShort": "लोड हो रहा है...",
            "hud.countdownToTakeoff": "उड़ान के लिए उलटी गिनती:",

            "status.complete": "ईस्टर द्वीप, चिली - ईस्टर बनी ने अपनी यात्रा पूरी कर ली है",
            "status.preparingTakeoff": "उड़ान की तैयारी हो रही है…",
            "status.liftoff": "उड़ान की अनुमति मिली — उड़ान भर रहा है!",
            "status.preparing": "तैयारी हो रही है…",
            "status.delivering": "{city} में डिलीवरी हो रही है",
            "status.heading": "की ओर जा रहा है: {dest}",
            "eta.delivering": "अभी {city} में अंडे पहुँचाए जा रहे हैं",

            "help.title": "ईस्टर बनी ट्रैकर - सहायता अनुभाग",
            "help.close": "सहायता बंद करें",
            "tab.about": "परिचय",
            "tab.settings": "सेटिंग्स",
            "tab.tos": "सेवा की शर्तें",
            "tab.privacy": "गोपनीयता नीति",
            "tab.faq": "अक्सर पूछे जाने वाले प्रश्न",
            "tab.donate": "दान करें",
            "tab.contact": "संपर्क",

            "about.p1": "ईस्टर बनी ट्रैकर एक इंटरैक्टिव, रीयल-टाइम ट्रैकिंग अनुभव है जो ईस्टर बनी की यात्रा का अनुसरण करता है, जब वह दुनिया भर में ईस्टर टोकरियाँ तैयार करता और पहुँचाता है। जानकारीपूर्ण, मज़ेदार और आसानी से अनुसरण करने योग्य बनाने के लिए डिज़ाइन किया गया यह ट्रैकर ईस्टर के मौसम में लाइव अपडेट, स्थान की प्रगति और यात्रा के आँकड़े प्रदान करता है।",
            "about.p2": "ईस्टर बनी ट्रैकर का विकास 2025 में शुरू हुआ, जिसका लक्ष्य पारंपरिक त्योहार ट्रैकिंग अनुभवों से प्रेरित एक आधुनिक, मानचित्र-आधारित ट्रैकर बनाना था। एक साल के विकास, परीक्षण और परिष्करण के बाद, 2026 ईस्टर बनी की लाइव ट्रैकिंग का पहला आधिकारिक वर्ष बना।",
            "about.p3": "ट्रैकर को यथार्थवाद और कल्पना के बीच संतुलन बनाने के लिए बनाया गया है, जो उपयोगकर्ताओं को बनी की प्रगति का अनुसरण करने का तरीका देता है, बिना बहुत जल्दी बहुत कुछ उजागर किए। यात्रा के रोमांच और रहस्य को बनाए रखने के लिए कुछ विवरण समय के साथ जानबूझकर प्रस्तुत किए जाते हैं।",
            "about.note": "ईस्टर बनी ट्रैकर मनोरंजन और मौसमी आनंद के लिए है, और सटीकता, प्रदर्शन और प्रस्तुति सुधारने के लिए हर साल अपडेट किया जाता है।",

            "settings.autosave": "सभी परिवर्तन स्वतः सहेजे जाते हैं।",
            "settings.lang.title": "🌐 भाषा",
            "settings.lang.desc": "ट्रैकर के टेक्स्ट के लिए भाषा चुनें। आपकी पसंद इस डिवाइस पर सहेजी जाती है।",
            "settings.map.title": "🗺️ मानचित्र",
            "settings.map.desc1": "ईस्टर बनी को 3D ग्लोब पर 3D मॉडल के रूप में दिखाने के लिए 3D ट्रैकिंग सक्षम करें। पर्याप्त रूप से ज़ूम आउट करने पर मॉडल स्वतः 2D स्प्राइट में बदल जाता है। 3D ट्रैकिंग बंद करने पर क्लासिक बनी छवि वाला सपाट 2D मानचित्र उपयोग होता है।",
            "settings.map.note": "जब 3D ट्रैकिंग सक्षम हो, ग्लोब 3D में प्रस्तुत होता है। बंद होने पर मानचित्र हमेशा सपाट 2D रहता है।",
            "settings.map.desc2html": "स्टैंडर्ड और सैटेलाइट मानचित्र शैली के बीच स्विच करें। | <strong>यदि आपके लिए स्टैंडर्ड शैली लोड नहीं होती, तो सैटेलाइट शैली पर स्विच करें।</strong>",
            "settings.audio.title": "🎵 ऑडियो",
            "settings.audio.desc": "पृष्ठभूमि संगीत चालू/बंद करें। कुछ ब्राउज़रों में ऑडियो शुरू होने से पहले पेज के साथ इंटरैक्शन आवश्यक हो सकता है।",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "चुनें कि यात्रा गति मील प्रति घंटे में दिखाई जाए या किलोमीटर प्रति घंटे में।",
            "settings.hud.streamerDesc": "स्ट्रीमर मोड \"बनी आपके स्थान पर लगभग… में पहुँचेगा\" अनुमान छिपा देता है, जिससे आपके प्रसारण के दर्शक आपका स्थान अनुमान नहीं लगा पाते।",
            "settings.tracking.title": "📍 ट्रैकिंग",
            "settings.tracking.hopDesc": "यात्रा के दौरान ईस्टर बनी पर उछलने का एनिमेशन चालू/बंद करें (केवल 2D)।",
            "settings.tracking.trailsDesc": "देखे गए स्थानों के बीच मार्ग के साथ एक पगडंडी रेखा दिखाएँ।",
            "settings.stats.title": "👁️ आँकड़ों की दृश्यता",
            "settings.stats.desc": "चुनें कि HUD पैनल में कौन-से आँकड़े दिखाए जाएँ।",

            "tos.p1": "पूरी सेवा की शर्तें एक अलग पेज पर पढ़ें।",
            "tos.link": "सेवा की शर्तें खोलें →",
            "tos.note": "इस वेबसाइट का उपयोग करके, आप सेवा की शर्तों से सहमत होते हैं।",
            "privacy.p1": "पूरी गोपनीयता नीति एक अलग पेज पर उपलब्ध है।",
            "privacy.link": "गोपनीयता नीति खोलें →",
            "privacy.note": "यह बताता है कि जब आप ट्रैकर का उपयोग करते हैं तो कौन-सी जानकारी संसाधित की जा सकती है।",
            "faq.p1": "ट्रैकर के बारे में प्रश्न हैं? ट्रैकर कैसे काम करता है, सेटिंग्स, स्ट्रीमिंग, गोपनीयता और अधिक के उत्तरों के लिए अक्सर पूछे जाने वाले प्रश्न पेज देखें।",
            "faq.link": "अक्सर पूछे जाने वाले प्रश्न खोलें →",
            "faq.note": "ईस्टर बनी, ट्रैकर का उपयोग, स्ट्रीमिंग, तकनीकी प्रश्न और गोपनीयता सहित विषयों को शामिल करता है।",
            "donate.p1": "नमस्ते। मैं Roblify हूँ, ईस्टर बनी ट्रैकर वेबसाइट का डेवलपर। यह एक ऐसी वेबसाइट है जिससे मुझे प्यार और जुनून है, क्योंकि यह सभी के लिए ईस्टर को अधिक मज़ेदार बनाती है, जिससे आप दुनिया भर में अंडे पहुँचाते ईस्टर बनी को ट्रैक कर सकते हैं। इस वेबसाइट को बनाए रखने के लिए, और आपके द्वारा ट्रैक करने के लिए इसके उपयोग के साथ, मुझे इसे चालू रखने के लिए पैसे खर्च करने पड़ते हैं। Ko-fi के माध्यम से दान मेरे लिए व्यक्तिगत रूप से एक बढ़िया \"धन्यवाद\" होगा, और आपका दान वेबसाइट के रखरखाव के आर्थिक बोझ को आपकी कल्पना से कहीं अधिक कम कर देगा।",
            "donate.note": "दान वैकल्पिक है और सीधे डेवलपर को जाता है।",
            "contact.p1": "यदि ईस्टर बनी ट्रैकर के बारे में आपके कोई प्रश्न, चिंता या प्रतिक्रिया है, तो आप सीधे संपर्क कर सकते हैं।",
            "contact.email": "ईमेल: support@easterbunnytracker.org",
            "contact.note": "कृपया उत्तर के लिए कुछ समय दें।",

            "city.title": "वर्तमान शहर की जानकारी",
            "city.time": "शहर में समय:",
            "city.moreInfo": "अधिक जानकारी:",
            "city.direction": "यात्रा की दिशा:",
            "city.population": "जनसंख्या:",
            "city.elevation": "ऊँचाई:",
            "city.note": "ध्यान दें: यहाँ दी गई जानकारी हमेशा सटीक नहीं हो सकती।",

            "btn.tracking3d.on": "3D ट्रैकिंग: चालू",
            "btn.tracking3d.off": "3D ट्रैकिंग: बंद",
            "btn.mapStyle.satellite": "मानचित्र शैली: सैटेलाइट",
            "btn.mapStyle.standard": "मानचित्र शैली: स्टैंडर्ड",
            "btn.music.on": "संगीत: चालू",
            "btn.music.off": "संगीत: बंद",
            "btn.speed.mph": "दूरी इसमें बदली गई: MPH",
            "btn.speed.kmh": "दूरी इसमें बदली गई: KM/H",
            "btn.streamer.enabled": "स्ट्रीमर मोड: सक्षम",
            "btn.streamer.disabled": "स्ट्रीमर मोड: अक्षम",
            "btn.hop.on": "बनी उछाल एनिमेशन: चालू",
            "btn.hop.off": "बनी उछाल एनिमेशन: बंद",
            "btn.trails.on": "यात्रा पगडंडियाँ: चालू",
            "btn.trails.off": "यात्रा पगडंडियाँ: बंद",
            "btn.cityInfo.hide": "🏙️ शहर जानकारी छिपाएँ",
            "btn.cityInfo.show": "🏙️ शहर जानकारी दिखाएँ",
            "btn.lock.unlock": "🔓 कैमरा अनलॉक करें",
            "btn.lock.lock": "🔒 बनी पर लॉक करें",
            "stat.eggs": "पहुँचाए गए अंडे",
            "stat.carrots": "खाई गई गाजर",
            "stat.arrival": "आगमन अनुमान",
            "stat.last": "आख़िरी बार देखा गया",
            "stat.speed": "यात्रा गति",
            "state.shown": "दृश्यमान",
            "state.hidden": "छिपा हुआ",
        },

        ru: {
            "loading.text": "Загрузка трекера…",
            "hud.title": "Трекер Пасхального кролика",
            "hud.collapse": "Свернуть статистику",
            "hud.status": "Статус:",
            "hud.arriving": "Прибытие через:",
            "hud.deliveringFor": "Доставляет уже:",
            "hud.arriveAtLocation": "Пасхальный кролик прибудет к вам примерно через",
            "hud.lastSpotted": "Последний раз замечен:",
            "hud.travelingSpeed": "Скорость движения:",
            "hud.eggsDelivered": "Доставлено яиц:",
            "hud.carrotsEaten": "Съедено моркови:",
            "hud.loadingRoute": "Загрузка маршрута…",
            "hud.loadingShort": "Загрузка...",
            "hud.countdownToTakeoff": "Обратный отсчёт до взлёта:",

            "status.complete": "Остров Пасхи, Чили - Пасхальный кролик завершил своё путешествие",
            "status.preparingTakeoff": "Подготовка к взлёту…",
            "status.liftoff": "Разрешение на взлёт получено — взлетает!",
            "status.preparing": "Подготовка…",
            "status.delivering": "Доставляет в {city}",
            "status.heading": "Направляется в: {dest}",
            "eta.delivering": "Сейчас доставляет яйца в {city}",

            "help.title": "Трекер Пасхального кролика - Раздел помощи",
            "help.close": "Закрыть помощь",
            "tab.about": "О проекте",
            "tab.settings": "Настройки",
            "tab.tos": "Условия использования",
            "tab.privacy": "Политика конфиденциальности",
            "tab.faq": "Частые вопросы",
            "tab.donate": "Поддержать",
            "tab.contact": "Контакты",

            "about.p1": "Трекер Пасхального кролика — это интерактивный опыт отслеживания в реальном времени, который следит за путешествием Пасхального кролика, пока он готовит и доставляет пасхальные корзины по всему миру. Трекер создан информативным, увлекательным и простым для восприятия и предоставляет живые обновления, прогресс по локациям и статистику путешествия в течение пасхального сезона.",
            "about.p2": "Разработка Трекера Пасхального кролика началась в 2025 году с целью создать современный трекер на основе карт, вдохновлённый традиционными праздничными системами отслеживания. После года разработки, тестирования и доработки 2026 год стал первым официальным годом живого отслеживания Пасхального кролика.",
            "about.p3": "Трекер создан, чтобы уравновесить реализм и воображение, предлагая пользователям способ следить за продвижением Кролика, не раскрывая слишком многого слишком рано. Некоторые детали намеренно вводятся со временем, чтобы сохранить волнение и загадочность путешествия.",
            "about.note": "Трекер Пасхального кролика предназначен для развлечения и сезонного удовольствия и ежегодно обновляется для повышения точности, производительности и качества отображения.",

            "settings.autosave": "Все изменения сохраняются автоматически.",
            "settings.lang.title": "🌐 Язык",
            "settings.lang.desc": "Выберите язык текста трекера. Ваш выбор сохраняется на этом устройстве.",
            "settings.map.title": "🗺️ Карта",
            "settings.map.desc1": "Включите 3D-отслеживание, чтобы показать Пасхального кролика как 3D-модель на 3D-глобусе. При достаточном отдалении модель автоматически переключается на 2D-спрайт. При отключении 3D-отслеживания используется плоская 2D-карта с классическим изображением Кролика.",
            "settings.map.note": "Когда 3D-отслеживание включено, глобус отображается в 3D. Когда отключено, карта всегда плоская в 2D.",
            "settings.map.desc2html": "Переключайтесь между стилями карты «Стандартный» и «Спутник». | <strong>Если стандартный стиль не загружается, переключитесь на спутниковый.</strong>",
            "settings.audio.title": "🎵 Звук",
            "settings.audio.desc": "Включение и выключение фоновой музыки. Некоторым браузерам требуется взаимодействие со страницей, прежде чем начнётся воспроизведение звука.",
            "settings.hud.title": "📊 HUD",
            "settings.hud.speedDesc": "Выберите, отображать ли скорость движения в милях в час или в километрах в час.",
            "settings.hud.streamerDesc": "Режим стримера скрывает оценку «Кролик прибудет к вам примерно через…», не давая зрителям вашей трансляции определить ваше местоположение.",
            "settings.tracking.title": "📍 Отслеживание",
            "settings.tracking.hopDesc": "Включение и выключение анимации прыжков Пасхального кролика во время движения (только 2D).",
            "settings.tracking.trailsDesc": "Показывать линию следа вдоль маршрута между посещёнными местами.",
            "settings.stats.title": "👁️ Видимость статистики",
            "settings.stats.desc": "Выберите, какая статистика отображается на панели HUD.",

            "tos.p1": "Прочитайте полные Условия использования на отдельной странице.",
            "tos.link": "Открыть Условия использования →",
            "tos.note": "Используя этот сайт, вы соглашаетесь с Условиями использования.",
            "privacy.p1": "Полная Политика конфиденциальности доступна на отдельной странице.",
            "privacy.link": "Открыть Политику конфиденциальности →",
            "privacy.note": "Здесь объясняется, какая информация может обрабатываться при использовании трекера.",
            "faq.p1": "Есть вопросы о трекере? Загляните на страницу часто задаваемых вопросов за ответами о том, как работает трекер, о настройках, стриминге, конфиденциальности и не только.",
            "faq.link": "Открыть Частые вопросы →",
            "faq.note": "Охватывает темы, включая Пасхального кролика, использование трекера, стриминг, технические вопросы и конфиденциальность.",
            "donate.p1": "Привет. Я Roblify, разработчик сайта «Трекер Пасхального кролика». Это сайт, который я люблю и к которому отношусь со страстью, ведь он делает Пасху веселее для всех, позволяя отслеживать Пасхального кролика, пока он разносит яйца по всему миру. Поддержка этого сайта, наряду с тем, что вы используете его для отслеживания, требует от меня денег, чтобы сайт продолжал работать. Пожертвование через Ko-fi стало бы прекрасным личным «спасибо» мне, и ваше пожертвование сделало бы содержание сайта куда меньшим финансовым бременем, чем вы думаете.",
            "donate.note": "Пожертвования добровольны и идут напрямую разработчику.",
            "contact.p1": "Если у вас есть вопросы, замечания или отзывы о Трекере Пасхального кролика, вы можете связаться напрямую.",
            "contact.email": "Эл. почта: support@easterbunnytracker.org",
            "contact.note": "Пожалуйста, дайте немного времени на ответ.",

            "city.title": "Сведения о текущем городе",
            "city.time": "Время в городе:",
            "city.moreInfo": "Подробнее:",
            "city.direction": "Направление движения:",
            "city.population": "Население:",
            "city.elevation": "Высота:",
            "city.note": "Примечание: указанная здесь информация может быть не всегда точной.",

            "btn.tracking3d.on": "3D-отслеживание: Вкл",
            "btn.tracking3d.off": "3D-отслеживание: Выкл",
            "btn.mapStyle.satellite": "Стиль карты: Спутник",
            "btn.mapStyle.standard": "Стиль карты: Стандартный",
            "btn.music.on": "Музыка: Вкл",
            "btn.music.off": "Музыка: Выкл",
            "btn.speed.mph": "Расстояние в: MPH",
            "btn.speed.kmh": "Расстояние в: KM/H",
            "btn.streamer.enabled": "Режим стримера: Включён",
            "btn.streamer.disabled": "Режим стримера: Выключен",
            "btn.hop.on": "Анимация прыжков: Вкл",
            "btn.hop.off": "Анимация прыжков: Выкл",
            "btn.trails.on": "Следы маршрута: Вкл",
            "btn.trails.off": "Следы маршрута: Выкл",
            "btn.cityInfo.hide": "🏙️ Скрыть сведения о городе",
            "btn.cityInfo.show": "🏙️ Показать сведения о городе",
            "btn.lock.unlock": "🔓 Разблокировать камеру",
            "btn.lock.lock": "🔒 Закрепить за Кроликом",
            "stat.eggs": "Доставлено яиц",
            "stat.carrots": "Съедено моркови",
            "stat.arrival": "Оценка прибытия",
            "stat.last": "Последний раз замечен",
            "stat.speed": "Скорость движения",
            "state.shown": "Показано",
            "state.hidden": "Скрыто",
        },
    };

    /* ------------------------------------------------------------------ *
     *  State
     * ------------------------------------------------------------------ */
    function readStoredLang() {
        try {
            // config.js provides loadSettings(); fall back to a direct read so
            // i18n still works if load order ever changes.
            if (typeof loadSettings === "function") {
                const s = loadSettings();
                if (s && typeof s.language === "string") return s.language;
            } else {
                const raw = localStorage.getItem("eb_tracker_settings_v1");
                if (raw) {
                    const s = JSON.parse(raw);
                    if (s && typeof s.language === "string") return s.language;
                }
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function isSupported(code) {
        return Object.prototype.hasOwnProperty.call(TRANSLATIONS, code);
    }

    let currentLang = (() => {
        const stored = readStoredLang();
        return (stored && isSupported(stored)) ? stored : DEFAULT_LANG;
    })();

    /* ------------------------------------------------------------------ *
     *  Lookup
     * ------------------------------------------------------------------ */
    function t(key, lang) {
        const code = (lang && isSupported(lang)) ? lang : currentLang;
        const table = TRANSLATIONS[code] || TRANSLATIONS[DEFAULT_LANG];
        if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
        const fallback = TRANSLATIONS[DEFAULT_LANG];
        if (Object.prototype.hasOwnProperty.call(fallback, key)) return fallback[key];
        return key; // last resort: show the key so a missing string is obvious
    }

    /* ------------------------------------------------------------------ *
     *  DOM application
     * ------------------------------------------------------------------ */
    function applyStatic(root) {
        const scope = root || document;

        scope.querySelectorAll("[data-i18n]").forEach((el) => {
            el.textContent = t(el.getAttribute("data-i18n"));
        });

        scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
            el.innerHTML = t(el.getAttribute("data-i18n-html"));
        });

        // data-i18n-attr="aria-label:help.close; title:some.key"
        scope.querySelectorAll("[data-i18n-attr]").forEach((el) => {
            const spec = el.getAttribute("data-i18n-attr");
            spec.split(";").forEach((pair) => {
                const idx = pair.indexOf(":");
                if (idx === -1) return;
                const attr = pair.slice(0, idx).trim();
                const key = pair.slice(idx + 1).trim();
                if (attr && key) el.setAttribute(attr, t(key));
            });
        });
    }

    function applyDocumentAttrs() {
        const html = document.documentElement;
        html.setAttribute("lang", currentLang);
        html.setAttribute("dir", RTL_LANGS.includes(currentLang) ? "rtl" : "ltr");
    }

    function getLang() { return currentLang; }

    function setLang(code) {
        if (!isSupported(code) || code === currentLang) {
            if (code === currentLang) return;
            if (!isSupported(code)) return;
        }
        currentLang = code;
        try {
            if (typeof saveSettings === "function") saveSettings({ language: code });
        } catch (e) { /* ignore persistence errors */ }

        applyDocumentAttrs();
        applyStatic(document);

        // Keep the dropdown in sync when the language is changed programmatically.
        const select = document.getElementById("languageSelect");
        if (select && select.value !== code) select.value = code;

        // Let dynamic UI (main.js button labels, etc.) re-render in the new language.
        document.dispatchEvent(new CustomEvent("i18n:changed", { detail: { lang: code } }));
    }

    /* ------------------------------------------------------------------ *
     *  Language dropdown wiring (Settings pane)
     * ------------------------------------------------------------------ */
    function populateSelect() {
        const select = document.getElementById("languageSelect");
        if (!select || select.dataset.i18nReady === "1") return;

        select.innerHTML = "";
        LANGUAGES.forEach(({ code, label }) => {
            const opt = document.createElement("option");
            opt.value = code;
            opt.textContent = label;
            select.appendChild(opt);
        });
        select.value = currentLang;
        select.dataset.i18nReady = "1";

        select.addEventListener("change", () => {
            setLang(select.value);
        });
    }

    function init() {
        applyDocumentAttrs();
        applyStatic(document);
        populateSelect();
    }

    // Deferred scripts run after the DOM is parsed, so the elements exist now;
    // still guard with DOMContentLoaded in case load order ever changes.
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }

    return {
        t,
        getLang,
        setLang,
        applyStatic,
        languages: LANGUAGES.slice(),
        DEFAULT_LANG,
    };
})();
