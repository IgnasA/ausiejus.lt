import { Link, Stack, Text } from '@gija/ui';
import TokenInspector from './TokenInspector';

export default function Footer() {
  return (
    <footer data-tokens="--gija-color-text-secondary">
      <Text as="span" tone="secondary">
        <Stack as="span" direction="row" gap={4} align="baseline" wrap>
          <Link href="mailto:ausiejus.ignas@gmail.com">Email</Link>
          <Link href="https://github.com/IgnasA">GitHub</Link>
          <Link href="https://www.linkedin.com/in/ignasausiejus">LinkedIn</Link>
          <Link href="/cv.pdf">CV</Link>
          <TokenInspector />
        </Stack>
      </Text>
    </footer>
  );
}
