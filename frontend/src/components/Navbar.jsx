import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, ShoppingCart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Button from "./ui/Button";

const NAV = [
  {
    label: "Getting Started",
    items: [
      { label: "What is Galaxy Fitness?", to: "/about" },
      { label: "What to Expect", to: "/about#expect" },
      { label: "Find Us / Hours", to: "/about#visit" },
    ],
  },
  {
    label: "Programs",
    items: [
      { label: "Memberships", to: "/membership" },
      { label: "Premium Packages", to: "/membership#packages" },
      { label: "Personal Trainers", to: "/trainers" },
      { label: "Fitness Assessment (BMI)", to: "/assessment" },
      { label: "Class Enrollment", to: "/classes" },
    ],
  },
  {
    label: "Education & Courses",
    items: [
      { label: "Level 1 Certificate", to: "/courses/level-1" },
      { label: "Level 2 Certificate", to: "/courses/level-2" },
      { label: "All Courses", to: "/courses" },
    ],
  },
  { label: "Workouts", to: "/workouts" },
  {
    label: "Explore",
    items: [
      { label: "News", to: "/news" },
      { label: "Achievements & Transformations", to: "/news#achievements" },
      { label: "Games & Events", to: "/explore" },
    ],
  },
  { label: "Store", to: "/store" },
];

export default function Navbar() {
  const { firebaseUser, profile, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border bg-surface/90 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-wide shrink-0">
          GALAXY <span className="text-primary">FITNESS</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.items && setOpenMenu(item.label)}
              onMouseLeave={() => item.items && setOpenMenu(null)}
            >
              {item.items ? (
                <>
                  <button className="flex items-center gap-1 px-3 py-2 text-sm text-text-muted hover:text-text transition-colors">
                    {item.label}
                    <ChevronDown size={14} />
                  </button>
                  {openMenu === item.label && (
                    <div className="absolute left-0 top-full w-64 rounded-lg border border-border bg-surface-2 py-2 shadow-xl">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="block px-4 py-2.5 text-sm text-text-muted hover:text-primary hover:bg-surface transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.to}
                  className="px-3 py-2 text-sm text-text-muted hover:text-text transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/cart" className="relative text-text-muted hover:text-text p-2" aria-label="Cart">
            <ShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center h-4 w-4 rounded-full bg-primary text-white text-[10px] font-semibold">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>
          {firebaseUser ? (
            <>
              <Link to="/dashboard" className="text-sm text-text-muted hover:text-text">
                {profile?.name || "Dashboard"}
              </Link>
              {profile?.role === "admin" && (
                <Link to="/admin" className="text-sm text-primary hover:underline">
                  Admin
                </Link>
              )}
              {profile?.role === "trainer" && (
                <Link to="/trainer-dashboard" className="text-sm text-primary hover:underline">
                  Trainer Dashboard
                </Link>
              )}
              <Button
                variant="outline"
                onClick={async () => {
                  await logout();
                  navigate("/");
                }}
                className="!py-2 !px-4 text-sm"
              >
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-text-muted hover:text-text px-3">
                Log In
              </Link>
              <Button as={Link} to="/signup" className="!py-2 !px-5 text-sm">
                Join Now
              </Button>
            </>
          )}
        </div>

        <button
          className="lg:hidden text-text"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-surface px-6 py-4 space-y-1">
          <Link
            to="/cart"
            className="flex items-center gap-2 py-2 text-sm"
            onClick={() => setMobileOpen(false)}
          >
            <ShoppingCart size={16} />
            Cart {itemCount > 0 && `(${itemCount})`}
          </Link>
          {NAV.map((item) => (
            <div key={item.label}>
              {item.items ? (
                <details>
                  <summary className="py-2 text-sm cursor-pointer">{item.label}</summary>
                  <div className="pl-4">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.to}
                        className="block py-2 text-sm text-text-muted"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  to={item.to}
                  className="block py-2 text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-3 flex gap-3">
            {firebaseUser ? (
              <Button
                variant="outline"
                className="w-full"
                onClick={async () => {
                  await logout();
                  navigate("/");
                }}
              >
                Log Out
              </Button>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline" className="w-full">
                  Log In
                </Button>
                <Button as={Link} to="/signup" className="w-full">
                  Join Now
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
