import NextLink from 'next/link';
import { Link, Stack, Text } from '@gija/ui';

const pages = [
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
];

/* The top of an inner page: the way home, the sibling page, the heading. */
export default function PageHead({
  title,
  lede,
}: {
  title: string;
  lede: string;
}) {
  return (
    <header>
      <Stack
        as="nav"
        direction="row"
        justify="between"
        gap={4}
        wrap
        aria-label="Site"
        className="crumb"
      >
        <Link as={NextLink} href="/" tone="secondary" underline="hover">
          <span aria-hidden="true">← </span>Ignas Ausiejus
        </Link>
        {pages
          .filter((p) => p.label !== title)
          .map((p) => (
            <Link
              key={p.href}
              as={NextLink}
              href={p.href}
              tone="secondary"
              underline="hover"
            >
              {p.label}
              <span aria-hidden="true"> →</span>
            </Link>
          ))}
      </Stack>
      <Stack gap={4}>
        <Text as="h1" variant="heading" data-tokens="--gija-font-size-heading">
          {title}
        </Text>
        <Text
          variant="body-lg"
          tone="secondary"
          className="lede"
          data-tokens="--gija-color-text-secondary --gija-font-size-body-lg"
        >
          {lede}
        </Text>
      </Stack>
    </header>
  );
}
