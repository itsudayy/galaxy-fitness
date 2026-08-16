import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../../services/productService";
import ImageWithFallback from "../ui/ImageWithFallback";
import Button from "../ui/Button";

export default function StorePreview() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.slice(0, 4)))
      .catch(() => setProducts([]));
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">GEAR UP</p>
          <h2 className="font-display text-4xl md:text-5xl">THE STORE.</h2>
        </div>
        <Link to="/store" className="text-sm text-primary hover:underline">
          Shop all →
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <Link
            key={p._id}
            to="/store"
            className="group rounded-xl overflow-hidden border border-border bg-surface"
          >
            <div className="h-56 overflow-hidden">
              <ImageWithFallback
                src={p.imageUrl}
                alt={p.name}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <p className="text-sm">{p.name}</p>
              <p className="text-sm text-primary font-semibold">${p.price}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button as={Link} to="/store" variant="outline">
          Visit the Store
        </Button>
      </div>
    </section>
  );
}
