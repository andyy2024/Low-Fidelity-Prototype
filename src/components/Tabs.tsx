import { House, Search, UserCircle2 } from "lucide-react";

type Props = { active?: string; navigate: (screen: string) => void };

export default function Tabs({ active, navigate }: Props) {
  const items = [
    { key: 'Home', label: 'Home', icon: House },
    { key: 'Search', label: 'Search', icon: Search },
    { key: 'Profile', label: 'Account', icon: UserCircle2 },
  ];

  return (
    <nav className="flex w-full justify-around border-t border-border bg-surface py-2 shadow-[0_-2px_12px_rgba(15,23,42,0.04)]">
      {items.map(({ key, label, icon: Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => navigate(key)}
            className="flex flex-col items-center gap-1 text-[11px] font-medium"
          >
            <Icon className={`h-4 w-4 ${isActive ? 'text-primary-dark' : 'text-text-muted'}`} />
            <span className={isActive ? 'text-primary-dark' : 'text-text-muted'}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

