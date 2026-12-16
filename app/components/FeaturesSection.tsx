export function FeaturesSection() {
  const features = [
    "Save paper.",
    "Save space.",
    "Connect smarter."
  ];

  return (
    <section className="relative bg-spruce pt-[72px] pb-28">
      <div className="coast-wrap">
        {features.map((feature, index) => (
          <h2
            key={feature}
            className={`font-display text-[clamp(42px,7vw,100px)] leading-[1.06] font-bold tracking-tight ${
              index === features.length - 1 ? "text-sprout" : "text-foam"
            }`}
          >
            {feature}
          </h2>
        ))}
      </div>
    </section>
  );
}
