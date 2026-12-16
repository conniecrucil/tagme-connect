import { Link } from "react-router";
import { CoastTide } from "./CoastArt";

export function StorySection() {
  return (
    <section className="bg-seaglass pt-20 lg:pt-24">
      <div className="coast-wrap grid items-center gap-12 pb-14 lg:grid-cols-2 lg:gap-20">
        {/* Left side - Cards image */}
        <img
          src="/image-our-story.webp"
          alt="TAG ME cards showing logo and QR code"
          className="aspect-[5/4] w-full rounded-[28px] object-cover"
        />

        {/* Right side - Text content */}
        <div>
          <h2 className="coast-title mb-5">Our Story</h2>
          <p className="mb-8 text-[19px] leading-[31px]">
            TagMe Cards revolutionizes professional networking with innovative e-business cards. Our eco-friendly solution allows users to share contact information instantly, eliminating the need for paper cards. Join us in creating sustainable and personalized networking experiences.
          </p>
          <Link to="/about" className="coast-btn">
            Learn more
          </Link>
        </div>
      </div>
      <CoastTide />
    </section>
  );
}
