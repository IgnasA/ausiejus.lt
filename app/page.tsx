import Link from 'next/link';
import Footer from './components/Footer';
import Rebrand from './components/Rebrand';

/* The landing page stays one centered screen — name, positioning, the
   moment, the field — but the skim gets three proofs before the door. */

const highlights = [
  {
    href: '/projects#work',
    name: 'Equals',
    line: 'components across two design systems, shipped white-label',
  },
  {
    href: '/projects#skipday',
    name: 'Skipday',
    line: 'a monday.com app that keeps deadlines on working days',
  },
  {
    href: '/projects#gija',
    name: 'Gija',
    line: 'a design system built, and measured, for AI agents',
  },
];

export default function Home() {
  return (
    <main className="home" data-tokens="--bg --measure --size-body">
      <header>
        <h1 data-tokens="--ink --size-display">Ignas Ausiejus</h1>
        <p className="positioning">
          Frontend engineer building design systems and white-label products —
          interfaces other companies ship as their own.
        </p>
        <Rebrand />
      </header>

      <nav className="work-link" aria-label="Projects">
        <ul className="highlights" data-tokens="--muted">
          {highlights.map((h) => (
            <li key={h.name}>
              <Link href={h.href}>{h.name}</Link> &mdash; {h.line}
            </li>
          ))}
        </ul>
        <Link className="door" href="/projects">
          All projects<span aria-hidden="true"> →</span>
        </Link>
      </nav>

      <Footer />
    </main>
  );
}
