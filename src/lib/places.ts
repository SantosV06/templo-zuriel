export const places = {
  mano: {
    lat: 9.062109,
    lng: -79.493787,
    plusCode: "67X2 3G64+RFW",
    maps: "https://maps.app.goo.gl/VUUYmd7DByPeTiDr9",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=9.062109,-79.493787",
    embed:
      "https://maps.google.com/maps?q=9.062109,-79.493787&hl=es&z=17&output=embed",
  },
  dos: {
    maps: "https://www.google.com/maps/search/?api=1&query=Templo%20Zuriel%20N%C2%B02",
    listing:
      "https://www.google.com/search?kgmid=%2Fg%2F11kpnkvzc1&q=Templo%20Zuriel%20N%C2%B02&hl=es",
    embed:
      "https://maps.google.com/maps?q=Templo%20Zuriel%20N%C2%B02%20Panam%C3%A1&hl=es&z=15&output=embed",
  },
  socials: {
    facebook: "https://www.facebook.com/share/19zXty6AZo/",
    instagram: "https://www.instagram.com/templo_zuriel_panama",
    youtube: "https://www.youtube.com/@templozuriel",
  },
} as const;

export const campuses = ["mano", "dos", "ambas"] as const;
export type Campus = (typeof campuses)[number];

export const areas = [
  "acogida",
  "alabanza",
  "ninos",
  "jovenes",
  "oracion",
  "medios",
  "social",
  "apoyo",
] as const;
export type Area = (typeof areas)[number];

export const statuses = ["nuevo", "en_contacto", "sirviendo"] as const;
export type VolunteerStatus = (typeof statuses)[number];
