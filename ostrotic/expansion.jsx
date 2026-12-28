import React, { useState } from "react";
import {
  Cloud,
  BrainCircuit,
  LifeBuoy,
  ArrowUpRight,
  Plus,
  ArrowRight,
  ShieldCheck,
  GitBranch,
  BookOpen,
  Truck,
  Car,
  ShoppingBag,
  Building2,
} from "lucide-react";
export const additions = [
  [
    "cloud",
    Cloud,
    "Docker · GitHub Actions · Terraform",
    "Cloud & DevOps|Automate builds, provision environments and roll back safely when a deployment fails.|Map environments and permissions|Build a deployment pipeline|Rehearse a rollback|Staged API deployment",
    "Cloud & DevOps|Builds automatisieren, Umgebungen einrichten und fehlerhafte Releases zurücksetzen.|Berechtigungen erfassen|Deployment-Pipeline erstellen|Rollback proben|Stufenweise API-Auslieferung",
    "Cloud & DevOps|Automatiser les builds et revenir à une version stable en cas de panne.|Définir les accès|Automatiser le déploiement|Tester le retour arrière|Déploiement progressif d’API",
    "Cloud & DevOps|Automatizzare le build e ripristinare la versione stabile in caso di errore.|Definire gli accessi|Automatizzare il rilascio|Provare il ripristino|Rilascio graduale di API",
  ],
  [
    "data",
    BrainCircuit,
    "Python · PostgreSQL · PyTorch",
    "Data & AI|Connect scattered records and test predictive models against a simple baseline before deployment.|Check data quality and access|Compare model errors by group|Add monitoring and human review|Demand forecasting dashboard",
    "Daten & KI|Daten verknüpfen und Modelle vor dem Einsatz mit einer einfachen Referenz vergleichen.|Datenqualität und Zugriff prüfen|Fehler nach Gruppen vergleichen|Überwachung und manuelle Prüfung einbauen|Bedarfsprognose",
    "Données & IA|Relier les données et comparer les modèles à une référence avant leur mise en production.|Vérifier la qualité et les accès|Comparer les erreurs par groupe|Ajouter un contrôle humain|Prévision de la demande",
    "Dati e IA|Unire dati e confrontare i modelli con una base di riferimento prima del rilascio.|Verificare qualità e accessi|Confrontare errori per gruppo|Aggiungere monitoraggio e revisione umana|Previsione della domanda",
  ],
  [
    "support",
    LifeBuoy,
    "OpenTelemetry · Grafana · Playwright",
    "Maintenance & support|Keep existing applications running through dependency upgrades, diagnostics and preventative fixes.|Audit dependencies and backups|Set up alerts and response priorities|Document recovery procedures|Legacy portal modernisation",
    "Wartung & Support|Bestehende Anwendungen mit Updates, Diagnose und Fehlerbehebung betreuen.|Abhängigkeiten und Backups prüfen|Alarme und Prioritäten festlegen|Wiederherstellung dokumentieren|Portalmodernisierung",
    "Maintenance et support|Maintenir les applications grâce aux mises à jour et aux diagnostics.|Auditer les sauvegardes|Configurer les alertes et priorités|Documenter la reprise|Modernisation d’un portail",
    "Manutenzione e supporto|Mantenere le applicazioni con aggiornamenti, diagnostica e correzioni.|Controllare dipendenze e backup|Impostare avvisi e priorità|Documentare il recupero|Modernizzazione di un portale",
  ],
];
export function Careers({ tr }) {
  const [area, set] = useState(0);
  const filters = [
    tr("All roles|Alle Rollen|Tous les postes|Tutti i ruoli"),
    "Engineering",
    "Design",
    tr("Quality|Qualität|Qualité|Qualità"),
  ];
  const jobs = [
    [
      1,
      "Full-stack Developer",
      "C# · .NET · React · SQL",
      tr(
        "Build an order portal, define its API and write integration tests for the checkout flow.|Ein Auftragsportal mit API und Integrationstests für den Checkout entwickeln.|Créer un portail de commandes, son API et des tests du parcours de paiement.|Creare un portale ordini, le API e i test di integrazione per il pagamento.",
      ),
      tr(
        "Experience with relational data and accessible forms.|Erfahrung mit relationalen Daten und zugänglichen Formularen.|Expérience des bases relationnelles et des formulaires accessibles.|Esperienza con dati relazionali e moduli accessibili.",
      ),
    ],
    [
      1,
      "Data Engineer",
      "Python · PostgreSQL · Docker",
      tr(
        "Build repeatable imports and flag missing records before they reach a reporting dashboard.|Importe automatisieren und fehlende Datensätze vor der Auswertung erkennen.|Automatiser les imports et repérer les données manquantes avant publication.|Automatizzare le importazioni e rilevare dati mancanti prima dei report.",
      ),
      tr(
        "Comfort with SQL, schema migrations and automated checks.|SQL, Schemamigrationen und automatisierte Prüfungen.|Maîtrise de SQL, des migrations et des contrôles automatisés.|Conoscenza di SQL, migrazioni e controlli automatici.",
      ),
    ],
    [
      2,
      "Product Designer",
      "Figma · Prototyping · WCAG",
      tr(
        "Interview users and test a mobile booking prototype with people who use assistive technology.|Nutzer befragen und einen Buchungsprototyp mit assistiven Technologien testen.|Mener des entretiens et tester une réservation mobile avec des technologies d’assistance.|Intervistare utenti e testare prenotazioni mobili con tecnologie assistive.",
      ),
      tr(
        "A portfolio showing how feedback changed a design.|Portfolio mit Beispielen für nutzerbasiertes Design.|Portfolio illustrant les effets des retours utilisateurs.|Portfolio che mostri come il feedback ha cambiato un progetto.",
      ),
    ],
    [
      3,
      "QA Automation Engineer",
      "Playwright · TypeScript · CI",
      tr(
        "Test account creation and recovery across devices and investigate intermittent CI failures.|Kontoerstellung und Wiederherstellung auf verschiedenen Geräten testen und CI-Fehler untersuchen.|Tester la création et la récupération de comptes et diagnostiquer les échecs CI.|Testare creazione e recupero degli account e diagnosticare errori CI.",
      ),
      tr(
        "Experience with browser testing and reproducible bug reports.|Erfahrung mit Browsertests und reproduzierbaren Fehlerberichten.|Expérience en tests navigateur et rapports de bugs reproductibles.|Esperienza con test browser e segnalazioni riproducibili.",
      ),
    ],
  ];
  return (
    <>
      <div className="join">
        <small>Ostrotic / {tr("Careers|Karriere|Carrières|Carriere")}</small>
        <h1>
          {tr("Work with us|Mit uns arbeiten|Nous rejoindre|Lavora con noi")}
          <em>.</em>
        </h1>
        <p>
          {tr(
            "Meet the disciplines behind a software release, from the first sketch to the final test.|Entdecken Sie die Aufgaben vom ersten Entwurf bis zum letzten Test.|Découvrez les métiers du logiciel, du croquis au dernier test.|Scopri i ruoli nello sviluppo software, dalla bozza al test finale.",
          )}
        </p>
      </div>
      <section className="openings">
        <small>Zürich · Switzerland</small>
        <h2>
          {tr(
            "Sample positions|Beispielstellen|Exemples de postes|Ruoli di esempio",
          )}
          <em>.</em>
        </h2>
        <p className="notice">
          {tr(
            "These roles are examples only. There are no open positions and applications are closed. Please do not send a CV.|Diese Stellen sind Beispiele. Aktuell gibt es keine offenen Stellen. Bitte keinen Lebenslauf senden.|Ces postes sont fictifs. Aucun recrutement en cours. Merci de ne pas envoyer de CV.|Questi ruoli sono esempi. Nessuna posizione aperta. Non inviare CV.",
          )}
        </p>
        <div className="filters">
          {filters.map((f, i) => (
            <button key={i} aria-pressed={area === i} onClick={() => set(i)}>
              {f} · {jobs.filter((j) => !i || j[0] === i).length}
            </button>
          ))}
        </div>
        {jobs
          .filter((j) => !area || j[0] === area)
          .map(([a, title, skills, task, fit]) => (
            <details className="job" key={title}>
              <summary>
                <span>
                  <small>
                    {filters[a]} / {tr("Example|Beispiel|Exemple|Esempio")}
                  </small>
                  {title}
                </span>
                <Plus />
              </summary>
              <div>
                <strong>{skills}</strong>
                <p>{task}</p>
                <p>{fit}</p>
              </div>
            </details>
          ))}
      </section>
    </>
  );
}
export function Delivery({ tr }) {
  const items = [
    [
      ShieldCheck,
      tr(
        "Security by design|Sicher entwickeln|Sécurité intégrée|Sicurezza integrata",
      ),
      tr(
        "Map sensitive data and permissions early. Test who can view, edit and export each record.|Sensible Daten erfassen und Lese-, Schreib- und Exportrechte testen.|Identifier les données sensibles et tester les droits de lecture, de modification et d’export.|Identificare i dati sensibili e verificare i permessi di lettura, modifica ed esportazione.",
      ),
    ],
    [
      GitBranch,
      tr(
        "Release checks|Release-Prüfung|Contrôles de livraison|Controlli di rilascio",
      ),
      tr(
        "Run automated tests on changes, review the staging build together and agree on a rollback plan.|Änderungen automatisch testen, den Teststand prüfen und einen Rollback planen.|Automatiser les tests, examiner la préproduction et convenir d’un plan de retour arrière.|Automatizzare i test, verificare la preproduzione e concordare un piano di ripristino.",
      ),
    ],
    [
      BookOpen,
      tr(
        "Handover & care|Übergabe & Pflege|Transfert et suivi|Consegna e cura",
      ),
      tr(
        "Walk through the repository, deployment guide and recovery steps. Choose ongoing maintenance or an internal handover.|Code, Bereitstellung und Wiederherstellung gemeinsam prüfen. Wartung oder interne Übergabe wählen.|Parcourir le code, le guide de déploiement et la reprise. Choisir la maintenance ou un transfert interne.|Esaminare codice, guida al rilascio e ripristino. Scegliere manutenzione o gestione interna.",
      ),
    ],
  ];
  return (
    <div className="delivery">
      {items.map(([I, h, p]) => (
        <article key={h}>
          <I />
          <h3>{h}</h3>
          <p>{p}</p>
        </article>
      ))}
    </div>
  );
}
export function Industries({ tr }) {
  const [ix, set] = useState(0);
  const cases = [
    [
      Truck,
      tr("Logistics|Logistik|Logistique|Logistica"),
      tr(
        "Resolve returns faster|Retouren bearbeiten|Traiter les retours|Gestire i resi",
      ),
      tr(
        "Match parcels with orders, flag missing references and send exceptions to a shared queue.|Pakete mit Aufträgen abgleichen und fehlende Referenzen zur Prüfung melden.|Associer les colis aux commandes et signaler les références manquantes.|Associare i pacchi agli ordini e segnalare i riferimenti mancanti.",
      ),
      "software",
      tr("Parcels processed|Pakete bearbeitet|Colis traités|Pacchi elaborati"),
      [104, 142, 123, 155, 172, 136, 196],
    ],
    [
      Car,
      tr("Automotive|Automobil|Automobile|Automotive"),
      tr(
        "Trace a failed test|Testfehler verfolgen|Analyser un échec|Analizzare un errore",
      ),
      tr(
        "Connect simulation runs to requirements and compare telemetry across software versions.|Simulationen mit Anforderungen verknüpfen und Telemetrie über Versionen vergleichen.|Relier les simulations aux exigences et comparer la télémétrie entre versions.|Collegare le simulazioni ai requisiti e confrontare i dati tra versioni.",
      ),
      "quality",
      tr("Tests passed|Tests bestanden|Tests réussis|Test superati"),
      [55, 66, 68, 60, 76, 79, 90],
    ],
    [
      ShoppingBag,
      tr("Commerce|Handel|Commerce|Commercio"),
      tr(
        "Keep stock in sync|Bestände abgleichen|Synchroniser les stocks|Sincronizzare le scorte",
      ),
      tr(
        "Link online orders with warehouse inventory and surface discrepancies before dispatch.|Online-Bestellungen mit Lagerbeständen verbinden und Abweichungen vor Versand melden.|Relier commandes et stocks pour détecter les écarts avant expédition.|Collegare ordini e magazzino per rilevare discrepanze prima della spedizione.",
      ),
      "integrations",
      tr(
        "Orders matched|Bestellungen abgeglichen|Commandes associées|Ordini associati",
      ),
      [135, 100, 154, 94, 168, 220, 201],
    ],
    [
      Building2,
      tr("Field services|Außendienst|Interventions|Interventi"),
      tr(
        "Plan a field visit|Einsatz planen|Planifier une visite|Pianificare una visita",
      ),
      tr(
        "Book a time, assign a technician and collect a signed report on a phone.|Termin buchen, Personal zuweisen und den Bericht mobil unterzeichnen.|Réserver, affecter un technicien et signer le rapport sur mobile.|Prenotare, assegnare un tecnico e firmare il rapporto sul telefono.",
      ),
      "mobile",
      tr(
        "Visits completed|Einsätze erledigt|Visites réalisées|Visite completate",
      ),
      [12, 16, 11, 14, 19, 23, 21],
    ],
  ];
  const [, industry, title, desc, path, metric, data] = cases[ix];
  return (
    <section className="wrap block sectors">
      <small>
        {tr(
          "Industry examples|Branchenbeispiele|Exemples sectoriels|Esempi di settore",
        )}
      </small>
      <h2>
        {tr(
          "Software in practice|Software in der Praxis|Logiciels en pratique|Software in pratica",
        )}
        <em>.</em>
      </h2>
      <div className="filters">
        {cases.map(([I, s], i) => (
          <button key={i} aria-pressed={ix === i} onClick={() => set(i)}>
            <I size={18} />
            {s}
          </button>
        ))}
      </div>
      <div className="case" aria-live="polite">
        <div>
          <small>
            0{ix + 1} / {industry}
          </small>
          <h3>{title}</h3>
          <p>{desc}</p>
          <a className="link" href={"#" + path}>
            {tr("Explore service|Zur Leistung|Voir le service|Vedi servizio")}{" "}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="chart">
          <small>
            {tr(
              "Demo data · 7 days|Beispieldaten · 7 Tage|Données fictives · 7 jours|Dati demo · 7 giorni",
            )}
          </small>
          <b>{data.reduce((a, v) => a + v)}</b> {metric}
          <div key={ix}>
            {data.map((v, i) => (
              <span
                key={i}
                style={{ height: (v / Math.max(...data)) * 85 + "%" }}
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
