import { useState } from "react";
import { LayoutDashboard, UserCog, CreditCard, Package2, Dumbbell, CalendarClock, ShoppingBag, GraduationCap } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { fetchStats } from "../../services/adminService";
import BootstrapPanel from "./BootstrapPanel";
import StatsOverview from "./StatsOverview";
import MembersManager from "./MembersManager";
import PlansManager from "./PlansManager";
import PackagesManager from "./PackagesManager";
import TrainersManager from "./TrainersManager";
import ClassesManager from "./ClassesManager";
import ProductsManager from "./ProductsManager";
import CoursesManager from "./CoursesManager";

const TABS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "members", label: "Members", icon: UserCog },
  { key: "plans", label: "Plans", icon: CreditCard },
  { key: "packages", label: "Packages", icon: Package2 },
  { key: "trainers", label: "Trainers", icon: Dumbbell },
  { key: "classes", label: "Classes", icon: CalendarClock },
  { key: "products", label: "Store", icon: ShoppingBag },
  { key: "courses", label: "Courses", icon: GraduationCap },
];

export default function AdminDashboard() {
  const { profile, loading } = useAuth();
  const [tab, setTab] = useState("overview");

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-text-muted">Loading...</div>;
  }

  if (profile?.role !== "admin") {
    return <BootstrapPanel />;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl mb-1">Admin</h1>
      <p className="text-text-muted mb-8">
        Manage members, plans, packages, trainers, classes, store products, and courses.
      </p>

      <div className="flex gap-1 border-b border-border mb-8 overflow-x-auto">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap border-b-2 transition-colors ${
              tab === key
                ? "border-primary text-text"
                : "border-transparent text-text-muted hover:text-text"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && <StatsOverview fetchStats={fetchStats} />}
      {tab === "members" && <MembersManager />}
      {tab === "plans" && <PlansManager />}
      {tab === "packages" && <PackagesManager />}
      {tab === "trainers" && <TrainersManager />}
      {tab === "classes" && <ClassesManager />}
      {tab === "products" && <ProductsManager />}
      {tab === "courses" && <CoursesManager />}
    </div>
  );
}
