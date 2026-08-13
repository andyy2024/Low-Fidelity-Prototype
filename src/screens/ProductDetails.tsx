import { ArrowLeft, BadgeCheck, CreditCard, ShoppingCart, Star } from "lucide-react";

type Props = { navigate: (screen: string) => void };

export default function ProductDetails({ navigate }: Props) {
  return (
    <div className="h-full w-full bg-background p-3 text-text">
      <button type="button" onClick={() => navigate('Home')} className="mb-3 flex items-center gap-2 text-sm text-text-muted">
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="rounded-2xl border border-border bg-surface p-3 shadow-sm">
        <div className="mb-3 flex h-40 items-center justify-center rounded-xl bg-surface-muted text-text-muted">
          <div className="text-sm font-medium">Product Image</div>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-dark">Sample Product Title</h2>
          <div className="rounded-full bg-primary-light px-2 py-1 text-xs font-semibold text-primary-dark">New</div>
        </div>

        <div className="mt-2 text-2xl font-bold text-primary-dark">$49.99</div>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-muted text-text-muted">
            <BadgeCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-dark">Seller Name</div>
            <div className="flex items-center gap-1 text-xs text-text-muted">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              4.8 • 152 sales
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-text-muted">
          This is a short description of the product to showcase layout. It is intentionally concise for the low-fidelity mockup while still showing the item details clearly.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => navigate('Checkout')} className="flex items-center justify-center gap-2 rounded-xl bg-secondary px-3 py-3 font-semibold text-white">
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>
          <button type="button" onClick={() => navigate('Checkout')} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 font-semibold text-white">
            <CreditCard className="h-4 w-4" />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

