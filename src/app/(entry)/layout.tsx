import type { ReactNode } from 'react';
import '../styles.css';

export default function EntryLayout({ children }: { children: ReactNode }) {
  return <html lang="az"><body>{children}</body></html>;
}
