import { Layout } from "@/components/layout/layout";
import type { SectionRegle } from "@/components/layout/regle";
import { FadeIn } from "@/components/ui/fade-in";
import { useCopy, useLang } from "@/lib/i18n";
/* LES ADRESSES NE SONT PAS ÉCRITES ICI. Elles vivent dans `@workspace/seo`
   parce que le serveur en a besoin lui aussi, pour le corps de secours injecté
   avant `</body>` — sans quoi ces liens n'existeraient qu'après l'exécution de
   React, et Googlebot ne les verrait qu'à sa seconde passe. Une seule liste,
   deux consommateurs, aucune dérive possible. */
import { LIENS_PROJETS as L } from "@workspace/seo";

/**
 * Projets — `/work`, reconstruite le 17/12/2026.
 *
 * ── CE QU'ELLE N'EST PAS, ET POURQUOI C'EST LE POINT PRINCIPAL ──────────
 * L'ancienne `/work` a été supprimée le 21/10/2026 (commit `86b1338`) à la
 * demande de Mehdi : « je veux que tu caches cette partie maquettes du site,
 * je ne veux pas que quelqu'un accède à une maquette qui porte un nom légal ».
 * Elle exposait les maquettes de commerces qui n'avaient rien demandé — leur
 * nom, leurs textes, leur identité.
 *
 * **Cette règle n'a pas changé.** Cette page ne contient AUCUNE maquette de
 * prospect. Elle ne liste que des produits dont Mehdi possède le nom, plus un
 * client qui a donné son accord. Si un jour on veut y ajouter un travail
 * client, la question à poser avant est : a-t-il dit oui ?
 *
 * ── POURQUOI ELLE REVIENT ───────────────────────────────────────────────
 * Mesuré le 17/12/2026 dans la Search Console de pressing90.live : **un seul
 * domaine le lie, mehdijabry.dev, avec 95 liens — et ces liens ne sont plus
 * dans le HTML servi.** Ils datent de l'ancienne page. Résultat : 1 326 pages
 * « détectées, jamais explorées », parce que rien à l'extérieur ne donne à
 * Google une raison d'y passer du temps.
 *
 * Un auto-lien ne transmet presque aucune autorité — il ne faut pas se
 * raconter d'histoire là-dessus. Ce qu'il crée, c'est un **chemin
 * d'exploration**, et c'est déjà plus que rien. D'où les liens profonds sur
 * Pressing 90 : ils ne pointent pas tous vers l'accueil, mais vers des pages
 * qui méritent d'être lues pour elles-mêmes.
 *
 * ── LA CHARTE, APPLIQUÉE ────────────────────────────────────────────────
 * Aucun doré sur cette page, délibérément. Le doré ne marque que ce qui est
 * VRAI À L'INSTANT où la page est lue (règle 2 de la direction artistique), et
 * rien ici n'est mesuré en direct : une pastille « en ligne » écrite en dur
 * serait exactement l'abus que la règle interdit. L'emphase passe par le poids
 * du caractère.
 *
 * La chasse fixe ne porte que les adresses — son seul rôle : chiffres,
 * adresses, horodatages.
 *
 * ── LES DESCRIPTIONS SONT CELLES DES SITES EUX-MÊMES ────────────────────
 * Chaque ligne « ce que c'est » est tirée du titre ou de la méta-description
 * que le site sert réellement, relevés le 17/12/2026. Aucun chiffre d'audience,
 * aucun superlatif, rien qui ne puisse être vérifié en ouvrant l'adresse.
 */

type Lien = { libelle: string; href: string };
type Projet = {
  id: string;
  nom: string;
  hote: string;
  href: string;
  fr: { quoi: string; role: string };
  en: { quoi: string; role: string };
  /** Liens profonds. Uniquement quand la page vaut d'être lue pour elle-même. */
  aussi?: { fr: Lien[]; en: Lien[] };
  /**
   * La partie du projet qu'on ne voit pas en ouvrant le site. Chaque ligne est
   * relevée dans le code, jamais estimée : les deux tâches planifiées sont
   * dans `wrangler.toml`, les trois destinations sont les hôtes réellement
   * appelés (`graph.facebook.com`, `open.tiktokapis.com`,
   * `googleapis.com/youtube`), et les tailles de fichiers sont mesurées.
   */
  coulisses?: { fr: { titre: string; intro: string; points: string[] }; en: { titre: string; intro: string; points: string[] } };
};

const PROJETS: Projet[] = [
  {
    id: "pressing90",
    nom: "Pressing 90′",
    hote: "pressing90.live",
    href: L.pressing90.href,
    fr: {
      quoi: "Scores en direct, pronostics à cotes réelles et analyses de matchs écrites par un modèle. Trois langues — français, anglais, arabe — et une application Android en test fermé.",
      role: "Conception, développement et exploitation. React et Vite au-dessus de Cloudflare Workers, Supabase pour les comptes, l'application en React Native.",
    },
    en: {
      quoi: "Live scores, predictions at real odds, and match analysis written by a model. Three languages — French, English, Arabic — plus an Android app in closed testing.",
      role: "Design, build and operations. React and Vite on Cloudflare Workers, Supabase for accounts, the app in React Native.",
    },
    coulisses: {
      fr: {
        titre: "L'atelier qui publie tout seul",
        intro: "Le site n'est que la vitrine. Derrière, un worker Cloudflare porte deux tâches planifiées et alimente trois réseaux sans qu'on y touche.",
        points: [
          "**Une tâche chaque minute** pour les alertes de match, **une toutes les trente minutes** pour la chaîne éditoriale — qui ne publie que s'il y a réellement du neuf.",
          "**Facebook, TikTok et YouTube en direct**, par leurs API respectives. Pas d'intermédiaire, pas d'outil d'automatisation entre les deux : le worker signe et appelle lui-même.",
          "**Les articles sont réécrits par un modèle exécuté au bord**, dans la même requête — pas d'aller-retour vers un service tiers.",
          "**Les vidéos verticales sont fabriquées en code**, image par image, puis montées : animations de buts et récits illustrés, sans banque d'images ni montage à la main.",
          "**Un rapport quotidien par courriel** dit ce qui est sorti, ce qui a échoué et ce qui attend.",
        ],
      },
      en: {
        titre: "The workshop that publishes on its own",
        intro: "The site is only the shop window. Behind it, a Cloudflare Worker runs two scheduled jobs and feeds three networks untouched.",
        points: [
          "**One job every minute** for match alerts, **one every thirty minutes** for the editorial pipeline — which publishes only when something is genuinely new.",
          "**Facebook, TikTok and YouTube directly**, through their own APIs. No middleman, no automation tool in between: the worker signs and calls them itself.",
          "**Articles are rewritten by a model running at the edge**, in the same request — no round trip to a third-party service.",
          "**Vertical videos are generated from code**, frame by frame, then assembled: goal animations and illustrated stories, with no stock footage and no manual editing.",
          "**A daily email report** says what shipped, what failed and what is waiting.",
        ],
      },
    },
    aussi: {
      fr: [
        { libelle: "Les règles du penalty, point par point", href: L.pressing90Penalty.href },
        { libelle: "Les dimensions d'un terrain selon les Lois du jeu", href: L.pressing90Terrain.href },
        { libelle: "Devenir testeur de l'application Android", href: L.pressing90Testeurs.href },
      ],
      en: [
        { libelle: "Penalty kick rules, point by point", href: L.pressing90Penalty.href },
        { libelle: "Football pitch dimensions under the Laws of the Game", href: L.pressing90Terrain.href },
        { libelle: "Become a tester for the Android app", href: L.pressing90Testeurs.href },
      ],
    },
  },
  {
    id: "reconcilpdf",
    nom: "ReconcilPDF",
    hote: "reconcilpdf.online",
    href: L.reconcilpdf.href,
    fr: {
      quoi: "Rapprochement de relevés bancaires en PDF. Tout le calcul se fait dans le navigateur : aucun relevé ne quitte la machine.",
      role: "Produit complet — le site, une extension Chrome et une application Windows, les trois alignés sur le même moteur de lecture.",
    },
    en: {
      quoi: "Bank statement reconciliation from PDFs. Everything is computed in the browser: no statement ever leaves the machine.",
      role: "Full product — the site, a Chrome extension and a Windows app, all three sharing one parsing engine.",
    },
  },
  {
    id: "preuveqc",
    nom: "Preuve QC",
    hote: "preuveqc.ca",
    href: L.preuveqc.href,
    fr: {
      quoi: "Assembler photos, textos et bail en un cahier de preuves PDF conforme au Tribunal administratif du logement et aux petites créances — cotes P-1 / D-1 et bordereau compris.",
      role: "Conception et développement. Aperçu gratuit avant paiement.",
    },
    en: {
      quoi: "Turns photos, text messages and a lease into a PDF evidence binder that meets Quebec housing-tribunal and small-claims formatting — exhibit numbering and index included.",
      role: "Design and build. Free preview before payment.",
    },
  },
  {
    id: "weakspot",
    nom: "WeakSpot Finder",
    hote: "weakspots.app",
    href: L.weakspot.href,
    fr: {
      quoi: "Trouver les mots-clés sur lesquels la concurrence est faible, plutôt que ceux dont le volume est flatteur.",
      role: "Conception et développement.",
    },
    en: {
      quoi: "Finds the keywords where competition is weak, rather than the ones with flattering search volume.",
      role: "Design and build.",
    },
  },
  {
    id: "brain2field",
    nom: "Brain to Field",
    hote: "brain2field.com",
    href: L.brain2field.href,
    fr: {
      quoi: "Cabinet de conseil en stratégie, marketing et communication, à Casablanca. Vitrine et facturation.",
      role: "Travail client, publié avec son accord.",
    },
    en: {
      quoi: "Strategy, marketing and communications consultancy in Casablanca. Public site and invoicing.",
      role: "Client work, published with their agreement.",
    },
  },
];

const COPY = {
  fr: {
    eyebrow: "Projets",
    title: "Ce que j'ai construit",
    tagline: "Mes produits, en ligne, et ce qu'ils font.",
    intro:
      "Cinq adresses qui répondent aujourd'hui. Pas de captures, pas d'études de cas : les liens ouvrent les vrais sites, et vous jugez sur pièce.",
    noteTitre: "Pourquoi vous ne verrez aucune maquette de commerce ici",
    note:
      "Je construis le site d'un commerce avant de le contacter — c'est la méthode du studio. Mais ces maquettes portent le nom et l'identité d'entreprises qui n'ont rien demandé, et elles n'ont donc rien à faire sur une page publique. Elles ne sont montrées qu'à la personne concernée.",
    roleLabel: "Mon rôle",
    aussiLabel: "À lire aussi",
    ouvrir: "Ouvrir",
  },
  en: {
    eyebrow: "Work",
    title: "What I have built",
    tagline: "My own products, live, and what they do.",
    intro:
      "Five addresses that answer today. No screenshots, no case studies: the links open the real sites, and you judge for yourself.",
    noteTitre: "Why you will not find any client mockup here",
    note:
      "I build a local business's site before contacting them — that is the studio's method. But those mockups carry the name and identity of companies that never asked for it, so they have no place on a public page. They are shown to the business concerned, and to nobody else.",
    roleLabel: "My role",
    aussiLabel: "Also worth reading",
    ouvrir: "Open",
  },
} as const;

/* Les repères de la règle — ils doivent correspondre à des blocs qui existent
   vraiment dans le document. Un identifiant par projet, dans l'ordre. */
const SECTIONS: SectionRegle[] = [
  { id: "pressing90", fr: "Pressing 90′", en: "Pressing 90′" },
  { id: "reconcilpdf", fr: "ReconcilPDF", en: "ReconcilPDF" },
  { id: "preuveqc", fr: "Preuve QC", en: "Preuve QC" },
  { id: "weakspot", fr: "WeakSpot", en: "WeakSpot" },
  { id: "brain2field", fr: "Brain to Field", en: "Brain to Field" },
];

/* Identique au helper de `about.tsx` : ce dépôt le duplique par page plutôt
   que de l'extraire, et on suit la convention existante. **gras**, _italique_. */
function Rich({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|_(.+?)_/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    nodes.push(m[1] ? <strong key={i++}>{m[1]}</strong> : <em key={i++}>{m[2]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function Eyebrow({ children, id }: { children: React.ReactNode; id?: string }) {
  return <p id={id} className="font-sans text-xs uppercase tracking-widest text-muted-foreground">{children}</p>;
}

export default function Work() {
  const t = useCopy(COPY);
  const { lang } = useLang();

  return (
    <Layout sections={SECTIONS}>
      <div className="container mx-auto px-6 py-24 md:py-32">
        <FadeIn>
          <div className="max-w-3xl mx-auto">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="font-display text-4xl md:text-6xl mt-4 tracking-tight">{t.title}</h1>
            <p className="font-display-wonk text-xl md:text-2xl text-muted-foreground mt-2 italic">{t.tagline}</p>
            <p className="mt-10 text-lg leading-relaxed">{t.intro}</p>

            <hr className="border-border my-16" />

            {PROJETS.map((p, i) => {
              const l = lang === "en" ? p.en : p.fr;
              const aussi = p.aussi ? (lang === "en" ? p.aussi.en : p.aussi.fr) : null;
              const dessous = p.coulisses ? (lang === "en" ? p.coulisses.en : p.coulisses.fr) : null;
              return (
                <section key={p.id} className={i === 0 ? "" : "mt-16 pt-16 border-t border-border"}>
                  <h2 id={p.id} className="font-display text-2xl md:text-3xl tracking-tight">{p.nom}</h2>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className="mt-1 inline-block font-mono text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                    data-testid={`link-projet-${p.id}`}
                  >
                    {p.hote}
                  </a>

                  <p className="mt-5 text-lg leading-relaxed">{l.quoi}</p>

                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    <span className="font-sans text-xs uppercase tracking-widest">{t.roleLabel}</span>
                    {" — "}
                    {l.role}
                  </p>

                  {dessous && (
                    <div className="mt-8 border-l-2 border-border pl-5">
                      <p className="font-display text-lg tracking-tight">{dessous.titre}</p>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{dessous.intro}</p>
                      <ul className="mt-4 space-y-3 leading-relaxed">
                        {dessous.points.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span className="text-muted-foreground" aria-hidden="true">·</span>
                            <span><Rich text={pt} /></span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {aussi && (
                    <div className="mt-6">
                      <Eyebrow>{t.aussiLabel}</Eyebrow>
                      <ul className="mt-3 space-y-2">
                        {aussi.map((a) => (
                          <li key={a.href} className="flex gap-3">
                            <span className="text-primary" aria-hidden="true">→</span>
                            <a
                              href={a.href}
                              target="_blank"
                              rel="noopener"
                              className="underline-offset-4 hover:underline hover:text-primary transition-colors"
                            >
                              {a.libelle}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              );
            })}

            <hr className="border-border my-16" />

            {/* La note sur les maquettes n'est pas une excuse, c'est la méthode
                du studio expliquée — et la raison pour laquelle cette page ne
                ressemble pas à un portfolio ordinaire. */}
            <Eyebrow>{t.noteTitre}</Eyebrow>
            <p className="mt-4 text-lg leading-relaxed">{t.note}</p>
          </div>
        </FadeIn>
      </div>
    </Layout>
  );
}
