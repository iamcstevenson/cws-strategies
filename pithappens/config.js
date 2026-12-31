// The only file you need to edit before going live.
window.PRESALE_CONFIG = {
  // Stripe Payment Link for the founding-member pre-order, e.g. "https://buy.stripe.com/abc123".
  // Leave empty and every "Reserve" button sends people to the email list instead.
  paymentLink: "",

  // Where the email form posts. GitHub Pages can't run code, so sign-ups go to the app's own
  // Cloudflare project (iamcstevenson/along-route-presale), which allows this site to send them.
  waitlistEndpoint: "https://onmyway-app.pages.dev/api/subscribe"
};
