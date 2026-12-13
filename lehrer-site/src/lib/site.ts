export const siteConfig = {
  name: "Fabio Rumpf",
  brand: "PKV-Kompass Lehrer",
  phone: "0561 94033160",
  phoneHref: "tel:056194033160",
  email: "info@fr-makler.de",
  emailHref:
    "mailto:info@fr-makler.de?subject=Meine%20Anfrage%20%C3%BCber%20die%20Lehrer-Seite",
  calendlyPkvUrl: "https://calendly.com/fr-makler/pkv-erstgespraech",
  mainSiteUrl: "https://fr-makler.de",
  /** Explainer video (MP4 path in public/ or YouTube ID). Empty = show poster with "Video folgt". */
  videoSrc: "",
};

/** Every conversion runs through the Calendly booking page for the free PKV-Erstanalyse. */
export const leadHref = siteConfig.calendlyPkvUrl;
