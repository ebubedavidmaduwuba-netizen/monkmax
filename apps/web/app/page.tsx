import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
export default function Home() {
  return <main className="mx-auto max-w-4xl p-8 text-center">
    <p className="inline-flex rounded-full border border-[var(--border-hi)] px-4 py-1 text-xs">LIVE 1V1 MOG ARENA</p>
    <h1 className="mt-6 text-7xl tracking-[0.14em]">MONKMAX</h1>
    <p className="mt-3 text-sm text-[var(--text-2)]">2,847 ONLINE</p>
    <Card><h2 className="text-3xl">ENTER THE ARENA</h2><div className="mt-4"><Button>START CAMERA CHECK →</Button></div></Card>
  </main>;
}
