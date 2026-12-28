import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Globe,
  ChevronDown,
  Plus,
  Menu,
  X,
  Wrench,
  Check,
  MessagesSquare,
  Map,
  Code2,
  Rocket,
  Layers,
  PanelsTopLeft,
  Smartphone,
  Database,
  PenTool,
  ShieldCheck,
} from "lucide-react";
import {
  siReact,
  siTypescript,
  siNodedotjs,
  siPython,
  siFigma,
  siPostgresql,
} from "simple-icons";
import {
  slides,
  descriptions,
  services as coreServices,
  steps,
  questions,
  languages,
} from "./copy";
const email = window.OSTROTIC_EMAIL;
const num = (i) => "0" + (i + 1);
import {
  MoveDown,
  CircleCheck,
  CalendarDays,
  Activity,
  Boxes,
  ChevronRight,
  Copy,
  CheckCheck,
  Clock3,
  MapPin,
  Download,
} from "lucide-react";
const paths = [
  "software",
  "web",
  "mobile",
  "integrations",
  "design",
  "quality",
];
const icons = [
  Layers,
  PanelsTopLeft,
  Smartphone,
  Database,
  PenTool,
  ShieldCheck,
];
const detail = [
  [
    "Map the approval process|Build a role-based workspace|Export reports and train operators",
    "Freigaben erfassen|Rollenbasierte Oberfläche entwickeln|Berichte exportieren und Team schulen",
    "Tracer les validations|Créer un espace par rôle|Exporter les rapports et former les équipes",
    "Mappare le approvazioni|Creare spazi per ruolo|Esportare report e formare il team",
  ],
  [
    "Audit navigation and search terms|Build accessible templates and a CMS|Test speed on real devices",
    "Navigation und Suchbegriffe prüfen|Zugängliche Vorlagen und CMS erstellen|Tempo auf Geräten testen",
    "Analyser navigation et recherches|Créer des modèles accessibles et un CMS|Tester la vitesse sur appareils",
    "Analizzare navigazione e ricerche|Creare modelli accessibili e CMS|Testare su dispositivi reali",
  ],
  [
    "Prototype a core task on a phone|Handle offline work and sync conflicts|Prepare builds for store review",
    "Kernaufgabe als Prototyp testen|Offline-Daten synchronisieren|Store-Freigabe vorbereiten",
    "Prototyper une tâche sur mobile|Gérer les conflits hors ligne|Préparer la publication",
    "Prototipare un’attività su telefono|Gestire i conflitti offline|Preparare il rilascio negli store",
  ],
  [
    "Document API contracts and permissions|Test retries and duplicate events|Monitor failures and recovery",
    "API-Verträge und Rechte definieren|Wiederholungen und Duplikate testen|Fehler und Wiederherstellung überwachen",
    "Définir contrats API et accès|Tester les reprises et doublons|Surveiller les erreurs et la reprise",
    "Definire API e permessi|Testare tentativi e duplicati|Monitorare errori e ripristino",
  ],
  [
    "Interview users and map tasks|Test a clickable prototype|Hand over components and design tokens",
    "Nutzer befragen und Aufgaben abbilden|Klickbaren Prototyp testen|Komponenten und Design-Tokens übergeben",
    "Interroger les utilisateurs|Tester une maquette interactive|Livrer composants et variables de style",
    "Intervistare utenti|Testare un prototipo interattivo|Consegnare componenti e stili",
  ],
  [
    "Rank release risks by impact|Automate the critical user paths|Add release checks to CI",
    "Risiken nach Auswirkung bewerten|Kritische Nutzerpfade automatisieren|Prüfungen in CI einbinden",
    "Classer les risques|Automatiser les parcours critiques|Intégrer les contrôles à la CI",
    "Ordinare i rischi per impatto|Automatizzare percorsi critici|Integrare i controlli in CI",
  ],
];
const stack = [
  "C# / .NET · React · PostgreSQL",
  "React · TypeScript · Node.js",
  "React Native · Swift · Kotlin",
  "Python · .NET · REST · SQL",
  "Figma · Storybook · CSS",
  "Playwright · Pytest · GitHub Actions",
];
import { additions, Careers, Industries, Delivery } from "./expansion";
const services = [...coreServices];
for (const [path, icon, tools, ...translations] of additions) {
  paths.push(path);
  icons.push(icon);
  stack.push(tools);
  services.push(translations.map((s) => s.split("|").slice(0, 2).join("|")));
  detail.push(translations.map((s) => s.split("|").slice(2, 5).join("|")));
}
const pics = ["prism", "studio", "pass"];
const heads = [
  [
    "Software built/for real life",
    "Software für/den Alltag",
    "Des logiciels/pour la vraie vie",
    "Software per/la vita reale",
  ],
  [
    "Systems that/work together",
    "Vernetzte/Systeme",
    "Des systèmes/qui coopèrent",
    "Sistemi che/collaborano",
  ],
  [
    "Design with/direction",
    "Design mit/Richtung",
    "Le design/avec intention",
    "Design con/una direzione",
  ],
];
function Logo() {
  return (
    <a className="logo" href="#home">
      <img src="symbol.svg" alt="" />
      <span>
        Ostrotic<small>Technologies</small>
      </span>
    </a>
  );
}
function App() {
  const [lang, setLang] = useState(
    Math.max(
      0,
      languages.indexOf(
        new URLSearchParams(location.search).get("lang")?.toUpperCase(),
      ),
    ),
  );
  const tr = (s) => s.split("|")[lang];
  const [page, go] = useState(location.hash.slice(1) || "home"),
    [menu, toggle] = useState(false),
    [slide, show] = useState(0),
    [service, choose] = useState(""),
    [scrolled, scroll] = useState(false);
  const [plan, prepare] = useState([]);
  const nav = {
    home: tr("Home|Start|Accueil|Home"),
    capabilities: tr("Services|Leistungen|Services|Servizi"),
    work: tr("Work|Projekte|Projets|Progetti"),
    approach: tr("About|Über uns|Studio|Studio"),
    careers: tr("Careers|Karriere|Carrières|Carriere"),
    faq: "FAQ",
  };
  const contact = tr("Contact|Kontakt|Contact|Contatti"),
    privacy = tr("Privacy|Datenschutz|Confidentialité|Privacy"),
    start = tr(
      "Start a project|Projekt starten|Lancer un projet|Avvia un progetto",
    );
  const labels = {
    ...nav,
    contact,
    product: "QuickFix",
    privacy,
    ...Object.fromEntries(
      paths.map((p, i) => [p, services[i][lang].split("|")[0]]),
    ),
  };
  const here = Object.hasOwn(labels, page) ? page : "home",
    home = here === "home",
    id = paths.indexOf(here);
  useEffect(() => {
    function route() {
      go(location.hash.slice(1) || "home");
      toggle(false);
      window.scrollTo(0, 0);
    }
    const close = (e) => {
        if (e.key === "Escape") toggle(false);
      },
      move = () => scroll(window.scrollY > 30);
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", close);
    window.addEventListener("scroll", move);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", close);
      window.removeEventListener("scroll", move);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = languages[lang].toLowerCase();
    document.title =
      (home
        ? tr(
            "Swiss software studio|Schweizer Softwarestudio|Studio logiciel suisse|Studio software svizzero",
          )
        : labels[here]) + " — Ostrotic Technologies";
  }, [here, lang]);
  const button = (text, url, cls = "btn") => (
    <a className={cls} href={"#" + url}>
      {text}
      <ArrowUpRight size={19} />
    </a>
  );
  const top = (tag, title, desc) => (
    <div className="intro">
      <small>{tag}</small>
      <h1>
        {title}
        <em>.</em>
      </h1>
      <p>{desc}</p>
    </div>
  );
  const faq = (
    <div className="questions">
      {questions.map((q, i) => {
        let [a, b] = q[lang].split("|");
        return (
          <details key={i}>
            <summary>
              {a}
              <Plus />
            </summary>
            <p>{b}</p>
          </details>
        );
      })}
    </div>
  );
  const process = (
    <div className="process">
      {steps.map((s, i) => {
        let [t, d] = s[lang].split("|");
        return (
          <article key={i}>
            <small> / {num(i)}</small>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        );
      })}
    </div>
  );
  const cards = (
    <div className="cards">
      {paths.map((key, i) => {
        let Icon = icons[i];
        return (
          <a key={key} href={"#" + key}>
            <Icon size={30} />
            <ArrowUpRight />
            <h3>{labels[key]}</h3>
            <p>{services[i][lang].split("|")[1]}</p>
          </a>
        );
      })}
    </div>
  );
  const work = (
    <section className="feature">
      <div>
        <small>
          {tr(
            "Product in development|Produkt in Entwicklung|Produit en développement|Prodotto in sviluppo",
          )}
        </small>
        <h2>
          QuickFix
          <br />
          Switzerland<em>.</em>
        </h2>
        <p>
          {tr(
            "A local marketplace for home repairs. Try a sample request, compare offers and pick a time.|Ein Marktplatz für Reparaturen. Testen Sie eine Anfrage, vergleichen Sie Angebote und wählen Sie einen Termin.|Une plateforme de dépannage. Simulez une demande, comparez les offres et choisissez un horaire.|Un mercato di riparazioni. Simula una richiesta, confronta le offerte e scegli un orario.",
          )}
        </p>
        {button(
          tr("Try the demo|Demo testen|Essayer la démo|Prova la demo"),
          "product",
        )}
      </div>
      <a href="#product" className="screen">
        <div>
          <strong>
            QuickFix<em>.</em>
          </strong>
          <Wrench />
          <h3>{tr("Plumbing|Sanitär|Plomberie|Idraulica")}</h3>
          <p>Zürich · 8001</p>
          <span>
            09:00 — 10:00 <CircleCheck />
          </span>
          <span>
            CHF 120 <ArrowRight />
          </span>
        </div>
      </a>
    </section>
  );
  return (
    <>
      <header className={!home || scrolled || menu ? "solid" : ""}>
        <div className="wrap bar">
          <Logo />
          <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
            {Object.entries(nav).map(([k, v]) => (
              <a
                key={k}
                href={"#" + k}
                aria-current={
                  (id >= 0
                    ? "capabilities"
                    : here === "product"
                      ? "work"
                      : here) === k
                    ? "page"
                    : undefined
                }
              >
                {v}
              </a>
            ))}
            <a className="mobile" href="#contact">
              {contact}
            </a>
          </nav>
          <div className="right">
            <label className="language">
              <Globe size={16} />
              {languages[lang]}
              <ChevronDown size={14} />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) => {
                  setLang(+e.target.value);
                  let url = new URL(location);
                  url.searchParams.set(
                    "lang",
                    languages[e.target.value].toLowerCase(),
                  );
                  history.replaceState({}, "", url);
                }}
              >
                {languages.map((l, i) => (
                  <option key={l} value={i}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            {button(tr("Let's talk|Kontakt|Contact|Contatti"), "contact")}
            <button
              className="mobile"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main key={here}>
        {home ? (
          <>
            <section
              className={"hero slide" + slide}
              onTouchStart={(e) => {
                let t = e.touches[0];
                e.currentTarget.dataset.start = [t.clientX, t.clientY].join(
                  ",",
                );
              }}
              onTouchEnd={(e) => {
                const [x, y] = e.currentTarget.dataset.start
                    .split(",")
                    .map(Number),
                  t = e.changedTouches[0],
                  dx = t.clientX - x;
                if (Math.abs(dx) > 65 && Math.abs(t.clientY - y) < 45)
                  show((slide + (dx < 0 ? 1 : 2)) % 3);
              }}
            >
              <img
                key={slide}
                className="back"
                src={pics[slide] + ".webp"}
                alt=""
              />
              <div className="wrap heroInner">
                <div className="copy" key={slide} aria-live="polite">
                  <small>
                    <i />
                    {tr(
                      "Swiss software studio|Schweizer Softwarestudio|Studio logiciel suisse|Studio software svizzero",
                    )}
                  </small>
                  <h1>
                    {heads[slide][lang].split("/")[0]}
                    <br />
                    <i>{heads[slide][lang].split("/")[1]}</i>
                    <em>.</em>
                  </h1>
                  <p>{descriptions[slide][lang]}</p>
                  <div className="buttons">
                    {button(start, "contact")}
                    {button(
                      tr(
                        "Explore services|Leistungen|Nos services|Scopri i servizi",
                      ),
                      "capabilities",
                      "ghost",
                    )}
                  </div>
                </div>
                <div className="controls">
                  <div>
                    <b>{num(slide)}</b>
                    {pics.map((x, i) => (
                      <button
                        className="dash"
                        key={x}
                        aria-pressed={slide === i}
                        aria-label={heads[i][lang].replace("/", " ")}
                        onClick={() => show(i)}
                      />
                    ))}
                    03
                  </div>
                  <button
                    className="down"
                    onClick={() =>
                      document.querySelector(".services").scrollIntoView({
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      })
                    }
                  >
                    <MoveDown size={17} />
                    {tr("Scroll to explore|Weiter scrollen|Défiler|Scorri")}
                  </button>
                  <div>
                    <button
                      className="nextScene"
                      onClick={() => show((slide + 1) % 3)}
                    >
                      <img src={pics[(slide + 1) % 3] + ".webp"} alt="" />
                      <span>
                        {tr("Up next|Weiter|À suivre|Prossima")} / 0
                        {((slide + 1) % 3) + 1}
                        <b>{heads[(slide + 1) % 3][lang].replace("/", " ")}.</b>
                      </span>
                    </button>
                    {[-1, 1].map((n) => (
                      <button
                        className="circle"
                        key={n}
                        aria-label={
                          n === 1
                            ? tr("Next|Weiter|Suivant|Avanti")
                            : tr("Previous|Zurück|Précédent|Indietro")
                        }
                        onClick={() => show((slide + n + 3) % 3)}
                      >
                        {n === 1 ? <ArrowRight /> : <ArrowLeft />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <div className="stack">
              {[
                siReact,
                siTypescript,
                siNodedotjs,
                siPython,
                siPostgresql,
                siFigma,
              ].map((s) => (
                <span key={s.title}>
                  <svg width="25" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                  {s.title}
                </span>
              ))}
            </div>
            <section className="wrap services block">
              <small>{nav.capabilities}</small>
              <div className="row">
                <h2>
                  {tr(
                    "What we build|Was wir entwickeln|Nos métiers|Cosa creiamo",
                  )}
                  <em>.</em>
                </h2>
                {button(
                  tr(
                    "All services|Alle Leistungen|Tous les services|Tutti i servizi",
                  ),
                  "capabilities",
                  "link",
                )}
              </div>
              <Planner {...{ tr, lang, labels, choose, prepare }} />
            </section>
            <div className="wrap">{work}</div>
            <Industries tr={tr} />
            <section className="wrap block approachHome">
              <small>{nav.approach}</small>
              <div className="row">
                <h2>
                  {tr(
                    "How we work|So arbeiten wir|Notre approche|Come lavoriamo",
                  )}
                  <em>.</em>
                </h2>
                {button(nav.approach, "approach", "link")}
              </div>
              {process}
            </section>
            <a href="#careers" className="wrap join teaser">
              <small>{nav.careers}</small>
              <h2>
                {tr("Inside Ostrotic|Bei Ostrotic|Chez Ostrotic|In Ostrotic")}
                <em>.</em>
              </h2>
              <span className="btn">
                {tr(
                  "Explore the roles|Rollen ansehen|Voir les métiers|Scopri i ruoli",
                )}
                <ArrowUpRight />
              </span>
            </a>
            <section className="wrap block split">
              <h2>
                FAQ<em>.</em>
              </h2>
              {faq}
            </section>
          </>
        ) : (
          <div className="wrap inner">
            {here === "careers" && <Careers tr={tr} />}
            {here === "capabilities" && (
              <>
                {top(
                  "Ostrotic / " + nav.capabilities,
                  tr(
                    "Our services|Unsere Leistungen|Nos services|I nostri servizi",
                  ),
                  tr(
                    "Choose a service to see what we can deliver, the tools we use and an example project.|Entdecken Sie Beispiele, Ergebnisse und Technologien für jede Leistung.|Découvrez les exemples, livrables et technologies de chaque service.|Scopri esempi, risultati e tecnologie per ogni servizio.",
                  ),
                )}
                {cards}
                <Delivery tr={tr} />
              </>
            )}
            {id >= 0 && (
              <>
                <a className="link" href="#capabilities">
                  <ArrowLeft />
                  {nav.capabilities}
                </a>
                {top(
                  "Ostrotic / " + num(id),
                  labels[here],
                  services[id][lang].split("|")[1],
                )}
                <div className="split">
                  <div>
                    <h3>
                      {tr(
                        "Project deliverables|Projektergebnisse|Livrables|Risultati",
                      )}
                    </h3>
                    {detail[id][lang].split("|").map((d) => (
                      <div className="line" key={d}>
                        <CircleCheck />
                        {d}
                      </div>
                    ))}
                    <p>{stack[id]}</p>
                  </div>
                  <aside>
                    <small>
                      {tr("Example project|Beispielprojekt|Exemple|Esempio")}
                    </small>
                    <h3>
                      {[
                        tr(
                          "Order tracking portal|Auftragsportal|Suivi des commandes|Portale ordini",
                        ),
                        tr(
                          "Multilingual service website|Mehrsprachige Website|Site multilingue|Sito multilingue",
                        ),
                        "QuickFix Switzerland",
                        tr(
                          "Payment reconciliation API|API für Zahlungsabgleich|API de rapprochement|API di riconciliazione",
                        ),
                        tr(
                          "Booking prototype|Buchungsprototyp|Prototype de réservation|Prototipo prenotazioni",
                        ),
                        tr(
                          "Release readiness dashboard|Release-Dashboard|Tableau de validation|Pannello di rilascio",
                        ),
                      ][id] ?? additions[id - 6]?.[3 + lang].split("|")[5]}
                    </h3>
                    <a
                      className="btn"
                      href="#contact"
                      onClick={() => {
                        prepare([]);
                        choose(String(id));
                      }}
                    >
                      {start}
                      <ArrowUpRight />
                    </a>
                  </aside>
                </div>
                <section className="block">{process}</section>
                {button(
                  labels[paths[(id + 1) % paths.length]],
                  paths[(id + 1) % paths.length],
                  "link",
                )}
              </>
            )}
            {here === "work" && (
              <>
                {top(
                  "Ostrotic / " + nav.work,
                  tr("Product lab|Produktlabor|Laboratoire|Laboratorio"),
                  tr(
                    "Explore our own product concept and two interactive engineering tools. The examples use sample data.|Entdecken Sie unser Konzept und zwei interaktive Werkzeuge mit Beispieldaten.|Explorez notre concept et deux outils interactifs avec des données fictives.|Esplora il nostro progetto e due strumenti interattivi con dati di esempio.",
                  ),
                )}
                {work}
                <Tools tr={tr} />
              </>
            )}
            {here === "product" && <Quick tr={tr} />}
            {here === "approach" && (
              <>
                {top(
                  "Ostrotic / " + nav.approach,
                  tr("Our studio|Unser Studio|Notre studio|Il nostro studio"),
                  tr(
                    "Ostrotic Technologies is an independent Swiss technology brand. We design and engineer software for teams that need a better way to manage everyday work.|Ostrotic Technologies ist eine unabhängige Schweizer Technologiemarke. Wir entwickeln Software, die Teams im Arbeitsalltag unterstützt.|Ostrotic Technologies est une marque technologique suisse indépendante. Nous concevons des logiciels qui facilitent le travail quotidien.|Ostrotic Technologies è un marchio tecnologico svizzero indipendente. Creiamo software per facilitare il lavoro quotidiano.",
                  ),
                )}
                <img className="banner" src="city.webp" alt="" />
                <h2>
                  {tr(
                    "Our process|Unser Prozess|Notre méthode|Il nostro metodo",
                  )}
                  <em>.</em>
                </h2>
                {process}
                <Delivery tr={tr} />
                <br />
                {button(nav.work, "work", "link")}
              </>
            )}
            {here === "faq" && (
              <>
                {top(
                  "Ostrotic / FAQ",
                  tr(
                    "Common questions|Häufige Fragen|Questions fréquentes|Domande frequenti",
                  ),
                )}
                {faq}
              </>
            )}
            {here === "contact" && (
              <div className="split">
                <div>
                  {top(
                    "Ostrotic / " + contact,
                    tr("Let’s talk|Kontakt|Parlons-en|Parliamone"),
                    tr(
                      "Tell us what you want to build, who will use it and when you need it.|Was möchten Sie entwickeln, für wen und bis wann?|Que voulez-vous créer, pour qui et pour quand ?|Cosa vuoi creare, per chi ed entro quando?",
                    ),
                  )}
                  <a className="link" href={"mailto:" + email}>
                    {email}
                    <ArrowUpRight size={17} />
                  </a>
                  <LocationCard tr={tr} />
                </div>
                <Inquiry {...{ tr, lang, service, choose, plan, prepare }} />
              </div>
            )}
            {here === "privacy" && (
              <>
                {top(
                  "Ostrotic / " + privacy,
                  privacy,
                  tr(
                    "GitHub Pages hosts this site and may log technical access data such as your IP address. This site sets no advertising cookies. Language preferences are stored in the URL.|GitHub Pages hostet diese Website und kann IP-Adressen protokollieren. Keine Werbe-Cookies. Die Sprache steht in der URL.|GitHub Pages héberge ce site et peut enregistrer votre adresse IP. Aucun cookie publicitaire. La langue est dans l’URL.|GitHub Pages ospita questo sito e può registrare il tuo IP. Nessun cookie pubblicitario. La lingua è nell’URL.",
                  ),
                )}
                <p>
                  {tr(
                    "The form sends your contact details and project brief through FormSubmit to our mailbox for a response. Alternatively, use your own email app. For access or deletion requests, contact us by email.|FormSubmit sendet Ihre Kontaktdaten und Projektangaben zur Beantwortung an uns. Alternativ nutzen Sie Ihr E-Mail-Programm. Auskunft und Löschung per E-Mail.|FormSubmit transmet vos coordonnées et votre projet pour une réponse. Vous pouvez utiliser votre messagerie. Demandez accès ou suppression par courriel.|FormSubmit invia i dati e il progetto per una risposta. Puoi usare la tua email. Richiedi accesso o cancellazione via email.",
                  )}
                </p>
                <br />
                <a href={"mailto:" + email}>{email}</a> ·{" "}
                <a href="https://formsubmit.co/privacy.pdf">FormSubmit ↗</a> ·{" "}
                <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                  GitHub ↗
                </a>
              </>
            )}
          </div>
        )}
      </main>
      <footer>
        <div className="wrap">
          {here !== "contact" && here !== "careers" && (
            <div className="row">
              <h2>
                {tr(
                  "Have a project in mind?|Projekt geplant?|Un projet en tête ?|Hai un progetto?",
                )}
              </h2>
              {button(start, "contact")}
            </div>
          )}
          <div className="directory">
            {paths.map((p, i) => (
              <a key={p} href={"#" + p}>
                {labels[p]}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
          <div className="office">
            <a href={directions} target="_blank" rel="noreferrer">
              <MapPin size={18} />
              {address} ↗
            </a>
            <a href={"mailto:" + email}>{email}</a>
          </div>
          <div className="foot">
            <Logo />
            {Object.entries({ ...nav, contact, privacy }).map(([k, v]) => (
              <a key={k} href={"#" + k}>
                {v}
              </a>
            ))}
            <button aria-label="Top" onClick={() => window.scrollTo(0, 0)}>
              <ArrowUp />
            </button>
          </div>
          <p>
            © {new Date().getFullYear()} Ostrotic Technologies ·{" "}
            {tr(
              "Independent brand. Legal registration pending.|Unabhängige Marke. Eintragung ausstehend.|Marque indépendante. Enregistrement en attente.|Marchio indipendente. Registrazione in corso.",
            )}
          </p>
        </div>
      </footer>
    </>
  );
}
function Quick({ tr }) {
  const [n, next] = useState(0),
    [kind, select] = useState(0),
    [offer, pick] = useState(0),
    [slot, book] = useState(0);
  const types = tr(
    "Plumbing,Electrical,Painting|Sanitär,Elektro,Maler|Plomberie,Électricité,Peinture|Idraulica,Elettricità,Pittura",
  ).split(",");
  const times = ["09:00 – 10:00", "14:00 – 15:00", "16:00 – 17:00"],
    prices = [120, 165, 230];
  const offers = [0, 1, 2].map(
    (i) =>
      String.fromCharCode(65 + i) +
      " · CHF " +
      (prices[kind] + i * 25) +
      " · " +
      (2 + i) +
      " h",
  );
  const titles = tr(
    "Choose a task,Compare offers,Choose a time,Demo complete|Aufgabe wählen,Angebote vergleichen,Zeit wählen,Demo abgeschlossen|Choisir une tâche,Comparer les devis,Choisir un horaire,Démo terminée|Scegli attività,Confronta offerte,Scegli orario,Demo completata",
  ).split(",");
  return (
    <div className="split">
      <div className="intro">
        <small>Demo / Zürich</small>
        <h1>
          QuickFix Switzerland<em>.</em>
        </h1>
        <p>
          {tr(
            "An independent home services marketplace in development. Explore the customer journey with fictional quotes. No real reservation is made.|Ein Marktplatz für lokale Handwerker in Entwicklung. Alle Angebote sind fiktiv. Keine echte Buchung.|Une plateforme de services à domicile en développement. Devis fictifs, aucune réservation réelle.|Una piattaforma in sviluppo per servizi a domicilio. Preventivi fittizi, nessuna prenotazione reale.",
          )}
        </p>
        <a className="link" href="#work">
          <ArrowLeft />
          {tr("Back|Zurück|Retour|Indietro")}
        </a>
      </div>
      <aside>
        <small>0{n + 1} / 04</small>
        <h3 aria-live="polite">{titles[n]}</h3>
        {n < 3 ? (
          [types, offers, times][n].map((v, i) => (
            <button
              key={v}
              className="line"
              aria-pressed={[kind, offer, slot][n] === i}
              onClick={() => [select, pick, book][n](i)}
            >
              {v}
              {[kind, offer, slot][n] === i && <Check />}
            </button>
          ))
        ) : (
          <p>
            {types[kind]}
            <br />
            {offers[offer]}
            <br />
            {times[slot]}
          </p>
        )}
        <div className="buttons">
          {n > 0 && n < 3 && (
            <button aria-label="Back" onClick={() => next(n - 1)}>
              <ArrowLeft />
            </button>
          )}
          <button
            className="btn"
            onClick={() => {
              next((n + 1) % 4);
              if (n === 3) {
                select(0);
                pick(0);
                book(0);
              }
            }}
          >
            {n === 3
              ? tr("Restart|Neustart|Rejouer|Riprova")
              : tr("Continue|Weiter|Continuer|Continua")}
            <ArrowRight />
          </button>
        </div>
      </aside>
    </div>
  );
}
function Tools({ tr }) {
  const [team, size] = useState(3),
    [days, time] = useState(10),
    [tests, update] = useState([true, true, false, false]);
  return (
    <section className="tools">
      <aside>
        <CalendarDays />
        <h3>
          {tr(
            "Sprint planner|Sprintplanung|Planification de sprint|Pianificazione sprint",
          )}
        </h3>
        <p>
          {tr(
            "Estimate capacity at six focused hours per person per day.|Kapazität bei sechs Stunden pro Person und Tag.|Capacité à six heures par personne et par jour.|Capacità a sei ore per persona al giorno.",
          )}
        </p>
        <label>
          {tr("People|Personen|Personnes|Persone")} · {team}
          <input
            type="range"
            value={team}
            min="1"
            max="12"
            onChange={(e) => size(e.target.value)}
          />
        </label>
        <label>
          {tr("Days|Tage|Jours|Giorni")} · {days}
          <input
            type="range"
            value={days}
            min="1"
            max="30"
            onChange={(e) => time(e.target.value)}
          />
        </label>
        <h2 aria-live="polite">{team * days * 6} h</h2>
      </aside>
      <aside>
        <Activity />
        <h3>
          {tr(
            "Release checklist|Release-Checkliste|Liste de validation|Controlli di rilascio",
          )}
        </h3>
        {tr(
          "Tests passing,Backup verified,Rollback tested,Monitoring active|Tests bestanden,Backup geprüft,Rollback getestet,Monitoring aktiv|Tests réussis,Sauvegarde vérifiée,Retour arrière testé,Supervision active|Test superati,Backup verificato,Ripristino testato,Monitoraggio attivo",
        )
          .split(",")
          .map((v, i) => (
            <label key={i}>
              <input
                type="checkbox"
                checked={tests[i]}
                onChange={() => update(tests.map((x, j) => (i === j ? !x : x)))}
              />
              {v}
            </label>
          ))}
        <progress value={tests.filter(Boolean).length} max="4" />{" "}
        <b>{tests.filter(Boolean).length}/4</b>
      </aside>
    </section>
  );
}
const address = "Riethofstrasse 10b, 8152 Glattbrugg, Zürich, Switzerland";
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=Riethofstrasse%2010b%2C%208152%20Glattbrugg%2C%20Switzerland";
function LocationCard({ tr }) {
  const [now, time] = useState(new Date()),
    [copied, ack] = useState(false);
  useEffect(() => {
    const id = setInterval(() => time(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="place">
      <div className="scene">
        <Clock3 size={16} />
        Zürich ·{" "}
        {now.toLocaleTimeString("de-CH", {
          timeZone: "Europe/Zurich",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
      <div>
        <address>
          <MapPin /> Riethofstrasse 10b
          <br />
          8152 Glattbrugg, Zürich
          <br />
          Switzerland
        </address>
        <div className="actions">
          <a href={directions} target="_blank" rel="noreferrer">
            {tr("Directions|Anfahrt|Itinéraire|Indicazioni")} ↗
          </a>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(address);
                ack(true);
                setTimeout(() => ack(false), 2400);
              } catch {
                window.prompt(
                  tr(
                    "Copy address|Adresse kopieren|Copier l’adresse|Copia indirizzo",
                  ),
                  address,
                );
              }
            }}
            aria-live="polite"
          >
            {copied
              ? tr("Copied ✓|Kopiert ✓|Copié ✓|Copiato ✓")
              : tr(
                  "Copy address|Adresse kopieren|Copier l’adresse|Copia indirizzo",
                )}
          </button>
        </div>
      </div>
    </section>
  );
}
function Planner({ tr, lang, labels, choose, prepare }) {
  const [selected, pick] = useState([0]),
    [focus, view] = useState(0);
  const Icon = icons[focus];
  return (
    <div className="planner">
      <div className="choices">
        <h3>
          {tr(
            "What do you need?|Was benötigen Sie?|Votre besoin|Di cosa hai bisogno?",
          )}
        </h3>
        <p>
          {tr(
            "Choose one or more services to create your brief.|Wählen Sie Leistungen für Ihre Anfrage aus.|Choisissez un ou plusieurs services pour votre demande.|Scegli uno o più servizi per la tua richiesta.",
          )}
        </p>
        {paths.map((k, i) => (
          <button
            key={k}
            aria-pressed={selected.includes(i)}
            onClick={() => {
              let next = selected.includes(i)
                ? selected.filter((j) => j !== i)
                : [...selected, i];
              pick(next);
              view(next.includes(i) ? i : (next.at(-1) ?? i));
            }}
          >
            <span>{num(i)}</span>
            {labels[k]}
            {selected.includes(i) ? <Check /> : <Plus />}
          </button>
        ))}
      </div>
      <div className="scope">
        <small>
          {tr(
            "Suggested scope|Projektumfang|Périmètre proposé|Ambito proposto",
          )}{" "}
          · {selected.length}/{paths.length}
        </small>
        {selected.length > 0 ? (
          <>
            <div key={focus} className="preview">
              <Icon size={36} />
              <h3>{labels[paths[focus]]}</h3>
              <p>{services[focus][lang].split("|")[1]}</p>
              {detail[focus][lang].split("|").map((s) => (
                <div key={s}>
                  <CircleCheck size={17} />
                  {s}
                </div>
              ))}
              <a href={"#" + paths[focus]}>
                {tr("Service details|Details|Détails|Dettagli")} ↗
              </a>
            </div>
            <a
              className="btn"
              href="#contact"
              onClick={() => {
                choose(String(selected[0]));
                prepare(selected);
              }}
            >
              {tr(
                "Create my brief|Anfrage erstellen|Créer ma demande|Crea la richiesta",
              )}{" "}
              <ArrowRight />
            </a>
          </>
        ) : (
          <p>
            {tr(
              "Select a service to begin.|Bitte Leistung auswählen.|Sélectionnez un service.|Seleziona un servizio.",
            )}
          </p>
        )}
      </div>
    </div>
  );
}
function Inquiry({ tr, lang, service, choose, plan, prepare }) {
  const [state, set] = useState(""),
    [draft, save] = useState("");
  const reviewing = ["review", "error", "busy"].includes(state);
  const formRef = React.useRef(null);
  const [brief, update] = useState(() =>
    plan
      .map(
        (i) =>
          services[i][lang].split("|")[0] +
          "\n" +
          detail[i][lang]
            .split("|")
            .map((s) => "• " + s)
            .join("\n"),
      )
      .join("\n\n"),
  );
  useEffect(() => {
    if (state === "review" || state === "sent" || state === "error")
      formRef.current?.scrollIntoView({ block: "start" });
  }, [state]);

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data._honey || state === "busy") return;
    if (!data.name.trim() || !data.message.trim()) {
      set("invalid");
      return;
    }
    data.service =
      services[service]?.[lang].split("|")[0] ||
      tr(
        "General inquiry|Allgemeine Anfrage|Demande générale|Richiesta generale",
      );
    save(
      Object.entries(data)
        .filter(([k]) => k !== "_honey")
        .map(
          ([k, v]) =>
            (({
              name: tr("Name|Name|Nom|Nome"),
              email: "Email",
              company: tr("Company|Firma|Entreprise|Azienda"),
              service: tr("Service|Leistung|Service|Servizio"),
              budget: "Budget (CHF)",
              target: tr("Launch|Zieltermin|Lancement|Lancio"),
              message: tr("Project|Projekt|Projet|Progetto"),
            })[k] || k) +
            " — " +
            (v || "—"),
        )
        .join("\n"),
    );
    if (state === "error") return;
    if (state !== "review") {
      set("review");
      return;
    }
    set("busy");
    try {
      const r = await fetch(
        "https://formsubmit.co/ajax/" +
          encodeURIComponent(email).replace("%40", "@"),
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...data,
            _subject: "Ostrotic • " + data.service,
            _template: "table",
          }),
          signal: AbortSignal.timeout(40000),
        },
      );
      const result = await r.json();
      if (
        !r.ok ||
        String(result.success) !== "true" ||
        /activat|confirm your email/i.test(result.message)
      )
        throw Error();
      set("sent");
    } catch {
      set("error");
    }
  }
  if (state === "sent")
    return (
      <div ref={formRef} role="status" style={{ scrollMarginTop: 120 }}>
        <Check />
        <h3>
          {tr(
            "Inquiry submitted|Anfrage übermittelt|Demande envoyée|Richiesta inviata",
          )}
        </h3>
        <button
          className="btn"
          onClick={() => {
            choose("");
            prepare([]);
            update("");
            set("");
          }}
        >
          {tr("New inquiry|Neue Anfrage|Nouvelle demande|Nuova richiesta")}
        </button>
      </div>
    );
  return (
    <form
      ref={formRef}
      className={reviewing ? "reviewing" : ""}
      onSubmit={submit}
      onChange={() => state !== "busy" && set("")}
    >
      <fieldset disabled={state === "busy"}>
        <div className="wide stage">
          <small>{reviewing ? "02 / 02" : "01 / 02"}</small>
          <h3>
            {reviewing
              ? tr(
                  "Review your inquiry|Anfrage prüfen|Vérifier la demande|Verifica richiesta",
                )
              : tr(
                  "Project details|Projektdetails|Votre projet|Dettagli progetto",
                )}
          </h3>
        </div>
        <input name="_honey" type="hidden" />
        <label>
          {tr("Your name|Ihr Name|Nom|Nome")} *
          <input autoComplete="name" name="name" required maxLength="100" />
        </label>
        <label>
          Email *
          <input
            autoComplete="email"
            type="email"
            name="email"
            required
            maxLength="160"
          />
        </label>
        <label>
          {tr("Service|Leistung|Service|Servizio")}
          <select
            name="service"
            value={service}
            onChange={(e) => choose(e.target.value)}
          >
            <option value="">
              {tr("Not sure yet|Noch offen|À définir|Da definire")}
            </option>
            {services.map((s, i) => (
              <option key={i} value={i}>
                {s[lang].split("|")[0]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {tr("Budget|Budget|Budget|Budget")} (CHF)
          <select name="budget">
            <option>—</option>
            {["< 5,000", "5,000 – 15,000", "15,000 – 50,000", "50,000 +"].map(
              (b) => (
                <option key={b}>{b}</option>
              ),
            )}
          </select>
        </label>
        <label>
          {tr("Company|Firma|Entreprise|Azienda")}
          <input name="company" maxLength="120" autoComplete="organization" />
        </label>
        <label>
          {tr("Target launch|Zieltermin|Date de lancement|Data di lancio")}
          <input
            type="date"
            name="target"
            min={new Date().toLocaleDateString("sv-SE")}
          />
        </label>
        <label className="wide">
          {tr(
            "Tell us about your project|Ihr Projekt|Votre projet|Il tuo progetto",
          )}{" "}
          *
          <textarea
            value={brief}
            onChange={(e) => update(e.target.value)}
            required
            name="message"
            rows="4"
            maxLength="3500"
          />
        </label>
        <p className="wide">
          {tr(
            "FormSubmit forwards your details to our inbox to respond to this inquiry. Please omit sensitive data.|FormSubmit leitet Ihre Daten zur Beantwortung an uns weiter. Bitte keine sensiblen Daten angeben.|FormSubmit transmet vos coordonnées pour répondre à votre demande. Évitez les données sensibles.|FormSubmit inoltra i dati per consentirci di rispondere. Evita dati sensibili.",
          )}{" "}
          <a
            href="https://formsubmit.co/privacy.pdf"
            target="_blank"
            rel="noreferrer"
          >
            FormSubmit ↗
          </a>
        </p>
        {["review", "error", "busy"].includes(state) && (
          <div className="wide review">
            <pre>{draft}</pre>
            <button
              type="button"
              className="link edit"
              onClick={() => {
                set("");
                requestAnimationFrame(() =>
                  formRef.current?.querySelector("[name=name]").focus(),
                );
              }}
            >
              <ArrowLeft size={16} />
              {tr("Edit details|Angaben ändern|Modifier|Modifica")}
            </button>
            <a
              className="link"
              href={
                "mailto:" +
                email +
                "?subject=Ostrotic&body=" +
                encodeURIComponent(draft)
              }
            >
              {tr(
                "Open email app|E-Mail öffnen|Ouvrir la messagerie|Apri email",
              )}{" "}
              ↗
            </a>
            <a
              className="link"
              target="_blank"
              rel="noreferrer"
              href={
                "https://mail.google.com/mail/?view=cm&fs=1&to=" +
                email +
                "&su=Ostrotic&body=" +
                encodeURIComponent(draft)
              }
            >
              Gmail ↗
            </a>
            <a
              className="link"
              download="Ostrotic.txt"
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(draft)
              }
            >
              {tr("Save brief|Anfrage speichern|Enregistrer|Salva")} ↓
            </a>
          </div>
        )}
        <button
          className="btn wide"
          hidden={state === "error"}
          disabled={state === "error"}
        >
          {state === "busy"
            ? "…"
            : state !== "review"
              ? tr(
                  "Review inquiry|Anfrage prüfen|Vérifier la demande|Verifica richiesta",
                )
              : tr("Send inquiry|Anfrage senden|Envoyer|Invia richiesta")}
          <ArrowUpRight />
        </button>
      </fieldset>
      <div role="status">
        {state === "invalid" &&
          tr(
            "Enter a name and message.|Name und Nachricht eingeben.|Ajoutez le nom et le message.|Inserisci nome e messaggio.",
          )}
        {state === "error" && (
          <>
            <p>
              {tr(
                "Delivery unconfirmed. Send your details by email instead.|Versand unbestätigt. Bitte per E-Mail senden.|Envoi non confirmé. Utilisez le courriel.|Invio non confermato. Usa la posta elettronica.",
              )}
            </p>
            <a
              className="link"
              href={
                "mailto:" +
                email +
                "?subject=Ostrotic&body=" +
                encodeURIComponent(draft)
              }
            >
              Email ↗
            </a>
          </>
        )}
      </div>
    </form>
  );
}
createRoot(document.getElementById("root")).render(<App />);
