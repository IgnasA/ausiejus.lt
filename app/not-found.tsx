import type { Metadata } from 'next';
import NextLink from 'next/link';
import { Link, Stack, Text } from '@gija/ui';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Page not found — Ignas Ausiejus',
  description: 'There is no page at this address.',
};

export default function NotFound() {
  return (
    <main className="home">
      <Stack as="header" gap={4}>
        <Text as="h1" variant="heading">
          Page not found
        </Text>
        <Text variant="body-lg" tone="secondary" className="lede">
          There&rsquo;s nothing at this address. It may have moved, or the link
          may be mistyped.
        </Text>
      </Stack>

      <nav className="door" aria-label="Site">
        <Text className="label">
          <Link as={NextLink} href="/">
            <span aria-hidden="true">← </span>Home
          </Link>
        </Text>
      </nav>

      <Footer />
    </main>
  );
}
