import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Page not found — Ignas Ausiejus',
  description: 'There is no page at this address.',
};

export default function NotFound() {
  return (
    <main className="home" data-tokens="--bg --measure --size-body">
      <header className="page-head">
        <h1 data-tokens="--ink --size-display">Page not found</h1>
        <p className="lede" data-tokens="--muted">
          There&rsquo;s nothing at this address. It may have moved, or the link
          may be mistyped.
        </p>
      </header>

      <nav className="work-link" aria-label="Site">
        <Link className="door" href="/">
          <span aria-hidden="true">← </span>Home
        </Link>
      </nav>

      <Footer />
    </main>
  );
}
