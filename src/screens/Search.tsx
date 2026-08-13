import { ArrowRight, Clock3, Search as SearchIcon, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Tabs from "../components/Tabs";

type Props = { navigate: (screen: string) => void };

export default function Search({ navigate }: Props) {
  const filters = ['Price', 'Category', 'Condition'];
  const recent = ['vintage lamp', 'wireless headphones', 'leather jacket'];
  const results = new Array(6).fill(0).map((_, i) => ({
    id: i,
    title: `Result ${i + 1}`,
    price: `$${(i + 1) * 8}.00`,
  }));

  return (
    <div className="h-full w-full bg-background flex flex-col px-3 pb-20">
      <div className="pt-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2.5">
          <SearchIcon className="h-4 w-4 text-text-muted" />
          <input className="flex-1 bg-transparent text-sm text-dark outline-none placeholder:text-text-muted" placeholder="Search items, categories..." />
          {/* <button type="button" onClick={() => navigate('Home')} className="text-xs text-text-muted">Cancel</button> */}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-dark">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            Filters
          </div>
        </div>

        <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button key={filter} type="button" className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-text-muted">
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-text-muted">
            <Clock3 className="h-3.5 w-3.5" />
            Recent searches
          </div>
          <div className="flex flex-wrap gap-2">
            {recent.map((term) => (
              <button key={term} type="button" className="rounded-full bg-surface-muted px-3 py-1.5 text-sm text-text-muted">
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-dark">Results</h4>
          <button type="button" className="flex items-center gap-1 text-xs text-primary-dark">
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-3 max-h-[320px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {results.map((result) => (
            <ProductCard key={result.id} title={result.title} price={result.price} navigate={navigate} id={String(result.id)} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <Tabs active="Search" navigate={navigate} />
      </div>
    </div>
  );
}

