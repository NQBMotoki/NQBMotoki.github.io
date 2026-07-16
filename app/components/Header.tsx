import Link from "next/link";
import { alternateLocale, copy, type Locale, type ProjectSlug } from "../content";

type HeaderProps = {
  locale: Locale;
  projectSlug?: ProjectSlug;
};

export function Header({ locale, projectSlug }: HeaderProps) {
  const t = copy[locale];
  const otherLocale = alternateLocale(locale);
  const languageHref = projectSlug
    ? `/${otherLocale}/projects/${projectSlug}/`
    : `/${otherLocale}/`;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href={`/${locale}/`} aria-label="NQBMotoki home">
          <span className="wordmark-dot" aria-hidden="true" />
          NQBMotoki
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href={`/${locale}/#work`}>{t.nav.work}</Link>
          <Link href={`/${locale}/#capabilities`}>{t.nav.capabilities}</Link>
          <Link href={`/${locale}/#contact`}>{t.nav.contact}</Link>
        </nav>
        <Link className="language-switch" href={languageHref} hrefLang={otherLocale === "en" ? "en" : "zh-CN"}>
          <span aria-hidden="true">A/文</span>
          {t.languageLabel}
        </Link>
      </div>
    </header>
  );
}
