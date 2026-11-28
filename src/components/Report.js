import React, {useState} from "react";
import {
  capabilities,
  correspondence,
  education,
  experience,
  highlights,
  letter,
  profile,
  projects
} from "../portfolio";
import {Counter, Lines, Reveal} from "./Motion";
import {Bars, Timeline} from "./Charts";
import {durationLabel, fmtYM, monthsBetween, parseYM} from "../lib/dates";

const NOW = new Date();
const thisMonth = new Date(NOW.getFullYear(), NOW.getMonth(), 1);

const jobs = experience.map(e => {
  const start = parseYM(e.start);
  const end = e.end ? parseYM(e.end) : thisMonth;
  return {...e, startD: start, endD: end, months: monthsBetween(start, end)};
});

const schools = education.map(s => {
  const approx = !s.start;
  const start = approx ? new Date(s.year, 0, 1) : parseYM(s.start);
  const end = approx ? new Date(s.year + 1, 0, 1) : parseYM(s.end);
  return {...s, startD: start, endD: end, approx};
});

const firstStart = jobs.reduce(
  (min, j) => (j.startD < min ? j.startD : min),
  jobs[0].startD
);
const yearsInData = Math.floor(monthsBetween(firstStart, thisMonth) / 12);

const period = (start, end, current) =>
  `${fmtYM(start)} – ${current ? "Present" : fmtYM(end)}`;

function Figure({n, title, note, children}) {
  return (
    <Reveal as="figure" variant="fig" className="fig">
      <figcaption className="fig-cap">
        <span className="label accent">Fig. {n}</span>
        <span className="fig-title">{title}</span>
      </figcaption>
      {children}
      {note && <p className="fig-note label">{note}</p>}
    </Reveal>
  );
}

function Head({n, title, children}) {
  return (
    <header className="sec-head">
      <Reveal variant="rule" className="rule" />
      <div className="sec-head-row">
        <span className="label sec-n">{n}</span>
        <Reveal as="h2" variant="lines" delay={120}>
          <Lines text={title} />
        </Reveal>
        {children && (
          <Reveal as="p" delay={260} className="sec-kicker">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  );
}

export function Cover({sections}) {
  const rows = [
    ...jobs.map(j => ({
      key: j.role + j.start,
      label: j.role,
      sub: `${j.short} · ${period(j.startD, j.endD, !j.end)}`,
      start: j.startD,
      end: j.end ? j.endD : NOW,
      kind: "work",
      current: !j.end
    })),
    ...schools.map(s => ({
      key: s.title,
      label: s.title.replace("Postgraduate Diploma", "PG Diploma"),
      sub: `${s.short} · ${
        s.approx ? `Completed ${s.year}` : period(s.startD, s.endD, false)
      }`,
      start: s.startD,
      end: s.endD,
      kind: "study",
      approx: s.approx
    }))
  ].sort((a, b) => a.start - b.start);

  return (
    <section id="cover" className="cover page">
      <div className="cover-top label">
        <span>Career Report</span>
        <span>Edition {NOW.getFullYear()}</span>
        <span>{profile.role}</span>
      </div>
      <div className="cover-grid">
        <Reveal as="h1" variant="lines" className="cover-name" delay={150}>
          <Lines text={profile.name} />
        </Reveal>
        <div className="cover-main">
          <Reveal as="p" className="standfirst" delay={450}>
            {profile.standfirst}
          </Reveal>
          <Reveal className="cover-actions" delay={600}>
            <a className="btn" href="#correspondence">
              Get in touch <span aria-hidden="true">→</span>
            </a>
            {profile.resumeLink && (
              <a
                className="link"
                href={profile.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé, PDF <span aria-hidden="true">↗</span>
              </a>
            )}
          </Reveal>
        </div>
        <Reveal as="nav" className="toc" delay={350} aria-label="Contents">
          <h2 className="label">Contents</h2>
          <ol>
            {sections.map(s => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="toc-t">{s.label}</span>
                  <span className="toc-dots" aria-hidden="true" />
                  <span className="toc-n label">{s.n}</span>
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <Figure
        n={1}
        title={`Career timeline, ${rows[0].start.getFullYear()} to today`}
        note="Solid bars: work. Hatched bars: study. A dotted outline means only the completion year is known. Source: résumé and LinkedIn."
      >
        <Timeline rows={rows} now={NOW} />
      </Figure>
    </section>
  );
}

export function Highlights({n}) {
  return (
    <section id="highlights" className="page section">
      <Head n={n} title="Highlights" />
      <div className="figures">
        {highlights.map((h, i) => (
          <Reveal className="figure" key={h.label} delay={i * 120}>
            <span className="figure-num">
              {h.kind === "years" ? (
                <Counter value={yearsInData} suffix="+" />
              ) : (
                <Counter value={h.value} suffix={h.suffix} />
              )}
              <a
                className="fn"
                href={`#fn-${i + 1}`}
                aria-label={`Note ${i + 1}`}
              >
                {i + 1}
              </a>
            </span>
            <span className="figure-label">{h.label}</span>
          </Reveal>
        ))}
      </div>
      <ol className="footnotes">
        {highlights.map((h, i) => (
          <li id={`fn-${i + 1}`} key={h.label}>
            {h.note}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Letter({n}) {
  return (
    <section id="letter" className="page section">
      <Head n={n} title="A note from the analyst" />
      <div className="letter">
        {letter.map((p, i) => (
          <Reveal
            as="p"
            key={i}
            delay={i * 90}
            className={i === 0 ? "lede" : ""}
          >
            {p}
          </Reveal>
        ))}
        <Reveal as="p" className="signoff" delay={300}>
          <span className="sig">{profile.name}</span>
          <span className="label">{profile.role}</span>
        </Reveal>
      </div>
    </section>
  );
}

export function Operations({n}) {
  const maxMonths = Math.max(...jobs.map(j => j.months), 1);
  return (
    <section id="operations" className="page section">
      <Head n={n} title="Operating review">
        Roles in reverse order, with tenure drawn to scale.
      </Head>
      <ol className="ledger">
        {jobs.map((j, i) => (
          <Reveal
            as="li"
            className="ledger-row"
            key={j.role + j.start}
            delay={i * 90}
          >
            <div className="lg-when label">
              <span>{period(j.startD, j.endD, !j.end)}</span>
              <span
                className="tenure"
                style={{"--w": j.months / maxMonths}}
                aria-hidden="true"
              >
                <i />
              </span>
              <span className="dur">{durationLabel(j.months)}</span>
            </div>
            <div className="lg-what">
              <h3>{j.role}</h3>
              <span className="lg-org">{j.company}</span>
            </div>
            <div className="lg-detail">
              <p>{j.summary}</p>
              {j.points.length > 0 && (
                <ul>
                  {j.points.map(p => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Capabilities({n}) {
  return (
    <section id="capabilities" className="page section">
      <Head n={n} title="Capabilities" />
      <div className="cap-grid">
        <Figure
          n={2}
          title="Proficiency by discipline, self-assessed, %"
          note="Self-assessment on a 0 to 100 scale."
        >
          <Bars items={capabilities.proficiency} />
        </Figure>
        <div className="instruments">
          <h3 className="label">Instruments</h3>
          <dl>
            {capabilities.instruments.map((g, i) => (
              <Reveal className="inst" key={g.group} delay={i * 80}>
                <dt>{g.group}</dt>
                {g.items.map(it => (
                  <dd key={it}>{it}</dd>
                ))}
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Qualifications({n}) {
  return (
    <section id="qualifications" className="page section">
      <Head n={n} title="Qualifications" />
      <ol className="ledger">
        {schools.map((s, i) => (
          <Reveal as="li" className="ledger-row" key={s.title} delay={i * 90}>
            <div className="lg-when label">
              <span>
                {s.approx
                  ? `Completed ${s.year}`
                  : period(s.startD, s.endD, false)}
              </span>
            </div>
            <div className="lg-what">
              <h3>{s.title}</h3>
              <span className="lg-org">{s.school}</span>
            </div>
            <div className="lg-detail lg-with-logo">
              <p>{s.note}</p>
              {s.logo && (
                <img className="crest" src={s.logo} alt="" loading="lazy" />
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Projects({n}) {
  if (!projects.length) return null;
  return (
    <section id="projects" className="page section">
      <Head n={n} title="Projects">
        Machine learning and AI work, most recent first, with source code.
      </Head>
      <ol className="ledger">
        {projects.map((p, i) => (
          <Reveal as="li" className="ledger-row" key={p.name} delay={i * 90}>
            <div className="lg-when label">
              <span>{p.year}</span>
              {p.context && <span className="dur">{p.context}</span>}
            </div>
            <div className="lg-what">
              <h3>
                {p.url ? (
                  <a
                    className="link"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.name} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  p.name
                )}
              </h3>
              {p.tags && <span className="lg-org">{p.tags.join(" · ")}</span>}
            </div>
            <div className="lg-detail">
              <p>{p.summary}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Correspondence({n}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="correspondence" className="page section">
      <Head n={n} title="Correspondence" />
      <div className="corr">
        <Reveal as="p" className="corr-lead" variant="lines">
          <Lines text={correspondence.lead} />
        </Reveal>
        <dl className="corr-list">
          <Reveal className="corr-row" delay={100}>
            <dt className="label">Email</dt>
            <dd>
              <a className="link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                type="button"
                className={`copy label${copied ? " is-done" : ""}`}
                aria-label={
                  copied ? "Email address copied" : "Copy email address"
                }
                onClick={copy}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </dd>
          </Reveal>
          <Reveal className="corr-row" delay={180}>
            <dt className="label">Telephone</dt>
            <dd>
              <a
                className="link"
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              >
                {profile.phone}
              </a>
            </dd>
          </Reveal>
          {profile.links.map((l, i) => (
            <Reveal className="corr-row" key={l.url} delay={260 + i * 80}>
              <dt className="label">{l.label}</dt>
              <dd>
                <a
                  className="link"
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.url.replace(/^https?:\/\//, "")}{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Colophon() {
  return (
    <footer className="page colophon label">
      <span>
        © {NOW.getFullYear()} {profile.name}
      </span>
      <span>Set in Newsreader and IBM Plex Mono</span>
      <a className="link" href="#cover">
        Back to cover <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
