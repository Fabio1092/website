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
  /** PHP endpoint on Hostinger that e-mails the lead form (public/anfrage.php). */
  formEndpoint: "/anfrage.php",
  /** Explainer video (MP4 path in public/ or YouTube ID). Empty = show poster with "Video folgt". */
  videoSrc: "",
};

export const navLinks = [
  { label: "Klarheitscheck", href: "#klarheitscheck" },
  { label: "Ablauf", href: "#ablauf" },
  { label: "Themen", href: "#themen" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontakt", href: "#anfrage" },
];

/** Target of every "Klarheitscheck" CTA: the lead quiz. */
export const leadHref = "#anfrage";
