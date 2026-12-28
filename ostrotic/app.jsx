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
  services,
  steps,
  questions,
  languages,
} from "./copy";
const email = window.OSTROTIC_EMAIL;
const num = (i) => "0" + (i + 1);
function Logo() {
  return (
    <a href="#top" className="logo">
      <img src="mark.svg" width="45" alt="" />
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
  const [menu, toggle] = useState(false),
    [slide, show] = useState(0),
    [service, choose] = useState(""),
    [step, preview] = useState(0);
  const tr = (s) => s.split("|")[lang];
  const talk = tr("Let's talk|Kontakt|Contact|Contatti"),
    start = tr(
      "Start a project|Projekt starten|Démarrer un projet|Avvia un progetto",
    );
  const nav = {
    capabilities: tr("Capabilities|Leistungen|Services|Servizi"),
    approach: tr("Approach|Vorgehen|Méthode|Metodo"),
    product: "QuickFix",
    faq: "FAQ",
  };
  useEffect(() => {
    document.documentElement.lang = languages[lang].toLowerCase();
  }, [lang]);
  useEffect(() => {
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
    const close = (e) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const actions = [
    tr("Post a request|Anfrage stellen|Déposer une demande|Invia richiesta"),
    tr(
      "Compare offers|Angebote vergleichen|Comparer les offres|Confronta offerte",
    ),
    tr("Book a visit|Termin buchen|Réserver|Prenota"),
  ];
  const repair = tr(
    "Repair a leaking tap|Wasserhahn reparieren|Réparer un robinet|Riparare un rubinetto",
  );
  function accordion(list) {
    return (
      <div>
        {list.map((item, i) => {
          const [name, desc] = item[lang].split("|"),
            Icon = [
              Layers,
              PanelsTopLeft,
              Smartphone,
              Database,
              PenTool,
              ShieldCheck,
            ][i];
          return (
            <details
              key={i}
              name={list === services ? "services" : "questions"}
            >
              <summary>
                {list === services && <Icon />}
                {name}
                <Plus className="plus" />
              </summary>
              <p>{desc}</p>
              {list === services && (
                <a
                  className="link"
                  href="#contact"
                  onClick={() => choose(String(i))}
                >
                  {start} <ArrowUpRight />
                </a>
              )}
            </details>
          );
        })}
      </div>
    );
  }
  return (
    <div id="top">
      <header>
        <div className="wrap bar">
          <Logo />
          <nav className={menu ? "open" : ""}>
            {Object.entries(nav).map(([id, n]) => (
              <a key={id} href={"#" + id} onClick={() => toggle(false)}>
                {n}
              </a>
            ))}
          </nav>
          <div className="right">
            <label className="language">
              <Globe size={17} />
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
            <a
              className="btn black"
              href="#contact"
              onClick={() => toggle(false)}
            >
              {talk}
              <ArrowUpRight />
            </a>
            <button
              className="burger"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero wrap">
          <div className="copy">
            <div className="eyebrow">
              <i className="flag" />
              {tr(
                "Swiss software studio|Schweizer Softwarestudio|Studio logiciel suisse|Studio software svizzero",
              )}
            </div>
            <div aria-live="polite" key={slide} className="intro">
              <h1
                style={{
                  "--scale": Math.min(
                    1,
                    13 /
                      Math.max(
                        ...slides[slide][lang].split("|").map((x) => x.length),
                      ),
                  ),
                }}
              >
                {slides[slide][lang].slice(0, -1).replace("|", "\n")}
                <em>.</em>
              </h1>
              <p>{descriptions[slide][lang]}</p>
            </div>
            <div className="buttons">
              <a href="#contact" className="btn">
                {start}
                <ArrowUpRight />
              </a>
              <a className="link" href="#capabilities">
                {tr(
                  "Explore services|Leistungen|Nos services|Scopri i servizi",
                )}{" "}
                <ArrowDown />
              </a>
            </div>
          </div>
          <div className="visual">
            <img
              className="art"
              key={slide}
              src={"form" + slide + ".webp"}
              alt=""
            />
            <div className="controls">
              <button
                aria-label={tr("Previous|Zurück|Précédent|Indietro")}
                onClick={() => show((slide + 2) % 3)}
              >
                <ArrowLeft />
              </button>
              {num(slide)}
              <span>
                <b style={{ width: ((slide + 1) * 100) / 3 + "%" }} />
              </span>
              03
              <button
                aria-label={tr("Next|Weiter|Suivant|Avanti")}
                onClick={() => show((slide + 1) % 3)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </section>
        <div className="strip">
          <div className="wrap tech">
            {[
              siReact,
              siTypescript,
              siNodedotjs,
              siPython,
              siPostgresql,
              siFigma,
            ].map((icon) => (
              <div key={icon.title}>
                <svg viewBox="0 0 24 24" width="30" aria-hidden="true">
                  <path d={icon.path} />
                </svg>
                {icon.title}
              </div>
            ))}
          </div>
        </div>
        <section id="capabilities" className="wrap block split">
          <div>
            <small>01 / {nav.capabilities}</small>
            <h2>
              {tr("What we do|Was wir tun|Nos métiers|Cosa facciamo")}
              <em>.</em>
            </h2>
          </div>
          {accordion(services)}
        </section>
        <section id="approach" className="wrap block">
          <small>02 / {nav.approach}</small>
          <h2>
            {tr("How we work|So arbeiten wir|Notre approche|Come lavoriamo")}
            <em>.</em>
          </h2>
          <div className="steps">
            {steps.map((item, i) => {
              let Icon = [MessagesSquare, Map, Code2, Rocket][i],
                [title, body] = item[lang].split("|");
              return (
                <article key={i}>
                  <Icon />
                  <small>{num(i)}</small>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section id="product">
          <div className="wrap block split">
            <div>
              <small>
                03 /{" "}
                {tr(
                  "In development|In Entwicklung|En développement|In sviluppo",
                )}
              </small>
              <h2>
                QuickFix
                <br />
                Switzerland<em>.</em>
              </h2>
              <p>
                {tr(
                  "A marketplace in development for finding independent local professionals for home repairs across Switzerland. Try the concept below.|Ein geplanter Marktplatz für unabhängige Handwerker in der Schweiz. Testen Sie die Vorschau.|Un projet de plateforme pour trouver des artisans indépendants en Suisse. Essayez cet aperçu.|Una piattaforma in sviluppo per trovare artigiani indipendenti in Svizzera. Esplora il prototipo.",
                )}
              </p>
              {actions.map((a, i) => (
                <button
                  key={i}
                  className="stage"
                  aria-pressed={step === i}
                  onClick={() => preview(i)}
                >
                  {num(i)}　{a}
                  <ArrowRight />
                </button>
              ))}
            </div>
            <div className="demo">
              <div className="phone">
                <strong>
                  QuickFix<em>.</em>
                </strong>
                <small>DEMO</small>
                <hr />
                <Wrench />
                <h3>{repair}</h3>
                <p>Zürich · 8001</p>
                <div key={step} className="intro" aria-live="polite">
                  {(step === 0
                    ? [
                        tr("Kitchen|Küche|Cuisine|Cucina"),
                        tr(
                          "This week|Diese Woche|Cette semaine|Questa settimana",
                        ),
                      ]
                    : step === 1
                      ? ["A　 ·　 CHF 120", "B　 ·　 CHF 145"]
                      : ["A　 ·　 CHF 120", "✓　 09:00 – 10:00"]
                  ).map((v) => (
                    <div className="line" key={v}>
                      {v}
                    </div>
                  ))}
                </div>
                <button className="btn" onClick={() => preview((step + 1) % 3)}>
                  {actions[step]}
                  {step === 2 ? <Check /> : <ArrowRight />}
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="wrap block split" id="faq">
          <div>
            <small>04 / FAQ</small>
            <h2>
              {tr(
                "Common questions|Häufige Fragen|Questions fréquentes|Domande frequenti",
              )}
              <em>.</em>
            </h2>
          </div>
          {accordion(questions)}
        </section>
        <section id="contact">
          <div className="wrap block split">
            <div>
              <small>05 / {talk}</small>
              <h2>
                {tr(
                  "Let's build together|Gemeinsam entwickeln|Créons ensemble|Creiamo insieme",
                )}
                <em>.</em>
              </h2>
              <a className="link" href={"mailto:" + email}>
                {email}
                <ArrowUpRight />
              </a>
            </div>
            <Inquiry {...{ tr, lang, service, choose }} />
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Logo />
        <p>
          © {new Date().getFullYear()} Ostrotic Technologies
          <br />
          {tr(
            "Independent Swiss technology brand. Legal registration pending.|Unabhängige Schweizer Technologiemarke. Eintragung ausstehend.|Marque technologique suisse indépendante. Enregistrement en attente.|Marchio tecnologico svizzero indipendente. Registrazione in corso.",
          )}
        </p>
        <a href="#top" aria-label="Top">
          <ArrowUp />
        </a>
      </footer>
    </div>
  );
}
function Inquiry({ tr, lang, service, choose }) {
  const [state, set] = useState(""),
    [draft, save] = useState("");
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data._honey || state === "busy") return;
    if (!data.name.trim() || !data.message.trim()) {
      set("invalid");
      return;
    }
    data.service = services[service]?.[0].split("|")[0] || "General inquiry";
    save(
      Object.entries(data)
        .filter(([k]) => k !== "_honey")
        .map(([k, v]) => k + " — " + v)
        .join("\n"),
    );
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
          signal: AbortSignal.timeout(18000),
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
      <div role="status">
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
            set("");
          }}
        >
          {tr("New inquiry|Neue Anfrage|Nouvelle demande|Nuova richiesta")}
        </button>
      </div>
    );
  return (
    <form onSubmit={submit} onChange={() => state !== "busy" && set("")}>
      <fieldset disabled={state === "busy"}>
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
        <label className="wide">
          {tr(
            "Tell us about your project|Ihr Projekt|Votre projet|Il tuo progetto",
          )}{" "}
          *<textarea required name="message" rows="4" maxLength="3000" />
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
        <button className="btn wide">
          {state === "busy"
            ? "…"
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
