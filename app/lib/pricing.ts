/**
 * Card prices in Canadian dollars, used everywhere the site shows or adds up a price.
 * The amount Stripe charges is set in netlify/functions/create-checkout-session.mts
 * and the email totals in netlify/functions; change those together with these.
 */
export const CARD_PRICES = {
  basic: 50,
  core: 57,
} as const;