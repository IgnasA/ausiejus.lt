import type { Metadata } from 'next';
import { Badge, Figure, Link, Stack, Text } from '@gija/ui';
import Footer from '../components/Footer';
import PageHead from '../components/PageHead';

export const metadata: Metadata = {
  title: 'Projects — Ignas Ausiejus',
  description:
    'Things Ignas Ausiejus designs, builds and runs: Skipday, Gija, Trailhead, Statement X-Ray, Buvau, Reels & Shorts Blocker, Snapback and Cockpit.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects — Ignas Ausiejus',
    description:
      'Apps, tools and a design system, designed, built and run by Ignas Ausiejus.',
    url: '/projects',
    siteName: 'Ignas Ausiejus',
    type: 'website',
    images: ['/og.png'],
  },
};

type Build = {
  /** Anchor the home page links to. */
  id?: string;
  name: string;
  site?: string;
  source?: string;
  /** What a visitor can do with it today; unreleased builds have none. */
  status?: string[];
  body: React.ReactNode;
  shot?: { src: string; width: number; height: number; alt: string };
  stack: string;
};

const builds: Build[] = [
  {
    id: 'skipday',
    name: 'Skipday',
    site: 'https://skipday.ausiejus.lt',
    status: ['Live', 'In marketplace review'],
    body: (
      <>
        monday.com lets deadlines land on Saturdays and public holidays.
        Skipday moves them to working days, automatically or in one click for
        the whole board, with holidays for over 100 countries and each
        team&rsquo;s own days off. Ask for a change in plain words and Claude
        picks the dates to move; nothing is written until you apply it.
      </>
    ),
    shot: {
      src: '/shots/skipday.webp',
      width: 976,
      height: 310,
      alt: 'Skipday\u2019s board view: two dates that fall on a weekend, where each would move, and a Fix all button.',
    },
    stack: 'TypeScript · React · Node.js · monday code · Claude API',
  },
  {
    id: 'gija',
    name: 'Gija',
    source: 'https://github.com/IgnasA/gija',
    status: ['Open source'],
    body: (
      <>
        A general-purpose design system, built for AI agents as much as people
        &mdash; and for measuring whether they use it well. Its 23 themeable
        React components cover forms, navigation, data and feedback. An MCP
        server serves docs generated from the component types and checks
        agents&rsquo; code; an eval harness scores the screens they build. In
        the first run, agents without the docs passed 0% of the time. In the
        latest, with them, all 72 samples passed, from invoice lists to
        checkout. The results are in the README, and this site is built with it.
      </>
    ),
    shot: {
      src: '/shots/gija.webp',
      width: 1280,
      height: 668,
      alt: 'A workspace settings screen built with Gija: a members table in tabs, a switch, a dropdown, radio buttons, a success message and a progress bar.',
    },
    stack: 'TypeScript · React · DTCG design tokens · MCP · Claude API evals · Playwright',
  },
  {
    name: 'Trailhead',
    site: 'https://trailhead.ausiejus.lt',
    source: 'https://github.com/IgnasA/trailhead',
    status: ['Live'],
    body: (
      <>
        My flight history, rebuilt from my inbox. I built the whole thing: a
        Gmail extraction pipeline, a map of every route flown, and a
        scroll-told reveal of the years in the air.
      </>
    ),
    stack: 'TypeScript · Next.js · MapLibre GL · Postgres · Gmail + Claude extraction',
  },
  {
    name: 'Statement X-Ray',
    site: 'https://xray.ausiejus.lt',
    source: 'https://github.com/IgnasA/statement-xray',
    status: ['Live'],
    body: (
      <>
        Etsy hands sellers their monthly statements as CSV files, not
        answers. This one-page tool reads them in the browser &mdash; nothing
        is uploaded &mdash; says in one sentence what Etsy deducted, then
        breaks it down by fee. The full report unlocks with a Gumroad license
        key; there is no server.
      </>
    ),
    stack:
      'HTML · CSS · JavaScript, one file · client-side CSV parsing · Gumroad license API · GitHub Pages',
  },
  {
    name: 'Buvau',
    site: 'https://buvau.ausiejus.lt',
    source: 'https://github.com/IgnasA/buvau',
    status: ['Live'],
    body: (
      <>
        A hand-drawn world map that is actually generated: real Natural Earth
        geography, aggressively simplified, wobbled by a seeded hand &mdash;
        redrawn on every visit. One data file lights the visited countries;
        swap it and the map is yours.
      </>
    ),
    stack: 'TypeScript · Vite · Canvas · a Natural Earth + d3-geo generator',
  },
  {
    name: 'Reels & Shorts Blocker',
    source: 'https://github.com/IgnasA/reels-shorts-blocker',
    status: ['In Chrome Web Store review'],
    body: (
      <>
        A Chrome extension that takes Shorts out of YouTube and Reels out of
        Facebook and Instagram: shelves, tabs and sidebar entries hidden,
        single Shorts and reels opened as normal videos, each rule switchable
        from the toolbar. It collects no data.
      </>
    ),
    stack: 'JavaScript · Chrome Manifest V3 · content scripts · MutationObserver · chrome.storage',
  },
  {
    name: 'Snapback',
    body: (
      <>
        Webflow&rsquo;s CMS has no undo: one bad edit and client content is
        gone. I&rsquo;m building a marketplace app for agencies that snapshots
        Collections, diffs them word by word, and restores in place &mdash;
        read-only by default, with write access as a separate, explicit grant.
      </>
    ),
    stack: 'TypeScript · Next.js · Postgres · Webflow Data API · Stripe',
  },
  {
    name: 'Cockpit',
    body: (
      <>
        A private cockpit for running well-known spot trading strategies as
        configurable templates: backtested and paper-traded first, promotable
        to real funds only by hand, under hard caps with a kill switch. Each
        running strategy is its own Fly machine, conducted from the browser.
      </>
    ),
    stack: 'TypeScript · Next.js · Python · Freqtrade · Fly Machines API',
  },
];

export default function Projects() {
  return (
    <main>
      <PageHead
        title="Projects"
        lede="Things I design, build and run myself, outside my day job."
      />

      <Stack as="ol" divided gap={6} className="exhibits">
        {builds.map((b) => (
          <li key={b.name} id={b.id}>
            <Stack gap={3}>
              <Text as="h2" variant="title">
                {b.site ? (
                  <Link href={b.site} tone="primary" external>
                    {b.name}
                  </Link>
                ) : (
                  b.name
                )}
              </Text>
              {b.status && (
                <Stack direction="row" gap={2} wrap>
                  {b.status.map((s) => (
                    <Badge key={s} tone={s === 'Live' ? 'success' : 'neutral'}>
                      {s}
                    </Badge>
                  ))}
                </Stack>
              )}
              <Text
                tone="secondary"
                className="prose"
                data-tokens="--gija-color-text-secondary"
              >
                {b.body}
              </Text>
              {b.shot && <Figure {...b.shot} />}
              {(b.site || b.source) && (
                <Text as="span" className="links">
                  <Stack as="span" direction="row" gap={4}>
                    {b.site && (
                      <Link
                        href={b.site}
                        external
                        aria-label={`Visit ${b.name}`}
                      >
                        Visit
                      </Link>
                    )}
                    {b.source && (
                      <Link
                        href={b.source}
                        external
                        aria-label={`Source code for ${b.name}`}
                      >
                        Source
                      </Link>
                    )}
                  </Stack>
                </Text>
              )}
              <Text variant="code" tone="secondary">
                {b.stack}
              </Text>
            </Stack>
          </li>
        ))}
      </Stack>

      <Footer />
    </main>
  );
}
