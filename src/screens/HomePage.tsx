import { Bell, BookOpen, Gamepad2, Home as HomeIcon, Laptop, ShoppingCart, Sparkles } from "lucide-react";
import Tabs from "../components/Tabs";
import ProductCard from "../components/ProductCard";

type Props = { navigate: (screen: string) => void };

export default function HomePage({ navigate }: Props) {
  const items = new Array(6).fill(0).map((_, i) => ({
    id: i,
    title: `Featured item ${i + 1}`,
    price: `$${(i + 1) * 12}.00`,
  }));

  const categories = [
    { name: 'Tech', icon: Laptop },
    { name: 'Home', icon: HomeIcon },
    { name: 'Gaming', icon: Gamepad2 },
    { name: 'Books', icon: BookOpen },
  ];

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <header className="flex items-center justify-between px-3 pb-2 pt-4">
        <div>
          <h2 className="text-lg font-bold text-dark">MarketMock</h2>
          <p className="text-[11px] text-text-muted">Fresh finds nearby</p>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-muted text-text-muted">
            <Bell className="h-4 w-4" />
          </button>
          <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-muted text-text-muted">
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="px-3 pb-20">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-dark">
            <Sparkles className="h-4 w-4 text-primary" />
            Featured
          </div>
          <button type="button" onClick={() => navigate('Search')} className="text-xs text-primary-dark">See all</button>
        </div>

        <div className="mb-4 h-24 rounded-2xl bg-primary-light px-4 py-3 text-dark">
          <div className="flex h-full items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary-dark">New</div>
              <div className="mt-1 text-lg font-bold">Spring picks</div>
            </div>
            <div className="rounded-full bg-surface px-2 py-1 text-xs font-medium text-primary-dark">Trending</div>
          </div>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {categories.map(({ name, icon: Icon}) => (
            <button key={name} type="button" className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm text-text-muted">
              <Icon className="h-4 w-4 text-primary" />
              {name}
            </button>
          ))}
        </div>

        <h3 className="mb-2 text-sm font-semibold text-dark">Popular right now</h3>
        <div className="grid max-h-[320px] grid-cols-2 gap-3 overflow-y-auto pb-2 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <ProductCard key={item.id} title={item.title} price={item.price} navigate={navigate} id={String(item.id)} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <Tabs active="Home" navigate={navigate} />
      </div>
    </div>
  );
}

