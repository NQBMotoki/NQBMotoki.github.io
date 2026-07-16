import { copy, profile, type Locale } from "../content";

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <footer className="site-footer">
      <p>{t.footer}</p>
      <div className="footer-links">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
    </footer>
  );
}
