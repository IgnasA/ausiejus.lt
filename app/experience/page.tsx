import type { Metadata } from 'next';
import { Stack, Text } from '@gija/ui';
import Footer from '../components/Footer';
import PageHead from '../components/PageHead';

export const metadata: Metadata = {
  title: 'Experience — Ignas Ausiejus',
  description:
    'Where Ignas Ausiejus has worked: design systems and white-label fintech at Equals and Railsr, and earlier Rocket Software and Zenitech.',
  alternates: { canonical: '/experience' },
  openGraph: {
    title: 'Experience — Ignas Ausiejus',
    description:
      'Design systems and white-label fintech at Equals and Railsr, and earlier Rocket Software and Zenitech.',
    url: '/experience',
    siteName: 'Ignas Ausiejus',
    type: 'website',
    images: ['/og.png'],
  },
};

type Role = {
  title: string;
  years: string;
  body: React.ReactNode;
  stack: string;
};

const roles: Role[] = [
  {
    title: 'Fintech platforms, Railsr → Equals',
    years: '2021–now',
    body: (
      <>
        Embedded finance, before and after a merger. At Railsr I built and
        maintained the customer-facing self-service application business
        customers used to operate regulated card programmes, plus an internal
        financial-data tool; at Equals I build and maintain components across
        the two design systems &mdash; shipped white-label by partner banks
        and fintechs.
      </>
    ),
    stack: 'TypeScript · React · Redux · Node.js · MongoDB · design tokens across two codebases',
  },
  {
    title: 'Zowe monitoring plugin, Rocket Software',
    years: '2020–2021',
    body: (
      <>
        I rewrote a monitoring application plugin for Zowe, the open-source
        framework for IBM z/OS, working against mainframe systems and their
        operational constraints &mdash; and contributed to IBM&rsquo;s Carbon
        Design System along the way.
      </>
    ),
    stack: 'TypeScript · React · Zowe · IBM z/OS · Carbon Design System',
  },
  {
    title: 'Client platforms, Zenitech',
    years: '2018–2020',
    body: (
      <>
        Embedded with enterprise clients to scope and deliver bespoke systems
        end to end: a student assessment platform for the University of
        Cambridge, a search platform for Kobalt Music over a large catalogue
        of rights data, and a cross-platform mobile app for receipt storage
        and warranty tracking.
      </>
    ),
    stack: 'TypeScript · React · Node.js · React Native',
  },
];

export default function Experience() {
  return (
    <main>
      <PageHead
        title="Experience"
        lede="The jobs I’ve had, and the product work I shipped in them."
      />

      <Stack as="ol" divided gap={6} className="exhibits">
        {roles.map((r) => (
          <li key={r.title}>
            <Stack gap={3}>
              <Text as="h2" variant="title">
                {r.title}
              </Text>
              <Text variant="code" tone="secondary">
                {r.years}
              </Text>
              <Text
                tone="secondary"
                className="prose"
                data-tokens="--gija-color-text-secondary"
              >
                {r.body}
              </Text>
              <Text variant="code" tone="secondary">
                {r.stack}
              </Text>
            </Stack>
          </li>
        ))}
      </Stack>

      <Footer />
    </main>
  );
}
