export type DailyVerse = { ref: { es: string; en: string }; text: { es: string; en: string } };

export const verses: DailyVerse[] = [
  {
    ref: { es: "Isaías 41:10", en: "Isaiah 41:10" },
    text: {
      es: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
      en: "Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    },
  },
  {
    ref: { es: "Salmo 18:2", en: "Psalm 18:2" },
    text: {
      es: "Jehová, roca mía y castillo mío, y mi libertador; Dios mío, fortaleza mía, en él confiaré.",
      en: "The Lord is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge.",
    },
  },
  {
    ref: { es: "Mateo 11:28", en: "Matthew 11:28" },
    text: {
      es: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.",
      en: "Come to me, all you who are weary and burdened, and I will give you rest.",
    },
  },
  {
    ref: { es: "Juan 14:6", en: "John 14:6" },
    text: {
      es: "Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.",
      en: "Jesus answered, I am the way and the truth and the life. No one comes to the Father except through me.",
    },
  },
  {
    ref: { es: "Filipenses 4:13", en: "Philippians 4:13" },
    text: {
      es: "Todo lo puedo en Cristo que me fortalece.",
      en: "I can do all this through him who gives me strength.",
    },
  },
  {
    ref: { es: "Jeremías 29:11", en: "Jeremiah 29:11" },
    text: {
      es: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
      en: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    },
  },
  {
    ref: { es: "Salmo 23:1", en: "Psalm 23:1" },
    text: {
      es: "Jehová es mi pastor; nada me faltará.",
      en: "The Lord is my shepherd, I lack nothing.",
    },
  },
  {
    ref: { es: "Romanos 8:28", en: "Romans 8:28" },
    text: {
      es: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien.",
      en: "And we know that in all things God works for the good of those who love him.",
    },
  },
  {
    ref: { es: "Josué 1:9", en: "Joshua 1:9" },
    text: {
      es: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
      en: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    },
  },
  {
    ref: { es: "Salmo 46:1", en: "Psalm 46:1" },
    text: {
      es: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
      en: "God is our refuge and strength, an ever-present help in trouble.",
    },
  },
  {
    ref: { es: "Juan 3:16", en: "John 3:16" },
    text: {
      es: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
      en: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    },
  },
  {
    ref: { es: "Hebreos 13:8", en: "Hebrews 13:8" },
    text: {
      es: "Jesucristo es el mismo ayer, y hoy, y por los siglos.",
      en: "Jesus Christ is the same yesterday and today and forever.",
    },
  },
];

export const channelVideos = [
  { id: "SLS9acuxJRs", title: "La fe · Guilberto Quintero" },
  { id: "yUrjz3mdHRs", title: "Jueves de oración · José Caballero" },
  { id: "fFh9_IQs7Qs", title: "Servicio dominical · Benjamin Duarte" },
  { id: "MHg6wTkmRw0", title: "Jesús al medio día · J. Eliecer Ibarra" },
  { id: "x95R9_eUXrI", title: "Entremos · Luis Martines" },
  { id: "S7khshQbnt0", title: "Culto dominical · Natalye de Guilbaud" },
  { id: "x66Kp_8d3Ek", title: "¿Debe el cristiano diezmar? · Gilberto Quintero" },
  { id: "A_VVE0bkCdY", title: "¿Tomas en cuenta al Espíritu Santo? · José Caballero" },
] as const;

function panamaDayIndex(now = new Date()) {
  const shifted = new Date(now.getTime() - 5 * 60 * 60 * 1000);
  const year = shifted.getUTCFullYear();
  const start = Date.UTC(year, 0, 0);
  const day = Date.UTC(year, shifted.getUTCMonth(), shifted.getUTCDate());
  return Math.floor((day - start) / 86400000);
}

export function dailyVerse(now = new Date()) {
  return verses[panamaDayIndex(now) % verses.length];
}

export function dailyVideo(now = new Date()) {
  return channelVideos[panamaDayIndex(now) % channelVideos.length];
}
