export const bookConfig = {
  title: "De Studentenbijbel",
  subtitle: "Gids voor jongvolwassenen",
  isbn: "TODO", // Guido: vul in
  releaseDate: "2026-05-28", // ~9 mei 2026
  coverImage: "/cover.jpg", // Guido: upload boek-cover naar /public/cover.jpg
  synopsis: `TODO: Voeg hier de boekbeschrijving in (100-200 woorden)`,

  preOrder: {
    enabled: true,
    url: "TODO", // Guido: Prometheus pre-order link
    buttonText: "Pre-order op Prometheus",
  },

  author: {
    name: "Guido van Winden",
    bio: "TODO: Author bio (optioneel)",
  },

  publisher: {
    name: "Uitgeverij Prometheus",
    logo: "/prometheus-logo.png", // Optioneel
  },

  seo: {
    description: "TODO: SEO omschrijving (160 karakters)",
    keywords: ["boek", "jongvolwassenen", "studentenbijbel"],
    ogImage: "/og-image.jpg", // Guido: upload OG image (1200x630px)
  },
};
