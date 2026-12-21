import { messages } from '../lib/messages.ts';

export default function HomePage() {
  return (
    <main>
      <h1>{messages.appName}</h1>
      <p>{messages.tagline}</p>
      <p>{messages.notice}</p>
    </main>
  );
}
