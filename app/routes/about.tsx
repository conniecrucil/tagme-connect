import { Link } from "react-router";
import { CoastTide, CoastTrees } from "../components/CoastArt";
// Import images
import conniePhoto from "../../assets/connie-photo.jpg";
import forestStairs from "../../assets/contact-forest-stairs.jpg";

export function meta() {
  return [
    { title: "About - TagMe Connections" },
    { name: "description", content: "Meet Connie, founder of TagMe Connections. Learn about our mission to make networking easier and more sustainable." },
  ];
}

export default function About() {
  return (
    <main className="min-h-screen bg-mist font-body text-[17px] leading-[27px] text-moss">
      {/* Hero Section */}
      <section className="relative flex min-h-[clamp(340px,38vw,540px)] items-end overflow-hidden bg-spruce">
        <img
          src={forestStairs}
          alt="Forest opening onto the water"
          className="absolute inset-0 h-full w-full object-cover object-[center_38%]"
        />
        <div className="absolute inset-0 bg-deep/50" />
        <div className="coast-wrap relative pb-[clamp(110px,12vw,170px)]">
          <h1 className="font-display text-[clamp(56px,8.6vw,124px)] leading-[0.95] font-extrabold tracking-tight text-foam">
            Who we are
          </h1>
        </div>
      </section>

      {/* Connie's Story */}
      <section className="coast-swell">
        <div className="coast-wrap grid items-start gap-8 pb-10 md:grid-cols-2 md:gap-[72px]">
          {/* Connie's Photo */}
          <img
            src={conniePhoto}
            alt="Connie, founder of TagMe Connections"
            className="relative mt-[clamp(-110px,-7vw,-70px)] block aspect-square w-full max-w-[460px] rounded-[36px] border-8 border-mist object-cover object-top"
          />
          <div className="md:pt-[clamp(8px,4vw,56px)]">
            <p className="mb-6 font-display text-[clamp(30px,3.2vw,42px)] leading-[1.2] font-semibold text-spruce">
              Hi, I'm Connie, the founder of <strong className="font-extrabold text-fern">TagMe Connections</strong>.
            </p>
            <p className="text-[19px] leading-[31px]">
              As a Vocational Counselor in the Cowichan Region, I work with people who face barriers to communication and employment. TagMe was born from that experience — the belief that everyone deserves a professional way to say "this is who I am" with a single tap.
            </p>
          </div>
        </div>
        <CoastTrees />
      </section>

      <section className="relative bg-spruce pt-14 pb-[104px]">
        <div className="coast-wrap">
          <blockquote className="max-w-[1040px] font-display text-[clamp(27px,3.3vw,46px)] leading-[1.28] font-medium text-pretty text-foam">
            "In 2024, I created a TagMe card for a client with speech challenges who is a non-speaker. When they tapped the card on a stranger's phone, their name, photo, and story appeared instantly. For the first time, they didn't need someone else to introduce them. <span className="text-sprout">That card became their voice"</span>
          </blockquote>
        </div>
      </section>

      <section className="coast-swell py-20 lg:py-24">
        <div className="coast-wrap grid items-start gap-6 md:grid-cols-2 md:gap-[72px]">
          <p className="font-display text-[clamp(34px,4vw,54px)] leading-[1.1] font-extrabold tracking-tight text-spruce">
            That's when TagMe was born.
          </p>
          <p className="text-[19px] leading-[31px]">
            Today, TagMe serves small business owners, freelancers, nonprofit organizations, and individuals with diverse abilities across British Columbia. Every card we make is a step toward a more connected, sustainable, and inclusive world.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-seaglass pt-20">
        <div className="coast-wrap flex flex-wrap items-center justify-between gap-7 pb-14">
          <div className="max-w-[700px] flex-[1_1_320px]">
            <h2 className="coast-title mb-3">Contact us</h2>
            <p className="text-[19px] leading-[31px]">
              Interested in working together? Fill out some info and we will be in touch shortly. We can't wait to hear from you!
            </p>
          </div>
          <Link to="/contact" className="coast-btn">
            Get in Touch
          </Link>
        </div>
        <CoastTide />
      </section>
    </main>
  );
}
