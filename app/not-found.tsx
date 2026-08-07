import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-shell">
      <div className="not-found-card">
        <span className="eyebrow">HTTP / 404</span>
        <h1>Wrong branch.</h1>
        <p>This route is not part of the current build.</p>
        <Link className="button button-primary" href="/">Return to portfolio</Link>
      </div>
    </main>
  );
}
