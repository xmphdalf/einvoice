import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { messages } from '../lib/messages.ts';

export const metadata: Metadata = {
  title: messages.appName,
  description: messages.tagline,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
