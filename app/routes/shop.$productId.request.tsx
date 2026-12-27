import { useRef, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router";
import { CardDesignUpload } from "~/components/CardDesignUpload";
import { CoastTrees } from "~/components/CoastArt";
import { CARD_PRICES } from "~/lib/pricing";
import { useConfiguration, type ImageData } from "~/providers/configuration-provider";

type CardType = keyof typeof CARD_PRICES;

const SEND_ERROR =
  "Sorry, your request didn't send. Please try again in a minute, or email us at contact@tagmeconnections.com.";
const UPLOAD_ERROR =
  "Sorry, your card design didn't upload. Please try again, or remove it and send your request without it. You can also email the design to contact@tagmeconnections.com.";

export function meta() {
  return [
    { title: "Request Your Card - TagMe Connections" },
    { name: "description", content: "Request your TAG smart business card and we'll send you a secure payment link by email." },
  ];
}

/** Stores the design and returns its download link for the request email. */
async function uploadCardDesign(design: ImageData): Promise<string> {
  const response = await fetch("/.netlify/functions/upload-logo-zip", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      imageData: { blob: design.blob, ext: design.ext },
      sessionId: `request-${Date.now()}`,
      cardNumber: 1,
    }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.zipUrl) throw new Error("Card design upload failed");
  return result.zipUrl;
}

export default function RequestCard() {
  const { productId } = useParams();
  const { product, images, updateImage } = useConfiguration();
  const [cardType, setCardType] = useState<CardType>(productId === "tag-basic-card" ? "basic" : "core");
  const [quantity, setQuantity] = useState("1");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  // Remembers a finished upload so trying again doesn't store the same file twice
  const uploaded = useRef<{ blob: string; url: string } | null>(null);

  if (!product) return null;

  const total = CARD_PRICES[cardType] * Math.max(1, Math.floor(Number(quantity)) || 1);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    setError(null);

    let designUrl = "";
    const design = images.cardDesign;
    if (design.blob) {
      try {
        if (uploaded.current?.blob !== design.blob) {
          uploaded.current = { blob: design.blob, url: await uploadCardDesign(design) };
        }
        designUrl = uploaded.current.url;
      } catch {
        setError(UPLOAD_ERROR);
        setStatus("idle");
        return;
      }
    }

    try {
      const response = await fetch("/api/card-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, designUrl }),
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        updateImage("cardDesign", { url: null, blob: null, ext: null, mime: null, resized: null });
        setStatus("sent");
        window.scrollTo({ top: 0 });
        return;
      }
      setError(response.status === 400 && result?.error ? result.error : SEND_ERROR);
    } catch {
      setError(SEND_ERROR);
    }
    setStatus("idle");
  };

  const labelClass = "mb-1.5 block font-semibold text-spruce";

  return (
    <main className="bg-haze font-body text-[17px] leading-[27px] text-moss">
      <div className="coast-wrap grid items-start gap-10 pt-10 lg:grid-cols-2 lg:gap-[72px]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2">
            <Link to="/shop" className="underline underline-offset-4 hover:text-fern">Shop</Link>
            <span aria-hidden="true">›</span>
            <Link to={`/shop/${product.id}`} className="underline underline-offset-4 hover:text-fern">{product.name}</Link>
            <span aria-hidden="true">›</span>
            <span>Request</span>
          </nav>
          <h1 className="mb-6 font-display text-[clamp(44px,6vw,84px)] leading-[0.98] font-extrabold tracking-tight text-spruce">
            Request your card
          </h1>
          <p className="max-w-[520px] text-[21px] leading-8">
            Tell us what you'd like and we'll send you a secure payment link by email. You don't pay anything on this site.
          </p>
        </div>

        <div className="relative z-10 rounded-[28px] bg-foam p-[clamp(22px,3vw,40px)]">
          {status === "sent" ? (
            <div>
              <p role="status" className="mb-6 rounded-[10px] bg-seaglass px-5 py-4 text-lg font-semibold text-spruce">
                Thanks! We received your request. We will email you a secure payment link within 1-2 business days.
              </p>
              <Link to="/shop" className="coast-btn w-full">Back to Shop</Link>
            </div>
          ) : (
            <form className="space-y-[18px]" onSubmit={handleSubmit}>
              {/* Hidden from people; only bots fill this in */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="fax">Fax</label>
                <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div>
                <label htmlFor="name" className={labelClass}>Full Name *</label>
                <input id="name" name="name" type="text" autoComplete="name" maxLength={200} required className="coast-field" placeholder="Your full name" />
              </div>

              <div className="grid gap-[18px] sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={labelClass}>Email *</label>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required className="coast-field" placeholder="your.email@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone (optional)</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={50} className="coast-field" placeholder="Your phone number" />
                </div>
              </div>

              <div className="grid gap-[18px] sm:grid-cols-[2fr_1fr]">
                <div>
                  <label htmlFor="cardType" className={labelClass}>Card Type *</label>
                  <select
                    id="cardType"
                    name="cardType"
                    value={cardType}
                    onChange={(e) => setCardType(e.target.value as CardType)}
                    required
                    className="coast-field"
                  >
                    <option value="basic">TAG Basic Card (${CARD_PRICES.basic})</option>
                    <option value="core">TAG Core Card (${CARD_PRICES.core})</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quantity" className={labelClass}>Quantity *</label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min={1}
                    max={1000}
                    step={1}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                    className="coast-field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message or Notes (optional)</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  className="coast-field"
                  placeholder={
                    cardType === "basic"
                      ? "Include the link you want your card to open, and anything else we should know."
                      : "Anything we should know about your card."
                  }
                />
              </div>

              <div>
                <p className={labelClass}>Card Design (optional)</p>
                <p className="mb-2 text-[15px] leading-6">
                  JPG or PNG, up to 4 MB. Recommended size: 1050×600 pixels (or 1083×633 with bleed).
                </p>
                <CardDesignUpload disabled={status === "sending"} />
              </div>

              <p className="text-lg font-semibold text-spruce">
                Total: ${total.toFixed(2)} CAD
              </p>

              {error && (
                <p role="alert" className="rounded-[10px] border-2 border-[#a3312a] bg-white px-4 py-3 font-semibold text-[#8a2720]">
                  {error}
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className="coast-btn w-full disabled:opacity-70">
                {status === "sending" ? "Sending..." : "Send Request"}
              </button>
            </form>
          )}
        </div>
      </div>
      <CoastTrees className="mt-[clamp(-120px,-7vw,-20px)]" />
    </main>
  );
}
