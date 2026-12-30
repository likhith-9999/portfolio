const host = process.env.VERCEL ? "likhithreddych.vercel.app" : undefined;
export const site = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);
