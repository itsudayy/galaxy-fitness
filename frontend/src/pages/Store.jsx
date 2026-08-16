import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { fetchProducts } from "../services/productService";
import { useCart } from "../context/CartContext";
import { CATEGORY_OPTIONS, CATEGORY_LABELS } from "../utils/productCategories";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import Button from "../components/ui/Button";

export default function Store() {
  const { addToCart, itemCount } = useCart();
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [addedId, setAddedId] = useState(null);

  function load() {
    fetchProducts({ category, minPrice, maxPrice })
      .then(setProducts)
      .catch(() => setError("Couldn't load products."));
  }

  useEffect(load, [category, minPrice, maxPrice]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleAdd(product) {
    addToCart(product);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1200);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">GEAR UP</p>
          <h1 className="font-display text-5xl md:text-6xl">THE STORE.</h1>
        </div>
        <Button as={Link} to="/cart" variant="outline" className="!py-2 !px-4 text-sm">
          <ShoppingCart size={16} />
          Cart {itemCount > 0 && `(${itemCount})`}
        </Button>
      </div>

      <div className="flex flex-wrap gap-4 mb-10 rounded-xl border border-border bg-surface p-5">
        <div>
          <label className="block text-xs text-text-muted mb-1">Type</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-border bg-ink px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="">All types</option>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-text-muted mb-1">Min price</label>
          <input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="$0"
            className="w-24 rounded-lg border border-border bg-ink px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs text-text-muted mb-1">Max price</label>
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="$100"
            className="w-24 rounded-lg border border-border bg-ink px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        {(category || minPrice || maxPrice) && (
          <button
            onClick={() => {
              setCategory("");
              setMinPrice("");
              setMaxPrice("");
            }}
            className="self-end text-sm text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {error && <p className="text-center text-primary">{error}</p>}
      {!error && products === null && <p className="text-center text-text-muted">Loading...</p>}
      {products && products.length === 0 && (
        <p className="text-center text-text-muted">No products match those filters.</p>
      )}

      {products && products.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div key={p._id} className="rounded-xl overflow-hidden border border-border bg-surface">
              <div className="h-56 overflow-hidden">
                <ImageWithFallback src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <p className="text-[10px] uppercase tracking-widest text-text-muted mb-1">
                  {CATEGORY_LABELS[p.category] || p.category}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-sm">{p.name}</p>
                  <p className="text-sm text-primary font-semibold">${p.price}</p>
                </div>
                <Button
                  onClick={() => handleAdd(p)}
                  variant="outline"
                  className="mt-4 w-full !py-2 text-sm"
                >
                  {addedId === p._id ? "Added ✓" : "Add to Cart"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
