import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "es" | "en";

const STORAGE_KEY = "zuriel-locale";

type Dictionary = typeof es;

const es = {
  brand: "Templo Zuriel",
  tagline: "Cuya roca es solo Dios",
  denomination: "De las Asambleas de Dios",
  place: "San Miguelito, Panamá",
  nav: {
    home: "Inicio",
    about: "Nosotros",
    campuses: "Sedes",
    social: "Redes",
    join: "Participar",
    registry: "Registro",
    menu: "Menú",
    close: "Cerrar",
    visit: "Cómo llegar",
  },
  lang: { es: "ES", en: "EN", label: "Idioma" },
  home: {
    eyebrow: "Asambleas de Dios · Panamá",
    lead: "Somos un pueblo al servicio de la comunidad: una iglesia con las bases y el fundamento en nuestra Roca, Salvador y dador de vida, quien es Jesús.",
    join: "Quiero participar",
    years: "38 años",
    span: "1988 — 2026",
    anniversary: "Aniversario",
    verseRef: "Isaías 41:10",
    verse:
      "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
    factsTitle: "Una familia, dos casas",
    facts: [
      {
        k: "1988",
        t: "El comienzo",
        d: "El templo nace para adorar a Dios y servir a su barrio.",
      },
      {
        k: "38",
        t: "Años en 2026",
        d: "Este año la familia celebró treinta y ocho años de fidelidad.",
      },
      {
        k: "02",
        t: "Sedes",
        d: "Mano de Piedra y Templo Zuriel N.º 2, un mismo pueblo.",
      },
    ],
    mapTitle: "Dónde congregarnos",
    mapLead:
      "La sede de Mano de Piedra está en Calle Principal, Cerro Batea, San Miguelito. El mapa de abajo es esa casa.",
    mapFrame: "Mapa de Templo Zuriel en Cerro Batea, Mano de Piedra",
    openMaps: "Abrir en Google Maps",
    route: "Cómo llegar",
    secondTitle: "Templo Zuriel N.º 2",
    secondLead:
      "La segunda sede tiene su propia ficha en Google. Ábrela para la ruta exacta.",
    secondCta: "Ver Zuriel N.º 2",
    socialTitle: "Síguenos esta semana",
    socialLead:
      "Los cultos y avisos se publican en Facebook, Instagram y YouTube. Allí está el pulso de la casa.",
    socialCta: "Todos los perfiles",
  },
  about: {
    eyebrow: "Conócenos",
    title: "Un pueblo afirmado en la Roca",
    lead: "Templo Zuriel es una iglesia de las Asambleas de Dios en San Miguelito. No empezamos en una página: empezamos en una comunidad.",
    p1: "Desde 1988 esta familia se reúne para adorar, orar y acompañar a la gente de su alrededor. En 2026 cumplimos 38 años. El lema no ha cambiado: nuestra roca es solo Dios.",
    p2: "Somos un pueblo al servicio de la comunidad. El fundamento no es un edificio ni un calendario. Es Jesús, Salvador y dador de vida. Cada sede —Mano de Piedra y Zuriel N.º 2— comparte esa misma confesión.",
    p3: "Si es tu primera vez, no necesitas saber el orden del culto. Llega, siéntate, y deja que la casa te reciba. Los horarios de la semana se anuncian en nuestras redes, para que siempre veas la convocatoria real y no una fecha vieja.",
    points: [
      {
        t: "Adoración",
        d: "Nos reunimos para glorificar el nombre de Jesús con la Palabra, la oración y el canto.",
      },
      {
        t: "Comunidad",
        d: "Queremos ser útiles en el barrio: una iglesia cercana, no un letrero lejano.",
      },
      {
        t: "Esperanza",
        d: "Isaías 41:10 sigue siendo la palabra que nos sostiene: no temas, porque Él está contigo.",
      },
    ],
  },
  campuses: {
    eyebrow: "Sedes",
    title: "Dos casas, una roca",
    lead: "Elige la sede más cercana. La de Mano de Piedra tiene pin confirmado; la N.º 2 abre su ficha de Google.",
    manoName: "Templo Zuriel · Mano de Piedra",
    manoAddress: "Calle Principal, Cerro Batea",
    manoArea: "Mano de Piedra · San Miguelito, Panamá",
    manoNote:
      "El enlace oficial de Google ubica el templo en Calle Principal de Cerro Batea, en el sector de Mano de Piedra.",
    dosName: "Templo Zuriel N.º 2",
    dosAddress: "Segunda sede",
    dosArea: "Panamá",
    dosNote:
      "La ubicación exacta está en la ficha de Google de Templo Zuriel N.º 2. Ábrela para ruta y referencias.",
    frame: "Mapa",
    listing: "Ficha en Google",
  },
  social: {
    eyebrow: "Conecta",
    title: "Todos los perfiles",
    lead: "Un solo lugar para seguir cultos, avisos y la vida de la iglesia.",
    facebook: "Facebook",
    facebookD: "Cultos, avisos y la comunidad del templo.",
    instagram: "Instagram",
    instagramD: "La casa en imágenes: @templo_zuriel_panama.",
    youtube: "YouTube",
    youtubeD: "Transmisiones y mensajes en @templozuriel.",
    mano: "Mapa · Mano de Piedra",
    manoD: "Calle Principal, Cerro Batea, San Miguelito.",
    dos: "Mapa · Zuriel N.º 2",
    dosD: "Ficha de Google de la segunda sede.",
    open: "Abrir",
  },
  join: {
    eyebrow: "Participar",
    title: "Quédate cerca",
    lead: "Suscríbete para recibir avisos, o dinos cómo te gustaría servir. Queda guardado para el equipo de la iglesia.",
    newsTitle: "Avisos de la iglesia",
    newsLead: "Nombre y correo. Te escribimos cuando haya convocatoria.",
    volTitle: "Quiero servir",
    volLead: "Cuéntanos tu sede y el área donde puedes ayudar.",
    name: "Nombre",
    email: "Correo",
    phone: "Teléfono",
    phoneHint: "Opcional",
    campus: "Sede",
    area: "Área",
    note: "Nota",
    noteHint: "Horario, dones o una pregunta breve",
    sendNews: "Suscribirme",
    sendVol: "Enviar disponibilidad",
    sending: "Enviando…",
    newsOk: "Listo. Tu suscripción quedó guardada.",
    newsAlready: "Este correo ya estaba. Actualizamos tu nombre y tu sede.",
    volOk: "Gracias. El equipo ya puede ver tu disponibilidad.",
    invalid: "Revisa los campos e inténtalo de nuevo.",
    fail: "No se pudo guardar. Inténtalo otra vez en un momento.",
    campuses: {
      mano: "Mano de Piedra",
      dos: "Zuriel N.º 2",
      ambas: "Ambas sedes",
    },
    areas: {
      acogida: "Acogida",
      alabanza: "Alabanza",
      ninos: "Niños",
      jovenes: "Jóvenes",
      oracion: "Intercesión",
      medios: "Medios y transmisión",
      social: "Acción social",
      apoyo: "Apoyo general",
    },
  },
  registry: {
    eyebrow: "Oficina",
    title: "Registro de la iglesia",
    lead: "Suscripciones y voluntarios guardados en la base de datos. Es la lista de seguimiento del templo: no la compartas.",
    news: "Suscripciones",
    vols: "Voluntarios",
    emptyNews: "Todavía no hay suscripciones.",
    emptyVols: "Todavía no hay voluntarios.",
    loading: "Cargando el registro…",
    fail: "No se pudo leer el registro.",
    remove: "Retirar",
    confirm: "¿Retirar esta entrada?",
    yes: "Sí, retirar",
    no: "Cancelar",
    status: "Estado",
    statuses: {
      nuevo: "Nuevo",
      en_contacto: "En contacto",
      sirviendo: "Sirviendo",
    },
    count: "entradas",
  },
  footer: {
    verse: "Nuestra roca es solo Dios.",
    rights: "Templo Zuriel de las Asambleas de Dios",
  },
};

const en: Dictionary = {
  brand: "Templo Zuriel",
  tagline: "Our rock is God alone",
  denomination: "Assemblies of God",
  place: "San Miguelito, Panama",
  nav: {
    home: "Home",
    about: "About",
    campuses: "Campuses",
    social: "Social",
    join: "Take part",
    registry: "Registry",
    menu: "Menu",
    close: "Close",
    visit: "Directions",
  },
  lang: { es: "ES", en: "EN", label: "Language" },
  home: {
    eyebrow: "Assemblies of God · Panama",
    lead: "We are a people serving the community: a church whose foundation is our Rock, Savior, and giver of life — Jesus.",
    join: "I want to take part",
    years: "38 years",
    span: "1988 — 2026",
    anniversary: "Anniversary",
    verseRef: "Isaiah 41:10",
    verse:
      "Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    factsTitle: "One family, two houses",
    facts: [
      {
        k: "1988",
        t: "The beginning",
        d: "The church was born to worship God and serve its neighborhood.",
      },
      {
        k: "38",
        t: "Years in 2026",
        d: "This year the family marked thirty-eight years of faithfulness.",
      },
      {
        k: "02",
        t: "Campuses",
        d: "Mano de Piedra and Templo Zuriel No. 2, one people.",
      },
    ],
    mapTitle: "Where we gather",
    mapLead:
      "The Mano de Piedra campus is on Calle Principal, Cerro Batea, San Miguelito. The map below is that house.",
    mapFrame: "Map of Templo Zuriel at Cerro Batea, Mano de Piedra",
    openMaps: "Open in Google Maps",
    route: "Directions",
    secondTitle: "Templo Zuriel No. 2",
    secondLead:
      "The second campus has its own Google listing. Open it for the exact route.",
    secondCta: "See Zuriel No. 2",
    socialTitle: "Follow us this week",
    socialLead:
      "Services and notices go out on Facebook, Instagram, and YouTube. That is the living pulse of the house.",
    socialCta: "All profiles",
  },
  about: {
    eyebrow: "About us",
    title: "A people set on the Rock",
    lead: "Templo Zuriel is an Assemblies of God church in San Miguelito. We did not begin on a webpage. We began in a neighborhood.",
    p1: "Since 1988 this family has gathered to worship, pray, and walk with the people around it. In 2026 we reached 38 years. The motto has not moved: our rock is God alone.",
    p2: "We are a people in service to the community. The foundation is not a building or a calendar. It is Jesus, Savior and giver of life. Each campus — Mano de Piedra and Zuriel No. 2 — shares that same confession.",
    p3: "If this is your first visit, you do not need to know the order of service. Come, sit, and let the house receive you. Weekly times are posted on our social profiles, so you always see the real invitation rather than an old date.",
    points: [
      {
        t: "Worship",
        d: "We gather to glorify the name of Jesus with the Word, prayer, and song.",
      },
      {
        t: "Community",
        d: "We want to be useful in the neighborhood: a nearby church, not a distant sign.",
      },
      {
        t: "Hope",
        d: "Isaiah 41:10 is still the word that holds us: do not fear, for He is with you.",
      },
    ],
  },
  campuses: {
    eyebrow: "Campuses",
    title: "Two houses, one rock",
    lead: "Choose the nearer campus. Mano de Piedra has a confirmed pin; No. 2 opens its Google listing.",
    manoName: "Templo Zuriel · Mano de Piedra",
    manoAddress: "Calle Principal, Cerro Batea",
    manoArea: "Mano de Piedra · San Miguelito, Panama",
    manoNote:
      "The official Google link places the church on Calle Principal in Cerro Batea, in the Mano de Piedra area.",
    dosName: "Templo Zuriel No. 2",
    dosAddress: "Second campus",
    dosArea: "Panama",
    dosNote:
      "The exact spot is on the Google listing for Templo Zuriel No. 2. Open it for directions and landmarks.",
    frame: "Map",
    listing: "Google listing",
  },
  social: {
    eyebrow: "Connect",
    title: "Every profile",
    lead: "One place to follow services, notices, and the life of the church.",
    facebook: "Facebook",
    facebookD: "Services, notices, and the church community.",
    instagram: "Instagram",
    instagramD: "The house in pictures: @templo_zuriel_panama.",
    youtube: "YouTube",
    youtubeD: "Livestreams and messages at @templozuriel.",
    mano: "Map · Mano de Piedra",
    manoD: "Calle Principal, Cerro Batea, San Miguelito.",
    dos: "Map · Zuriel No. 2",
    dosD: "Google listing for the second campus.",
    open: "Open",
  },
  join: {
    eyebrow: "Take part",
    title: "Stay close",
    lead: "Subscribe for notices, or tell us how you would like to serve. It is saved for the church team.",
    newsTitle: "Church notices",
    newsLead: "Name and email. We write when there is a gathering.",
    volTitle: "I want to serve",
    volLead: "Tell us your campus and where you can help.",
    name: "Name",
    email: "Email",
    phone: "Phone",
    phoneHint: "Optional",
    campus: "Campus",
    area: "Area",
    note: "Note",
    noteHint: "Schedule, gifts, or a short question",
    sendNews: "Subscribe",
    sendVol: "Send availability",
    sending: "Sending…",
    newsOk: "Done. Your subscription is saved.",
    newsAlready: "This email was already here. We updated your name and campus.",
    volOk: "Thank you. The team can now see your availability.",
    invalid: "Check the fields and try again.",
    fail: "We could not save that. Please try again in a moment.",
    campuses: {
      mano: "Mano de Piedra",
      dos: "Zuriel No. 2",
      ambas: "Both campuses",
    },
    areas: {
      acogida: "Welcome",
      alabanza: "Worship",
      ninos: "Children",
      jovenes: "Youth",
      oracion: "Prayer",
      medios: "Media and stream",
      social: "Community care",
      apoyo: "General support",
    },
  },
  registry: {
    eyebrow: "Office",
    title: "Church registry",
    lead: "Subscriptions and volunteers stored in the database. This is the church follow-up list — please do not share it.",
    news: "Subscriptions",
    vols: "Volunteers",
    emptyNews: "No subscriptions yet.",
    emptyVols: "No volunteers yet.",
    loading: "Loading the registry…",
    fail: "The registry could not be read.",
    remove: "Remove",
    confirm: "Remove this entry?",
    yes: "Yes, remove",
    no: "Cancel",
    status: "Status",
    statuses: {
      nuevo: "New",
      en_contacto: "In touch",
      sirviendo: "Serving",
    },
    count: "entries",
  },
  footer: {
    verse: "Our rock is God alone.",
    rights: "Templo Zuriel of the Assemblies of God",
  },
};

const dictionaries = { es, en };

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
} | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const value = useMemo(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale outside provider");
  return ctx;
}
