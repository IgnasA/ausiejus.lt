import NextLink from 'next/link';
import { Link, Stack, Text } from '@gija/ui';
import Footer from './components/Footer';
import Rebrand from './components/Rebrand';

/* The landing page stays one centered screen — name, positioning, the
   moment, the field — with two doors: the jobs, and the projects. */

const doors = [
  {
    href: '/experience',
    title: 'Experience',
    items: [
      {
        href: '/experience',
        name: 'Equals',
        line: 'components across two design systems, shipped white-label',
      },
    ],
  },
  {
    href: '/projects',
    title: 'Projects',
    items: [
      {
        href: '/projects#skipday',
        name: 'Skipday',
        line: 'a monday.com app that keeps deadlines on working days',
      },
      {
        href: '/projects#gija',
        name: 'Gija',
        line: 'a design system for AI agents, and what this site is built with',
      },
    ],
  },
];

export default function Home() {
  return (
    <main className="home">
      <header>
        <Stack gap={4}>
          <Text
            as="h1"
            variant="display"
            data-tokens="--gija-color-text-primary --gija-font-size-display"
          >
            Ignas Ausiejus
          </Text>
          <Text variant="body-lg" className="lede">
            Frontend engineer building design systems and white-label products
            &mdash; interfaces other companies ship as their own.
          </Text>
        </Stack>
        <Rebrand />
      </header>

      {doors.map((d) => (
        <Stack as="section" key={d.title} gap={2} className="door">
          <Text as="h2" className="label">
            <Link as={NextLink} href={d.href}>
              {d.title}
              <span aria-hidden="true"> →</span>
            </Link>
          </Text>
          <Stack as="ul" gap={1}>
            {d.items.map((i) => (
              <li key={i.name}>
                <Text
                  tone="secondary"
                  data-tokens="--gija-color-text-secondary"
                >
                  <Link as={NextLink} href={i.href}>
                    {i.name}
                  </Link>{' '}
                  &mdash; {i.line}
                </Text>
              </li>
            ))}
          </Stack>
        </Stack>
      ))}

      <Footer />
    </main>
  );
}
