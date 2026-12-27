import { Link } from "react-router";
import { AnimatedImage } from "~/components/AnimatedImage";
import { CoastTide, CoastTrees } from "~/components/CoastArt";

export function meta() {
  return [
    { title: "Shop - TagMe Connections" },
    { name: "description", content: "Request smart NFC business cards. Choose between TAG Basic Card for simple links or TAG Core Card for complete digital profiles. Connect instantly with tap technology." },
  ];
}

export default function Shop() {
  const products = [
    {
      id: "tag-basic-card",
      name: "TAG Basic Card",
      price: "$50.00",
      description: "One Link. Endless Possibilities.",
      image: "/sample-tag-basic-card.webp",
      features: [
        "One custom NFC card with your personalized smart link",
        "Ready to use—no app needed for the person receiving your info",
        "Durable PVC card with your name, logo or handle printed",
        "Option to update the link in the future"
      ]
    },
    {
      id: "tag-core-card",
      name: "TAG Core Card", 
      price: "$57.00",
      description: "Instant Connection. Full Profile. One Tap.",
      image: "/sample-tag-core-card.webp",
      features: [
        "Automatic saving of your name, phone number, email, and website",
        "One-tap access to your complete digital profile",
        "Personalized card layout with your logo or brand identity",
        "Smooth, intuitive experience—no app required"
      ]
    }
  ];

  return (
    <main className="bg-mist font-body text-[17px] leading-[27px] text-moss">
      {/* Hero Section */}
      <section className="bg-haze">
        <div className="coast-wrap pt-[clamp(24px,4vw,56px)]">
          <h1 className="mb-6 max-w-[900px] font-display text-[clamp(52px,8.2vw,118px)] leading-[0.95] font-extrabold tracking-tight text-spruce">
            Smart Business Cards
          </h1>
          <p className="max-w-[640px] text-[21px] leading-8">
            Connect instantly with NFC-powered smart cards. Share your information with a simple tap—no apps required for recipients.
          </p>
        </div>
        <CoastTrees className="mt-2" />
      </section>

      {/* Products Section */}
      <section className="relative bg-spruce pt-10 pb-24 text-seaglass">
        <div className="coast-wrap">
          <h2 className="coast-title mb-3 text-foam">Choose Your Perfect Card</h2>
          <p className="mb-10 max-w-[640px] text-[19px] leading-[31px]">
            From simple links to complete profiles, we have the right solution for your networking needs. Request your card and we'll send you a secure payment link by email.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {products.map((product) => (
              <article key={product.id} className="flex flex-col overflow-hidden rounded-[28px] bg-foam text-moss">
                <Link to={`/shop/${product.id}`} className="block">
                  <AnimatedImage
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/3] w-full object-cover"
                    placeholderClassName="aspect-[4/3] h-auto w-full rounded-none"
                  />
                </Link>
                <div className="flex grow flex-col gap-4 p-[clamp(22px,2.6vw,36px)]">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-display text-[32px] leading-[38px] font-extrabold text-spruce">
                    <h3>{product.name}</h3>
                    <p>{product.price}</p>
                  </div>
                  <p className="text-[19px] leading-7 font-semibold text-fern">{product.description}</p>
                  <ul className="mb-2 grow list-disc space-y-2 pl-5">
                    {product.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <Link to={`/shop/${product.id}`} className="coast-btn w-full">
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="bg-seaglass pt-20">
        <div className="coast-wrap grid gap-10 pb-14 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <h3 className="mb-3 font-display text-[34px] leading-10 font-extrabold text-spruce">Shipping Information</h3>
            <p className="max-w-[480px] text-[19px] leading-[31px]">
              Please consider <strong>15–20 business days</strong> for production and shipping (not including mail delays)
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-display text-2xl leading-10 font-bold text-spruce">Location</h4>
            <p>Vancouver Island<br />British Columbia, Canada</p>
          </div>
          <div>
            <h4 className="mb-3 font-display text-2xl leading-10 font-bold text-spruce">Contact</h4>
            <a href="mailto:contact@tagmeconnections.com" className="underline underline-offset-4 hover:text-fern">
              contact@tagmeconnections.com
            </a>
          </div>
        </div>
        <CoastTide />
      </section>
    </main>
  );
}
