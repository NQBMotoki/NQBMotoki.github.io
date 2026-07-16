import Link from "next/link";

export default function Home() {
  return (
    <main className="redirect-page">
      <p className="eyebrow">NQBMotoki’s Portfolio</p>
      <h1>Localization Engineering &amp; Tooling</h1>
      <p>Continue to the English portfolio.</p>
      <Link className="button button-primary" href="/en/">Enter portfolio →</Link>
      <script dangerouslySetInnerHTML={{ __html: "window.location.replace('/en/');" }} />
    </main>
  );
}
