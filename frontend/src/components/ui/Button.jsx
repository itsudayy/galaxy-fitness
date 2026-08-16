const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed",
  outline:
    "border border-border text-text hover:border-primary hover:text-primary disabled:opacity-50",
  ghost: "text-text-muted hover:text-text",
};

export default function Button({
  as: Comp = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <Comp
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold tracking-wide transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
