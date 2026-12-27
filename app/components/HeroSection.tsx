import { AnimatedImage } from "./AnimatedImage";
import { CoastTrees } from "./CoastArt";
import { Link } from "react-router";

export function HeroSection() {
  return (
    <section className="bg-haze">
      <div className="coast-wrap grid items-start gap-10 pt-6 lg:grid-cols-2 lg:gap-14">
        {/* Left side - Text content */}
        <div className="pt-[clamp(8px,4vw,56px)]">
          {/* Main tagline */}
          <h1 className="mb-6 font-display text-[clamp(60px,7.4vw,106px)] leading-[0.95] font-extrabold tracking-tight text-spruce">
            <span className="block">STAY</span>
            <span className="block text-fern">Connected</span>
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-2xl leading-[34px]">
            Your brand in their pocket—always.
          </p>

          {/* CTA Button */}
          <Link to="/shop" className="coast-btn">
            Start Today
          </Link>
          <p className="mt-5 max-w-[440px]">
            Choose your card, send us a request, and we'll email you a secure payment link.
          </p>
        </div>

        {/* Right side - Image */}
        <AnimatedImage
          src="/homepage-image-tagme.webp"
          alt="Hands holding smartphone and TAG ME card demonstrating digital connection"
          className="aspect-square w-full rounded-[28px] object-cover"
          placeholderClassName="h-auto w-full rounded-[28px]"
          aspectRatio="square"
        />
      </div>
      <CoastTrees className="mt-[clamp(-170px,-11vw,-40px)]" />
    </section>
  );
}
