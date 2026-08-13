import { ArrowRight, ArrowLeft, Bookmark, ChevronRight, Package, Settings, UserCircle2 } from "lucide-react";

type Props = { navigate: (screen: string) => void };

export default function Profile({ navigate }: Props) {
  const items = [
    { label: 'Order History', icon: Package },
    { label: 'My Listings', icon: Bookmark },
    { label: 'Saved Items', icon: ChevronRight },
    { label: 'Account Settings', icon: Settings },
  ];

  return (
    <div className="h-full w-full bg-background p-3 text-text">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted">
          <UserCircle2 className="h-10 w-10" />
        </div>
        <div>
          <div className="text-lg font-bold text-dark">Jane Doe</div>
          <div className="text-sm text-text-muted">jane@example.com</div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {items.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => navigate('Home')}
            className="flex w-full items-center justify-between rounded-xl border border-border bg-surface px-3 py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-light text-primary">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-dark">{label}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-text-muted" />
          </button>
        ))}
      </div>

      <button className="rounded-full bg-slate-200 p-2 mt-5" onClick={() => navigate('Home')}>
        <ArrowLeft className="h-4 w-4"/>
      </button>

      <div className="mt-auto text-center text-xs text-text-muted">Prototype — navigation only</div>
    </div>
  );
}

