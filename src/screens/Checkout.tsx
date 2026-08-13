import { ArrowLeft, CreditCard, MapPin, Package, ShieldCheck } from "lucide-react";

type Props = { navigate: (screen: string) => void };

export default function Checkout({ navigate }: Props) {
  return (
    <div className="h-full w-full bg-background p-3 text-text">
      <button type="button" onClick={() => navigate('Home')} className="mb-2 flex items-center gap-2 text-sm text-text-muted">
        <ArrowLeft className="h-4 w-4" />
        Continue shopping
      </button>

      <div className="flex-1 overflow-auto pb-3">
        <h3 className="text-lg font-bold text-dark">Order Summary</h3>

        <div className="mt-3 rounded-xl border border-border bg-surface p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-muted text-text-muted">
              <Package className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-dark">Sample Product</div>
              <div className="text-xs text-text-muted">Quantity: 1</div>
            </div>
            <div className="text-sm font-bold text-dark">$49.99</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-dark">
            <MapPin className="h-4 w-4 text-primary" />
            Shipping address
          </div>
          <div className="space-y-2">
            <input className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-dark outline-none" placeholder="Full name" />
            <input className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-dark outline-none" placeholder="Street address" />
            <input className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-dark outline-none" placeholder="City, State, ZIP" />
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-dark">
            <CreditCard className="h-4 w-4 text-primary" />
            Payment method
          </div>
          <select className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-dark outline-none">
            <option>Visa •••• 4242</option>
            <option>Mastercard •••• 1234</option>
            <option>PayPal</option>
          </select>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-surface p-3">
          <div className="flex justify-between text-sm text-text-muted">
            <span>Subtotal</span>
            <span>$49.99</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-text-muted">
            <span>Shipping</span>
            <span>$5.00</span>
          </div>
          <div className="mt-3 flex justify-between border-t border-border pt-2 text-base font-bold text-dark">
            <span>Total</span>
            <span>$54.99</span>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-success/20 bg-success/10 px-3 py-2 text-xs text-success">
        <ShieldCheck className="h-4 w-4" />
        Secure checkout
      </div>

      <button type="button" onClick={() => navigate('Home')} className="mt-3 w-full rounded-xl bg-primary px-3 py-3 font-semibold text-white">
        Place Order
      </button>
    </div>
  );
}

