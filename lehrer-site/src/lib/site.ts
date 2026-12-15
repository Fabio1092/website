export const siteConfig = {
  name: "Fabio Rumpf",
  brand: "FR Makler",
  claim: "Spezialist für Lehrerabsicherung",
  phone: "0561 94033160",
  phoneHref: "tel:056194033160",
  email: "info@fr-makler.de",
  emailHref:
    "mailto:info@fr-makler.de?subject=Meine%20Anfrage%20%C3%BCber%20die%20Lehrer-Seite",
  /** Terminbuchung (Calendly) – hier den Buchungslink ändern. */
  calendlyPkvUrl: "https://calendly.com/fr-makler/pkv-erstgespraech",
  /** WhatsApp-Nummer im internationalen Format ohne + und ohne Leerzeichen (wie auf fr-makler.de). */
  whatsappNumber: "4956194033160",
  /** Vorformulierte WhatsApp-Nachricht. */
  whatsappMessage:
    "Hallo FR Makler, ich bin Lehrer und habe eine Frage zu PKV, Beihilfe oder Berufsunfähigkeit. Könnt ihr mir kurz weiterhelfen?",
  mainSiteUrl: "https://fr-makler.de",
  /** Explainer video (MP4 path in public/ or YouTube ID). Empty = show poster with "Video folgt". */
  videoSrc: "",
};

/** Every booking runs through the Calendly page for the free PKV-Erstanalyse / Erstgespräch. */
export const leadHref = siteConfig.calendlyPkvUrl;
export const BOOKING_URL = leadHref;

/** wa.me link with the prepared message, URL-encoded. */
export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
