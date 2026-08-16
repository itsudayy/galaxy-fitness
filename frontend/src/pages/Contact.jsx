import { Mail, Phone, MapPin } from "lucide-react";
import SocialIcon from "../components/ui/SocialIcon";

const CHANNELS = [
  { icon: Mail, label: "Email", value: "hello@galaxyfitness.example" },
  { icon: Phone, label: "Phone", value: "(512) 555-0148" },
  { icon: MapPin, label: "Address", value: "412 Ironforge Avenue, Suite 3, Austin, TX 78701" },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <div className="text-center mb-16">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">GET IN TOUCH</p>
        <h1 className="font-display text-5xl md:text-6xl">CONTACT US.</h1>
        <p className="mt-4 text-text-muted">
          Questions about memberships, trainers, or classes? Reach out any of these ways.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {CHANNELS.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-xl border border-border bg-surface p-6 text-center">
            <Icon size={22} className="text-primary mx-auto" />
            <p className="text-xs uppercase tracking-widest text-text-muted mt-3">{label}</p>
            <p className="text-sm mt-1">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-text-muted mb-4">Follow us</p>
        <div className="flex justify-center gap-5 text-text-muted">
          <SocialIcon name="facebook" className="hover:text-primary cursor-pointer" />
          <SocialIcon name="instagram" className="hover:text-primary cursor-pointer" />
          <SocialIcon name="twitter" className="hover:text-primary cursor-pointer" />
          <SocialIcon name="youtube" className="hover:text-primary cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
