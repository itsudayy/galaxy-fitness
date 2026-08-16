import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { fetchPackages } from "../../services/membershipService";
import { featureLabel } from "../../utils/featureLabels";
import Button from "../ui/Button";
import ImageWithFallback from "../ui/ImageWithFallback";

export default function PackagesPreview() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    fetchPackages()
      .then(setPackages)
      .catch(() => setPackages([]));
  }, []);

  if (packages.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <div>
          <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
            PREMIUM PACKAGES
          </p>
          <h2 className="font-display text-4xl md:text-5xl">GO BEYOND ACCESS.</h2>
        </div>
        <Link to="/membership#packages" className="text-sm text-primary hover:underline">
          Compare packages →
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div key={pkg._id} className="rounded-xl overflow-hidden border border-border bg-surface group">
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={pkg.image}
                alt={pkg.name}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl">{pkg.name}</h3>
              <ul className="mt-4 space-y-2">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-muted">
                    <Check size={16} className="text-primary shrink-0" />
                    {featureLabel(f)}
                  </li>
                ))}
              </ul>
              <Button as={Link} to="/membership#packages" variant="outline" className="mt-6 w-full">
                View Package
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
