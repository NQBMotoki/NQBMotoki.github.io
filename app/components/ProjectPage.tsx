/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { copy, profile, type Locale, type ProjectSlug } from "../content";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function ProjectPage({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const t = copy[locale];
  const project = t.projects[slug];

  return (
    <div className="site-frame" lang={locale === "en" ? "en" : "zh-CN"}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header locale={locale} projectSlug={slug} />
      <main id="main" className="case-study">
        <section className="case-hero section-shell">
          <Link className="back-link" href={`/${locale}/#work`}>← {t.nav.work}</Link>
          <p className="eyebrow">{project.kicker}</p>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
          <div className="case-meta">
            <div><span>{locale === "en" ? "Role" : "职责"}</span><strong>{project.role}</strong></div>
            <div><span>{locale === "en" ? "Timeline" : "时间"}</span><strong>{project.period}</strong></div>
          </div>
          <div className="case-actions">
            <a className="button button-primary" href={project.sourceUrl} target="_blank" rel="noreferrer">{t.work.viewSource} ↗</a>
            {"releaseUrl" in project && <a className="button button-quiet" href={project.releaseUrl} target="_blank" rel="noreferrer">{t.work.download} ↗</a>}
          </div>
        </section>

        <div className="case-cover section-shell">
          <img src={project.cover} alt={project.imageCaptions[0]} />
        </div>

        <section className="case-metrics section-shell" aria-label="Project metrics">
          {project.metrics.map((metric, index) => <div key={metric}><span>0{index + 1}</span><strong>{metric}</strong></div>)}
        </section>

        <section className="case-story section-shell">
          <article>
            <p className="eyebrow">01</p><h2>{project.challengeTitle}</h2><p>{project.challenge}</p>
          </article>
          <article>
            <p className="eyebrow">02</p><h2>{project.contributionTitle}</h2>
            <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article>
            <p className="eyebrow">03</p><h2>{project.outcomeTitle}</h2><p>{project.outcome}</p>
          </article>
        </section>

        <section className="gallery-section section-shell">
          <div className="section-heading"><p className="eyebrow">Gallery</p><h2>{project.galleryTitle}</h2></div>
          <div className="gallery-grid">
            {project.images.map((image, index) => (
              <figure key={image} className={index === 2 ? "gallery-wide" : ""}>
                <img src={image} alt={project.imageCaptions[index]} loading={index ? "lazy" : "eager"} />
                <figcaption><span>0{index + 1}</span>{project.imageCaptions[index]}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="next-section section-shell">
          <p>{locale === "en" ? "Next project" : "下一个项目"}</p>
          <Link href={`/${locale}/projects/${slug === "catburglar" ? "l10n-autotrans" : "catburglar"}/`}>
            {t.projects[slug === "catburglar" ? "l10n-autotrans" : "catburglar"].title}<span aria-hidden="true">→</span>
          </Link>
          <a href={`mailto:${profile.email}`}>{t.contact.cta} ↗</a>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
