import { ArrowRight, LogIn, ShoppingBag, UserPlus } from "lucide-react";

type Props = { navigate: (screen: string) => void };

export default function Login({ navigate }: Props) {
  return (
    <div className="h-full w-full bg-background p-4 flex flex-col text-text">
      <header className="mb-6 pt-2">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-dark">MarketMock</h1>
        <p className="text-sm text-text-muted">Buy and sell anything you love.</p>
      </header>

      <main className="flex flex-1 flex-col justify-center gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-muted">Email or Username</label>
          <input className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-dark outline-none" placeholder="you@example.com" />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-muted">Password</label>
          <input type="password" className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-dark outline-none" placeholder="••••••••" />
        </div>

        <button onClick={() => navigate('Home')} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-white shadow-sm">
          <LogIn className="h-4 w-4" />
          Log In
        </button>

        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
          <button onClick={() => navigate('Home')} className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface py-2.5 text-text-muted">
            <ArrowRight className="h-4 w-4" />
            Guest
          </button>
          <button onClick={() => navigate('Profile')} className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface py-2.5 text-text-muted">
            <UserPlus className="h-4 w-4" />
            Sign Up
          </button>
        </div>
      </main>

      <footer className="mt-4 text-center text-xs text-text-muted">Low-fidelity prototype • navigation only</footer>
    </div>
  );
}

