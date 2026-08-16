import { Link } from "react-router-dom";
import SocialIcon from "./ui/SocialIcon";

const COLUMNS = [
  {
    title: "Programs",
    links: [
      { label: "Memberships", to: "/membership" },
      { label: "Premium Packages", to: "/membership#packages" },
      { label: "Personal Trainers", to: "/trainers" },
      { label: "Fitness Assessment", to: "/assessment" },
    ],
  },
  {
    title: "Education",
    links: [
      { label: "Level 1 Certificate", to: "/courses/level-1" },
      { label: "Level 2 Certificate", to: "/courses/level-2" },
      { label: "All Courses", to: "/courses" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "News", to: "/news" },
      { label: "Explore", to: "/explore" },
      { label: "Store", to: "/store" },
      { label: "About Us", to: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">
            GALAXY <span className="text-primary">FITNESS</span>
          </p>
          <p className="mt-3 text-sm text-text-muted max-w-xs">
            Premium coaching, honest programming, and a community that shows up.
          </p>
          <div className="flex gap-4 mt-6 text-text-muted">
            <SocialIcon name="facebook" className="hover:text-primary cursor-pointer" />
            <SocialIcon name="instagram" className="hover:text-primary cursor-pointer" />
            <SocialIcon name="twitter" className="hover:text-primary cursor-pointer" />
            <SocialIcon name="youtube" className="hover:text-primary cursor-pointer" />
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="font-semibold text-sm mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} Galaxy Fitness. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-text">Terms</Link>
            <Link to="/privacy" className="hover:text-text">Privacy</Link>
            <Link to="/contact" className="hover:text-text">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
