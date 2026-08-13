import { ImageIcon } from "lucide-react";

type Props = { title: string; price: string; navigate?: (screen: string, id?: string) => void; id?: string };

export default function ProductCard({ title, price, navigate, id }: Props) {
  return (
    <button
      type="button"
      onClick={() => navigate && navigate('ProductDetails', id)}
      className="w-full rounded-xl border border-border bg-surface p-2 text-left shadow-sm"
    >
      <div className="mb-2 flex h-28 items-center justify-center rounded-lg bg-surface-muted text-text-muted">
        <ImageIcon className="h-6 w-6" />
      </div>
      <div className="text-sm font-semibold text-dark">{title}</div>
      <div className="mt-1 text-sm text-text-muted">{price}</div>
    </button>
  );
}

