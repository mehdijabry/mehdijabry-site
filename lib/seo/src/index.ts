/**
 * Le référencement du site public, en un seul endroit.
 *
 * POURQUOI CE PAQUET EXISTE. mehdijabry.dev est une application React servie en bloc : le serveur
 * renvoyait le même `index.html` pour `/`, `/work`, `/pricing`, `/about`… Vu de Google, le site
 * n'avait donc qu'une seule page — même titre, même description, aucune URL canonique. Les pages
 * se concurrençaient entre elles au lieu de se compléter.
 *
 * Le serveur Express lit maintenant ces fiches et réécrit l'en-tête de la page AVANT de l'envoyer,
 * et le navigateur applique les mêmes valeurs quand on change de page sans recharger. Une seule
 * source, deux consommateurs : `artifacts/api-server` (ce que voit le robot) et
 * `artifacts/portfolio` (ce que voit l'onglet du visiteur).
 *
 * RÈGLE DE FOND, elle vaut pour tout ce fichier : aucun chiffre, aucune coordonnée et aucune
 * promesse n'est écrite ici sans être déjà publiée sur le site lui-même. Les prix viennent de
 * `artifacts/portfolio/src/lib/pricing.ts`, le téléphone et le courriel du pied de page et de la
 * page Contact, les villes desservies de la page Contact. Si une de ces sources change, cette
 * fiche change aussi — sinon Google affiche une promesse que le site ne tient pas.
 */

/** Ce que le site publie déjà de lui-même. Rien n'est inventé ici. */
export const SITE = {
  origine: "https://mehdijabry.dev",
  nom: "Mehdi Jabry",
  /** Le nom complet, tel qu'il est écrit sur la page À propos. */
  nomComplet: "Mohamed Mehdi Jabry",
  courriel: "contact@mehdijabry.dev",
  /** Affiché dans le pied de page et sur la page Contact. Jamais retapé de mémoire. */
  telephone: "+1-438-525-7119",
  /**
   * L'adresse, lue dans `GET /api/admin/settings` le 7 octobre 2026 — jamais retapée de mémoire,
   * comme le numéro de téléphone.
   *
   * LE NUMÉRO D'APPARTEMENT EST VOLONTAIREMENT ABSENT. Les réglages portent « Appartement 7 » ;
   * il ne sort ni dans un pied de page de courriel de prospection, ni ici. Rue, code postal et
   * ville suffisent à Google pour ancrer le commerce, et c'est tout ce qu'un visiteur a besoin
   * de savoir d'un studio qui se déplace chez ses clients.
   */
  rue: "3051, rue du Père-Bressani",
  codePostal: "G8Z 1T5",
  ville: "Trois-Rivières",
  region: "QC",
  pays: "CA",
  langue: "fr-CA",
  image: "/og.png",
  /** Les deux seuls profils que le site lui-même met en lien. */
  profils: [
    "https://www.linkedin.com/in/mehdijabry/",
    "https://github.com/mehdijabry/mehdijabry",
  ],
  /** Recopié de la section « Où je me déplace » de la page Contact. */
  dessert: [
    "Trois-Rivières",
    "Cap-de-la-Madeleine",
    "Trois-Rivières-Ouest",
    "Pointe-du-Lac",
    "Saint-Louis-de-France",
    "Sainte-Marthe-du-Cap",
    "Shawinigan",
    "Louiseville",
    "Drummondville",
    "Sorel-Tracy",
  ],
  /** Les trois formules de pricing.ts, en dollars canadiens : 375, 790, 1 290. */
  fourchettePrix: "CA$375-CA$1290",
} as const;

export type Fiche = {
  /** Moins de 60 caractères : au-delà, Google coupe. */
  titre: string;
  /** 120 à 160 caractères. Doit tenir la promesse du titre. */
  description: string;
  /** Le fil d'Ariane après l'accueil. Absent sur l'accueil. */
  fil?: string;
  /** Page utile mais à garder hors de l'index (remerciement, espace privé). */
  horsIndex?: boolean;
  /** Présence au plan du site. Absent = la page n'y figure pas. */
  plan?: { priorite: number; frequence: "daily" | "weekly" | "monthly" | "yearly" };
  /**
   * Le titre et la description en anglais, pour l'onglet du visiteur qui bascule la langue.
   * Ils ne partent JAMAIS dans l'en-tête servi au robot : le site n'a qu'une adresse par page,
   * elle est en français, et annoncer deux langues sur une seule URL est une erreur classique
   * qui fait disparaître la page des deux index au lieu de la faire apparaître dans les deux.
   */
  en?: { titre: string; description: string };
};

/**
 * Les pages publiques. L'ordre est celui du plan du site.
 *
 * Les titres sont écrits pour ce qu'un commerçant d'ici tape réellement dans Google — « création
 * site web Trois-Rivières », « tarif site web », « développeur web Trois-Rivières » — et non pour
 * répéter le nom du studio sur chaque page : `og:site_name` s'en charge, et Google l'ajoute
 * lui-même en fin de titre quand il juge que c'est utile.
 */
export const FICHES: Record<string, Fiche> = {
  "/": {
    titre: "Création de site web à Trois-Rivières · Mehdi Jabry",
    description:
      "Sites web pour les commerces de Trois-Rivières et de la Mauricie. Plutôt qu'un devis, je livre une maquette — et le site est en ligne en 48 heures.",
    plan: { priorite: 1.0, frequence: "weekly" },
    en: {
      titre: "Web design in Trois-Rivières · Mehdi Jabry",
      description:
        "Websites for local businesses in Trois-Rivières and the Mauricie region. Instead of a quote, I deliver a mockup — and the site is live within 48 hours.",
    },
  },
  /* `/work` EST REVENUE LE 17/12/2026 — MAIS CE N'EST PLUS LA MÊME PAGE.
     Celle du 21/10 exposait les maquettes de prospects, et Mehdi l'avait fait
     retirer pour cette raison précise : « je ne veux pas que quelqu'un accède
     à une maquette qui porte un nom légal ». Cette règle tient toujours, et la
     nouvelle page n'en montre AUCUNE : uniquement cinq produits dont il
     possède le nom, plus un client qui a donné son accord.

     Elle revient parce que pressing90.live n'a qu'un seul domaine qui le lie —
     celui-ci — et que ses 95 liens dataient justement de l'ancienne page, donc
     ne sont plus servis. Un auto-lien ne transmet presque pas d'autorité, mais
     il crée un chemin d'exploration, et 1 326 pages attendaient d'être
     explorées. Voir `pages/work.tsx` pour la mesure complète. */
  "/work": {
    titre: "Projets — les produits que j'ai construits et mis en ligne",
    description:
      "Pressing 90′, ReconcilPDF, Preuve QC, WeakSpot Finder, Brain to Field. Cinq adresses qui répondent aujourd'hui, ouvertes en un clic — aucune maquette de prospect.",
    fil: "Projets",
    plan: { priorite: 0.7, frequence: "monthly" },
    en: {
      titre: "Work — the products I have built and shipped",
      description:
        "Pressing 90′, ReconcilPDF, Preuve QC, WeakSpot Finder, Brain to Field. Five addresses that answer today, one click away — and no client mockups.",
    },
  },
  "/pricing": {
    titre: "Tarifs — 375 $, 790 $ ou 1 290 $, sans surprise",
    description:
      "Trois formules : page unique 375 $, site vitrine 790 $, site vitrine enrichi 1 290 $. Options à la carte, délai annoncé, prix calculé devant vous.",
    fil: "Tarifs",
    plan: { priorite: 0.9, frequence: "monthly" },
    en: {
      titre: "Pricing — CA$375, CA$790 or CA$1,290, no surprises",
      description:
        "Three tiers: single page CA$375, brochure site CA$790, extended brochure site CA$1,290. À-la-carte options, stated lead time, price computed in front of you.",
    },
  },
  "/start": {
    titre: "Configurer votre devis en ligne, en 2 minutes",
    description:
      "Choisissez le type de site, les options et le délai : le prix s'affiche en direct. Pas de rendez-vous à prendre, pas de rappel commercial.",
    fil: "Devis",
    plan: { priorite: 0.8, frequence: "monthly" },
    en: {
      titre: "Configure your quote online, in 2 minutes",
      description:
        "Pick the type of site, the options and the deadline: the price updates live. No meeting to book, no sales call back.",
    },
  },
  "/about": {
    titre: "À propos — Mohamed Mehdi Jabry, développeur web",
    description:
      "35 ans, établi à Trois-Rivières. Trois maîtrises en gestion, en marketing et en projet, aucune en informatique — et des sites livrés en quelques jours.",
    fil: "À propos",
    plan: { priorite: 0.7, frequence: "monthly" },
    en: {
      titre: "About — Mohamed Mehdi Jabry, web developer",
      description:
        "35, based in Trois-Rivières, Quebec. Three master's degrees in management, branding and project management, none in computer science — and sites shipped in days.",
    },
  },
  "/contact": {
    titre: "Contact — développeur web à Trois-Rivières",
    description:
      "Écrivez à contact@mehdijabry.dev ou appelez le 438 525-7119. Réponse le jour même, souvent dans l'heure. Je me déplace de Trois-Rivières à Sorel-Tracy.",
    fil: "Contact",
    plan: { priorite: 0.8, frequence: "monthly" },
    en: {
      titre: "Contact — web developer in Trois-Rivières",
      description:
        "Write to contact@mehdijabry.dev or call 438 525-7119. Same-day reply, often within the hour. I travel from Trois-Rivières to Sorel-Tracy.",
    },
  },
  "/legal": {
    titre: "Mentions légales et vie privée",
    description:
      "Identité du studio, conditions de travail et traitement des renseignements personnels. Studio web indépendant établi à Trois-Rivières, au Québec.",
    fil: "Mentions légales",
    plan: { priorite: 0.3, frequence: "yearly" },
    en: {
      titre: "Legal notice and privacy",
      description:
        "Who runs the studio, the terms of the work and how personal information is handled. Independent web studio based in Trois-Rivières, Quebec.",
    },
  },
  "/thanks": {
    titre: "Merci — votre message est parti",
    description: "Confirmation d'envoi.",
    fil: "Merci",
    horsIndex: true,
    en: {
      titre: "Thank you — your message is on its way",
      description:
        "Send confirmation.",
    },
  },
};

/** Ce que reçoit une adresse inconnue : un vrai 404, jamais une page vide renvoyée avec un 200. */
export const FICHE_INTROUVABLE: Fiche = {
  titre: "Page introuvable",
  description: "Cette adresse n'existe pas sur mehdijabry.dev.",
  horsIndex: true,
};

/** L'espace d'administration et les liens de facture : utiles, privés, jamais indexés. */
const PREFIXES_PRIVES = ["/admin", "/f/", "/o/", "/go/", "/api/", "/maquette-v1/"];

/** Enlève la barre oblique finale et la chaîne de requête. `/work/` et `/work?x=1` sont `/work`. */
export function normaliser(chemin: string): string {
  const sansRequete = chemin.split("?")[0]!.split("#")[0]!;
  if (sansRequete === "/" || sansRequete === "") return "/";
  return sansRequete.replace(/\/+$/, "") || "/";
}

export function estPrive(chemin: string): boolean {
  const c = normaliser(chemin);
  return PREFIXES_PRIVES.some((p) => c === p.replace(/\/$/, "") || c.startsWith(p));
}

/** La fiche d'une adresse. `null` quand l'adresse n'existe pas — l'appelant répond alors 404. */
export function fiche(chemin: string): Fiche | null {
  const c = normaliser(chemin);
  if (estPrive(c)) {
    return { titre: "Espace privé", description: "Accès réservé.", horsIndex: true };
  }
  return FICHES[c] ?? null;
}

/** Les adresses du plan du site, dans l'ordre de déclaration. */
export function cheminsDuPlan(): Array<{ chemin: string; priorite: number; frequence: string }> {
  return Object.entries(FICHES)
    .filter(([, f]) => f.plan)
    .map(([chemin, f]) => ({ chemin, priorite: f.plan!.priorite, frequence: f.plan!.frequence }));
}

// ───────────────────────────── Données structurées ─────────────────────────────

/**
 * Le studio lui-même, décrit une seule fois et référencé partout ailleurs par son identifiant.
 *
 * L'adresse est celle des réglages de facturation, sans le numéro d'appartement (voir SITE.rue).
 * Elle ouvre le résultat enrichi « commerce local » : sans `streetAddress` ni `postalCode`, Google
 * accepte la fiche mais la signale incomplète. Ce qu'elle ne doit JAMAIS contenir, c'est une
 * adresse approchée — un faux détail de localisation se retourne contre un commerce local.
 */
function studio() {
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE.origine}/#studio`,
    name: SITE.nom,
    url: `${SITE.origine}/`,
    image: `${SITE.origine}${SITE.image}`,
    email: SITE.courriel,
    telephone: SITE.telephone,
    priceRange: SITE.fourchettePrix,
    description:
      "Studio web indépendant établi à Trois-Rivières : sites vitrines et pages de lancement pour les commerces de la Mauricie et du Centre-du-Québec.",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.rue,
      postalCode: SITE.codePostal,
      addressLocality: SITE.ville,
      addressRegion: SITE.region,
      addressCountry: SITE.pays,
    },
    areaServed: SITE.dessert.map((ville) => ({ "@type": "City", name: ville })),
    founder: {
      "@type": "Person",
      name: SITE.nomComplet,
      jobTitle: "Développeur web",
      url: `${SITE.origine}/about`,
      sameAs: [...SITE.profils],
    },
    knowsLanguage: ["fr-CA", "en-CA"],
    sameAs: [...SITE.profils],
  };
}

function siteWeb() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.origine}/#site`,
    url: `${SITE.origine}/`,
    name: SITE.nom,
    inLanguage: SITE.langue,
    publisher: { "@id": `${SITE.origine}/#studio` },
  };
}

/**
 * Les trois formules, aux prix réellement affichés sur /pricing.
 *
 * Deux pièges relevés par validator.schema.org le 7 octobre 2026, et ils sont généraux :
 * `position` n'existe pas sur une `Offer` (c'est une propriété de `ListItem` — l'ordre du tableau
 * suffit), et `deliveryLeadTime` attend une `QuantitativeValue`, pas une phrase. « 24 à 48 h »
 * devient donc 1 à 2 jours, en code d'unité normalisé.
 */
function catalogue() {
  const offres: Array<[string, string, number, number, number]> = [
    ["SPARK", "Page unique", 375, 1, 2],
    ["VITRINE", "Site vitrine", 790, 3, 5],
    ["VITRINE+", "Site vitrine enrichi", 1290, 5, 7],
  ];
  return {
    "@type": "OfferCatalog",
    name: "Formules de site web",
    itemListElement: offres.map(([nom, sous, prix, jourMin, jourMax]) => ({
      "@type": "Offer",
      name: `${nom} — ${sous}`,
      price: String(prix),
      priceCurrency: "CAD",
      availability: "https://schema.org/InStock",
      deliveryLeadTime: {
        "@type": "QuantitativeValue",
        minValue: jourMin,
        maxValue: jourMax,
        unitCode: "DAY",
      },
      itemOffered: {
        "@type": "Service",
        name: sous,
        serviceType: "Création de site web",
        // Le territoire desservi est déclaré une seule fois, sur le studio, et référencé ici par
        // son identifiant : le répéter sur chacune des trois offres triplait le bloc pour rien.
        provider: { "@id": `${SITE.origine}/#studio` },
      },
    })),
  };
}

/**
 * Le bloc JSON-LD d'une page. Le robot le lit sans exécuter une ligne de React — c'est tout
 * l'intérêt : le corps de la page, lui, dépend d'un paquet JavaScript de 800 ko.
 */
export function donneesStructurees(chemin: string): unknown {
  const c = normaliser(chemin);
  const f = fiche(c);
  if (!f || f.horsIndex) return null;

  const url = `${SITE.origine}${c === "/" ? "/" : c}`;
  const graphe: unknown[] = [studio(), siteWeb()];

  const page: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#page`,
    url,
    name: f.titre,
    description: f.description,
    inLanguage: SITE.langue,
    isPartOf: { "@id": `${SITE.origine}/#site` },
    about: { "@id": `${SITE.origine}/#studio` },
    primaryImageOfPage: `${SITE.origine}${SITE.image}`,
  };

  if (f.fil) {
    page["breadcrumb"] = { "@id": `${url}#fil` };
    graphe.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#fil`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE.origine}/` },
        { "@type": "ListItem", position: 2, name: f.fil, item: url },
      ],
    });
  }

  if (c === "/pricing") page["mainEntity"] = catalogue();

  graphe.push(page);
  return { "@context": "https://schema.org", "@graph": graphe };
}

// ───────────────────────────── Fabrication de l'en-tête ─────────────────────────────

/** Échappe ce qui part dans un attribut HTML. Les titres contiennent des apostrophes et des tirets cadratins. */
/**
 * LES HUIT ADRESSES DE `/work`, ET POURQUOI ELLES VIVENT ICI.
 *
 * Elles sont utilisées à DEUX endroits : par la page React
 * (`pages/work.tsx`), et par le corps de secours que le serveur injecte dans
 * le HTML avant de l'envoyer (`corpsSecours` plus bas). Les recopier dans les
 * deux fichiers garantissait qu'ils divergeraient au premier changement
 * d'adresse — d'où cette liste unique, dans le paquet que les deux importent.
 *
 * Toute adresse ajoutée ici apparaît automatiquement des deux côtés.
 */
export const LIENS_PROJETS = {
  pressing90: { href: "https://pressing90.live/", libelle: "Pressing 90′" },
  pressing90Penalty: {
    href: "https://pressing90.live/explained/penalty-kick-rules",
    libelle: "Pressing 90′ — les règles du penalty, point par point",
  },
  pressing90Terrain: {
    href: "https://pressing90.live/explained/football-pitch-size",
    libelle: "Pressing 90′ — les dimensions d'un terrain selon les Lois du jeu",
  },
  pressing90Testeurs: {
    href: "https://pressing90.live/testeurs",
    libelle: "Pressing 90′ — devenir testeur de l'application Android",
  },
  reconcilpdf: { href: "https://reconcilpdf.online/", libelle: "ReconcilPDF" },
  preuveqc: { href: "https://preuveqc.ca/", libelle: "Preuve QC" },
  weakspot: { href: "https://weakspots.app/", libelle: "WeakSpot Finder" },
  brain2field: { href: "https://brain2field.com/", libelle: "Brain to Field" },
} as const;

/**
 * Le corps de secours, injecté par le serveur juste avant `</body>`.
 *
 * ── LE PROBLÈME MESURÉ LE 17/12/2026 ────────────────────────────────────
 * `/work` existe pour créer un chemin d'exploration vers pressing90.live, dont
 * la Search Console compte 1 326 pages « détectées, jamais explorées ». Mais
 * le site public est une application React servie en bloc : les liens
 * n'apparaissent qu'APRÈS l'exécution de 800 ko de JavaScript. Vérifié par
 * `curl` avec l'agent Googlebot — le HTML servi n'en contenait aucun.
 *
 * Google exécute le JavaScript, donc il finit par les voir : c'est ainsi qu'il
 * avait trouvé les 95 liens de l'ancienne page. Mais ce rendu est mis en file
 * d'attente, parfois des semaines. Une page dont le SEUL but est d'être un
 * chemin d'exploration ne peut pas se permettre ce délai.
 *
 * ── POURQUOI `<noscript>` ET PAS UN REPLI DANS `#root` ──────────────────
 * Un repli dans `#root` serait balayé par React au montage, donc visible une
 * fraction de seconde sur une connexion lente. `<noscript>` ne peut provoquer
 * AUCUNE régression visuelle, et Googlebot lit le HTML brut avant de rendre :
 * les liens sont découverts à la première passe au lieu de la seconde.
 *
 * Ce n'est pas du camouflage : le contenu est strictement celui que la page
 * affiche, et il s'adresse d'abord à un visiteur sans JavaScript.
 */
export function corpsSecours(chemin: string): string {
  if (normaliser(chemin) !== "/work") return "";
  const items = Object.values(LIENS_PROJETS)
    .map((l) => `      <li><a href="${echapper(l.href)}">${echapper(l.libelle)}</a></li>`)
    .join("\n");
  return `  <noscript>\n    <h2>Projets</h2>\n    <ul>\n${items}\n    </ul>\n  </noscript>\n`;
}

export function echapper(valeur: string): string {
  return valeur
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Les balises d'en-tête d'une page, prêtes à être injectées dans `index.html`.
 *
 * Le JSON-LD est sérialisé puis son `<` est neutralisé : sans ça, une chaîne contenant
 * « </script> » fermerait la balise et casserait la page.
 */
export function enTete(chemin: string, options: { indentation?: string } = {}): string {
  const c = normaliser(chemin);
  const f = fiche(c) ?? FICHE_INTROUVABLE;
  const url = `${SITE.origine}${c === "/" ? "/" : c}`;
  const i = options.indentation ?? "    ";
  const lignes: string[] = [];

  lignes.push(`<title>${echapper(f.titre)}</title>`);
  lignes.push(`<meta name="description" content="${echapper(f.description)}" />`);
  lignes.push(
    f.horsIndex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
  );
  if (!f.horsIndex) lignes.push(`<link rel="canonical" href="${echapper(url)}" />`);

  lignes.push(`<meta property="og:site_name" content="${echapper(SITE.nom)}" />`);
  lignes.push(`<meta property="og:locale" content="fr_CA" />`);
  // Le site bascule en anglais sur la même adresse, sans URL distincte : on signale la langue
  // de remplacement, mais surtout pas de `hreflang`, qui promettrait une autre page.
  lignes.push(`<meta property="og:locale:alternate" content="en_CA" />`);
  lignes.push(`<meta property="og:type" content="website" />`);
  lignes.push(`<meta property="og:url" content="${echapper(url)}" />`);
  lignes.push(`<meta property="og:title" content="${echapper(f.titre)}" />`);
  lignes.push(`<meta property="og:description" content="${echapper(f.description)}" />`);
  lignes.push(`<meta property="og:image" content="${SITE.origine}${SITE.image}" />`);
  lignes.push(`<meta property="og:image:width" content="1200" />`);
  lignes.push(`<meta property="og:image:height" content="630" />`);
  lignes.push(`<meta name="twitter:card" content="summary_large_image" />`);
  lignes.push(`<meta name="twitter:title" content="${echapper(f.titre)}" />`);
  lignes.push(`<meta name="twitter:description" content="${echapper(f.description)}" />`);
  lignes.push(`<meta name="twitter:image" content="${SITE.origine}${SITE.image}" />`);

  const donnees = donneesStructurees(c);
  if (donnees) {
    const json = JSON.stringify(donnees).replace(/</g, "\\u003c");
    lignes.push(`<script type="application/ld+json">${json}</script>`);
  }

  return lignes.join(`\n${i}`);
}

/**
 * Le plan du site, réduit au strict nécessaire. `dateModifiee` est la date du dernier déploiement.
 *
 * NI `changefreq` NI `priority` — et c'est délibéré. Google a déclaré publiquement qu'il ignore
 * ces deux balises ; les écrire n'apportait rien et ajoutait deux occasions de faire échouer son
 * analyseur. Le 7 octobre 2026, ce plan a été lu par Google et refusé avec « Impossible de lire
 * le sitemap », alors que le fichier était parfaitement valide — pas de BOM, ordre des balises
 * conforme, et le test de résultats enrichis montrait que Googlebot recevait bien le XML. Réduire
 * à `loc` + `lastmod` est la forme que Google documente et la moins susceptible d'être rejetée.
 *
 * `priorite` et `frequence` restent dans les fiches : elles disent quelles pages comptent, ce qui
 * sert à l'ordre du plan et à décider quoi soumettre à l'indexation en premier.
 */
export function planDuSite(dateModifiee: string): string {
  const entrees = cheminsDuPlan()
    .map(({ chemin }) => {
      const url = `${SITE.origine}${chemin === "/" ? "/" : chemin}`;
      return ["  <url>", `    <loc>${url}</loc>`, `    <lastmod>${dateModifiee}</lastmod>`, "  </url>"].join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entrees}\n</urlset>\n`;
}
