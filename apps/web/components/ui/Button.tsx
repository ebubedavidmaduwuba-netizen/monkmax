import { ReactNode } from 'react';
export function Button({ children, variant='primary' }: { children: ReactNode; variant?: 'primary'|'outline' }) {
  const cls = variant==='primary' ? 'bg-[var(--green-hi)] text-black' : 'border border-[var(--border-hi)] text-[var(--text-2)]';
  return <button className={`rounded-full px-5 py-2 text-xs tracking-[0.12em] ${cls}`}>{children}</button>;
}
