import { useState, type FormEvent } from "react";
import { CoastTrees } from "../components/CoastArt";

// Import image
import contactForestStairs from "../../assets/contact-forest-stairs.jpg";

export function meta() {
  return [
    { title: "Contact - TagMe Connections" },
    { name: "description", content: "Get in touch with TagMe Connections. From solo creators to growing teams, there's a smarter and greener way to connect." },
  ];
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        setStatus("sent");
        return;
      }
      setError(
        response.status === 400 && result?.error
          ? result.error
          : "Sorry, your message didn't send. Please try again in a minute, or email us at contact@tagmeconnections.com."
      );
    } catch {
      setError("Sorry, your message didn't send. Please check your connection and try again, or email us at contact@tagmeconnections.com.");
    }
    setStatus("idle");
  };

  return (
    <main className="bg-mist font-body text-[17px] leading-[27px] text-moss">
      {/* Contact details and form */}
      <section className="bg-haze">
        <div className="coast-wrap grid items-start gap-12 pt-10 lg:grid-cols-2 lg:gap-[72px]">
          <div className="pt-[clamp(0px,2vw,28px)]">
            <h1 className="mb-6 font-display text-[clamp(56px,7.4vw,106px)] leading-[0.95] font-extrabold tracking-tight text-spruce">
              Contact Us
            </h1>
            <p className="mb-8 text-[22px] leading-[33px]">
              From solo creators to growing teams, there's a smarter (and greener) way to connect.
            </p>
            <div className="space-y-4 font-display text-[clamp(20px,2.1vw,28px)] leading-[1.3] font-semibold text-spruce">
              <p>
                <span className="block text-[17px] text-fern">Email</span>
                <a href="mailto:contact@tagmeconnections.com" className="underline underline-offset-4 hover:text-fern">
                  contact@tagmeconnections.com
                </a>
              </p>
              <p>
                <span className="block text-[17px] text-fern">Phone</span>
                <a href="tel:+12506861518" className="underline underline-offset-4 hover:text-fern">
                  +1 (250) 686-1518
                </a>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative z-10 rounded-[28px] bg-foam p-[clamp(22px,3vw,40px)]">
            <h2 className="mb-2 font-display text-[40px] leading-[46px] font-extrabold text-spruce">
              Get in Touch
            </h2>
            <p className="mb-6">Fill out the form below and we'll get back to you shortly.</p>
            {status === "sent" ? (
              <p role="status" className="rounded-[10px] bg-seaglass px-5 py-4 text-lg font-semibold text-spruce">
                Your message has been sent. We'll get back to you as soon as possible.
              </p>
            ) : (
            <form className="space-y-[18px]" onSubmit={handleSubmit}>
              {/* Hidden from people; only bots fill this in */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="fax">Fax</label>
                <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              {/* Name Fields */}
              <div className="grid gap-[18px] sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="mb-1.5 block font-semibold text-spruce">
                    First Name *
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    maxLength={100}
                    required
                    className="coast-field"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="mb-1.5 block font-semibold text-spruce">
                    Last Name *
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    maxLength={100}
                    required
                    className="coast-field"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-1.5 block font-semibold text-spruce">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={254}
                  required
                  className="coast-field"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="service" className="mb-1.5 block font-semibold text-spruce">
                  Service *
                </label>
                <select id="service" name="service" required className="coast-field">
                  <option value="">Select a service</option>
                  <option value="individual">Individual</option>
                  <option value="teams">Teams</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="mb-1.5 block font-semibold text-spruce">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={5000}
                  className="coast-field"
                  placeholder="Tell us about your project or how we can help you..."
                />
              </div>

              {/* Submit Button */}
              {error && (
                <p role="alert" className="rounded-[10px] border-2 border-[#a3312a] bg-white px-4 py-3 font-semibold text-[#8a2720]">
                  {error}
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className="coast-btn w-full disabled:opacity-70">
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
            )}
          </div>
        </div>
        <CoastTrees className="mt-[clamp(-120px,-7vw,-20px)]" />
      </section>

      {/* Thank You Message and Contact Info */}
      <section className="relative bg-spruce pt-14 pb-24 text-seaglass">
        <div className="coast-wrap grid gap-10 md:grid-cols-3 md:gap-16">
          <div>
            <h2 className="mb-3 font-display text-[34px] leading-10 font-bold text-foam">Thank you!</h2>
            <p>We appreciate you reaching out and will get back to you as soon as possible.</p>
          </div>
          <div>
            <h3 className="mb-3 font-display text-[34px] leading-10 font-bold text-foam">Location</h3>
            <p>
              Vancouver Island<br />
              British Columbia, Canada
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-display text-[34px] leading-10 font-bold text-foam">Contact</h3>
            <a href="mailto:contact@tagmeconnections.com" className="underline underline-offset-4 hover:text-foam">
              contact@tagmeconnections.com
            </a>
          </div>
        </div>
      </section>

      <img
        src={contactForestStairs}
        alt="Forest stairs representing connection and growth"
        className="block h-[clamp(280px,40vw,580px)] w-full object-cover object-[center_90%]"
      />
    </main>
  );
}
