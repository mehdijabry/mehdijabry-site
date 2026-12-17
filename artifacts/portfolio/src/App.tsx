import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import Pricing from "@/pages/pricing";
import Start from "@/pages/start";
import About from "@/pages/about";
import Work from "@/pages/work";
import Contact from "@/pages/contact";
import Thanks from "@/pages/thanks";
import Legal from "@/pages/legal";
import AdminDashboard from "@/pages/admin/index";
import AdminInvoices from "@/pages/admin/factures";
import AdminInvoiceEditor from "@/pages/admin/facture";
import AdminClients from "@/pages/admin/clients";
import AdminProspects from "@/pages/admin/prospects";
import AdminTracking from "@/pages/admin/suivi";
import AdminMaquettes from "@/pages/admin/maquettes";
import AdminEmails from "@/pages/admin/courriels";
import AdminSettings from "@/pages/admin/parametres";

import { SmoothScrollProvider } from "@/components/effects/smooth-scroll-provider";
import { Seo } from "@/components/seo";
import { LanguageProvider } from "@/lib/i18n";

// No automatic retry and networkMode "always": a failed request must surface as an error right away. With
// retries, react-query parks the query in a "paused" state while the tab is hidden or believed offline, and a
// paused query renders like an empty result instead of an error (the admin pages rely on isError).
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 0, networkMode: "always" }, mutations: { networkMode: "always" } },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* `/work` A ÉTÉ SUPPRIMÉE LE 21/10/2026. Mehdi : « je veux que tu caches
          cette partie maquettes du site, je ne veux pas que quelqu'un accède à une
          maquette qui porte un nom légal ». Ces maquettes portent le nom et
          l'identité de commerces qui n'ont rien demandé. L'adresse tombe
          volontairement sur la page introuvable — pas de redirection, qui
          garderait le chemin vivant aux yeux de Google. */}
      <Route path="/pricing" component={Pricing} />
      <Route path="/start" component={Start} />
      <Route path="/work" component={Work} />
      <Route path="/about" component={About} />
      {/* Page d'atterrissage de la fiche Google : le courriel en haut (voir pages/contact.tsx) */}
      <Route path="/contact" component={Contact} />
      <Route path="/thanks" component={Thanks} />
      <Route path="/legal" component={Legal} />
      {/* Espace admin (2026-09-23) : facturation + courriels, protégé par ADMIN_PASSWORD côté serveur */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/factures" component={AdminInvoices} />
      <Route path="/admin/factures/:id" component={AdminInvoiceEditor} />
      <Route path="/admin/prospects" component={AdminProspects} />
      <Route path="/admin/suivi" component={AdminTracking} />
      <Route path="/admin/maquettes" component={AdminMaquettes} />
      <Route path="/admin/clients" component={AdminClients} />
      <Route path="/admin/courriels" component={AdminEmails} />
      <Route path="/admin/parametres" component={AdminSettings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
      <TooltipProvider>
        <SmoothScrollProvider>
          {/* LA TRAME ET LA JAUGE ONT ÉTÉ RETIRÉES LE 21/10/2026.
              La trame peignait douze colonnes en fond de page, et la jauge un filet
              de progression en haut. Dans « l'instrument », ces deux informations
              existent déjà et pour de vrai : la grille est dessinée par les filets
              des sections, et la progression par la règle de droite. Les garder
              dessinait une seconde grille qui ne tombait pas sur la première, et
              deux indicateurs de position pour une seule lecture. */}
          <div className="relative z-10">
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              {/* Doit vivre DANS le routeur : il lit l'adresse courante pour remettre à jour le
                  titre et l'adresse canonique à chaque changement de page. */}
              <Seo />
              <Router />
            </WouterRouter>
          </div>
          <Toaster />
        </SmoothScrollProvider>
      </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
