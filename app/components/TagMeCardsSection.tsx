import { Droplets, Smartphone, Palette, Leaf } from "lucide-react";

export function TagMeCardsSection() {
  const features = [
    {
      icon: Droplets,
      title: "Durable plastic card",
      description: "Built to last, rain or shine — just like your reputation. (Perfect for the West Coast weather!)"
    },
    {
      icon: Smartphone,
      title: "Tap to share",
      description: "No apps, no awkward asks — just one smooth tap and your contact info is saved."
    },
    {
      icon: Palette,
      title: "Let your brand speak for you",
      description: "Every share is a moment to stand out and stay remembered."
    },
    {
      icon: Leaf,
      title: "Keep it Green",
      description: "No stacks of business cards. Just one — and the planet thanks you."
    }
  ];

  return (
    <section className="coast-swell py-20 lg:py-28">
      <div className="coast-wrap grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Section Header */}
        <div>
          <h2 className="coast-title mb-2">TAG Me Cards</h2>
          <h3 className="mb-6 font-display text-[28px] leading-9 font-semibold text-fern">
            Tap Into Connection
          </h3>
          <p className="text-[19px] leading-[31px]">
            Made for professionals who care about connection <em>and</em> the planet, this product saves your information with just one tap—no apps, no paper waste, no reprints. It is personalized to <strong>reflect</strong> <em>you,</em> built to last, and crafted for a greener future.
          </p>
        </div>

        {/* Features List */}
        <div className="border-b-2 border-shoreline">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-5 border-t-2 border-shoreline py-6">
              <Icon className="h-9 w-9 shrink-0 text-fern" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <h4 className="mb-1 font-display text-2xl leading-[30px] font-bold text-spruce">
                  {title}
                </h4>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
