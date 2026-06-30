/**
 * Textes légaux (LCEN / RGPD / CNIL). Placeholders crédibles à compléter par
 * le studio avant mise en ligne (raison sociale, SIREN, hébergeur réels).
 */

export type LegalDoc = "mentions" | "confidentialite" | "cookies" | null;

export const legal = {
  mentions: {
    title: "Mentions légales",
    updated: "Dernière mise à jour : juin 2026",
    sections: [
      {
        h: "Éditeur du site",
        p: "Studio Lumière — Camille Véra, entrepreneure individuelle. 8 quai Saint-Vincent, 69001 Lyon. SIREN : 000 000 000. TVA non applicable, article 293 B du CGI. Directrice de la publication : Camille Véra. Contact : contact@studio-lumiere.fr.",
      },
      {
        h: "Hébergement",
        p: "Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis — vercel.com.",
      },
      {
        h: "Propriété intellectuelle",
        p: "L'ensemble des photographies, textes et éléments graphiques sont la propriété exclusive de Studio Lumière ou de leurs auteurs respectifs. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite et constitue une contrefaçon (art. L.335-2 et suivants du Code de la propriété intellectuelle).",
      },
      {
        h: "Données & droit applicable",
        p: "Le traitement des données est décrit dans la Politique de confidentialité. Le présent site est régi par le droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français sont compétents.",
      },
    ],
  },
  confidentialite: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : juin 2026",
    sections: [
      {
        h: "Responsable du traitement",
        p: "Studio Lumière (Camille Véra), 8 quai Saint-Vincent, 69001 Lyon — contact@studio-lumiere.fr.",
      },
      {
        h: "Données collectées",
        p: "Via le formulaire de contact : nom, email, téléphone (facultatif), type de séance, date souhaitée et message. Ces données sont strictement nécessaires au traitement de votre demande de réservation.",
      },
      {
        h: "Finalité & base légale",
        p: "Vos données servent uniquement à répondre à votre demande et à organiser une éventuelle séance (mesure précontractuelle, art. 6.1.b du RGPD). Aucune donnée n'est cédée ou vendue à des tiers.",
      },
      {
        h: "Durée de conservation",
        p: "Les demandes sans suite sont conservées 12 mois maximum. Les données liées à une prestation sont conservées le temps légal des obligations comptables (10 ans).",
      },
      {
        h: "Vos droits",
        p: "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition. Écrivez à contact@studio-lumiere.fr. Vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).",
      },
    ],
  },
  cookies: {
    title: "Gestion des cookies",
    updated: "Dernière mise à jour : juin 2026",
    sections: [
      {
        h: "Ce que nous utilisons",
        p: "Ce site n'utilise aucun cookie publicitaire ni traceur tiers. Seuls des cookies strictement nécessaires au fonctionnement (et la mémorisation de votre choix de consentement) peuvent être déposés ; ils ne requièrent pas votre accord au sens de la recommandation CNIL.",
      },
      {
        h: "Mesure d'audience",
        p: "Si une mesure d'audience était activée, elle le serait de manière anonymisée et exemptée de consentement, conformément aux lignes directrices de la CNIL. Aucun traçage publicitaire n'est mis en œuvre.",
      },
      {
        h: "Votre choix",
        p: "Vous pouvez à tout moment accepter ou refuser les cookies non essentiels via le bandeau de consentement, et modifier ce choix en vidant le stockage local de votre navigateur.",
      },
    ],
  },
} as const;
