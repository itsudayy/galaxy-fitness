import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import ComingSoonModal from "../components/ui/ComingSoonModal";
import Button from "../components/ui/Button";

export default function Cart() {
  const { items, updateQty, removeFromCart, subtotal } = useCart();
  const [modalOpen, setModalOpen] = useState(false);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <ShoppingBag className="mx-auto text-text-muted" size={40} />
        <h1 className="font-display text-3xl mt-4">Your cart is empty</h1>
        <p className="text-text-muted mt-2">Add some gear from the store.</p>
        <Button as={Link} to="/store" className="mt-8">
          Visit the Store
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl mb-8">Your Cart</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4"
          >
            <ImageWithFallback
              src={item.imageUrl}
              alt={item.name}
              className="h-16 w-16 rounded-lg object-cover shrink-0"
              iconSize={18}
            />
            <div className="flex-1 min-w-0">
              <p className="truncate">{item.name}</p>
              <p className="text-sm text-text-muted">${item.price} each</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => updateQty(item.productId, item.qty - 1)}
                disabled={item.qty <= 1}
                className="h-7 w-7 flex items-center justify-center rounded-full border border-border text-text-muted hover:text-text disabled:opacity-30"
              >
                <Minus size={12} />
              </button>
              <span className="w-6 text-center text-sm">{item.qty}</span>
              <button
                onClick={() => updateQty(item.productId, item.qty + 1)}
                className="h-7 w-7 flex items-center justify-center rounded-full border border-border text-text-muted hover:text-text"
              >
                <Plus size={12} />
              </button>
            </div>
            <p className="w-16 text-right shrink-0">${(item.price * item.qty).toFixed(2)}</p>
            <button
              onClick={() => removeFromCart(item.productId)}
              className="text-text-muted hover:text-primary shrink-0"
              aria-label="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-border bg-surface p-6">
        <div className="flex items-center justify-between text-lg">
          <span>Subtotal</span>
          <span className="font-display text-2xl">${subtotal.toFixed(2)}</span>
        </div>
        <p className="text-xs text-text-muted mt-1">Shipping and taxes calculated at checkout.</p>
        <Button onClick={() => setModalOpen(true)} className="mt-6 w-full">
          Checkout
        </Button>
      </div>

      <ComingSoonModal open={modalOpen} onClose={() => setModalOpen(false)} title="Checkout Coming Soon" />
    </div>
  );
}
