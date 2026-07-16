/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { copy, profile, projectSlugs, type Locale } from "../content";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <div className="site-frame" lang={locale === "en" ? "en" : "zh-CN"}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header locale={locale} />
      <main id="main">
        <section className="hero section-shell">
          <div className="hero-copy reveal reveal-1">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>
              {t.hero.titleLead}
              <span>{t.hero.titleAccent}</span>
            </h1>
            <p className="hero-intro">{t.hero.intro}</p>
            <p className="hero-detail">{t.hero.detail}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">{t.hero.primaryCta}<span aria-hidden="true">↓</span></a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>{t.hero.secondaryCta}<span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="hero-profile reveal reveal-2" aria-label="Profile">
            <div className="profile-image-wrap">
              <img src={profile.avatar} alt="NQBMotoki’s GitHub avatar" width="240" height="240" />
              <span className="profile-orbit" aria-hidden="true">EN · 中 · FR · 日</span>
            </div>
            <div>
              <p className="profile-name">{profile.name}</p>
              <p className="availability"><span aria-hidden="true" />{t.hero.availability}</p>
            </div>
          </aside>
          <div className="hero-grid" aria-hidden="true" />
        </section>

        <section className="stats-strip section-shell" aria-label="Portfolio highlights">
          {t.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong><span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-heading">
            <p className="eyebrow">{t.work.eyebrow}</p>
            <h2>{t.work.title}</h2>
            <p>{t.work.intro}</p>
          </div>
          <div className="project-list">
            {projectSlugs.map((slug, index) => {
              const project = t.projects[slug];
              return (
                <article className="project-card" key={slug}>
                  <Link className="project-visual" href={`/${locale}/projects/${slug}/`} aria-label={`${t.work.caseStudy}: ${project.title}`}>
                    <img src={project.cover} alt="" />
                    <span className="project-number">0{index + 1}</span>
                    <span className="visual-link">{t.work.caseStudy} ↗</span>
                  </Link>
                  <div className="project-content">
                    <p className="project-kicker">{project.kicker} · {project.period}</p>
                    <h3><Link href={`/${locale}/projects/${slug}/`}>{project.title}</Link></h3>
                    <p className="project-summary">{project.summary}</p>
                    <div className="metrics-row">
                      {project.metrics.map((metric) => <span key={metric}>{metric}</span>)}
                    </div>
                    <div className="tag-row">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <div className="project-links">
                      <Link href={`/${locale}/projects/${slug}/`}>{t.work.caseStudy} <span aria-hidden="true">→</span></Link>
                      <a href={project.sourceUrl} target="_blank" rel="noreferrer">{t.work.viewSource} ↗</a>
                      {"releaseUrl" in project && <a href={project.releaseUrl} target="_blank" rel="noreferrer">{t.work.download} ↗</a>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="capabilities-section section-shell" id="capabilities">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">{t.capabilities.eyebrow}</p><h2>{t.capabilities.title}</h2></div>
          </div>
          <div className="capability-grid">
            {t.capabilities.items.map((item) => (
              <article className="capability-card" key={item.number}>
                <span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div>
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
          </div>
          <a className="contact-link" href={`mailto:${profile.email}`}>{t.contact.cta}<span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
