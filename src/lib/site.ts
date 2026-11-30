/**
 * The site's public base URL. On Vercel this is the production domain (aymanos.vercel.app today,
 * aymanaqeel.dev once that domain is connected and set as production). Locally it is localhost.
 */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const siteName = "AymanOS";
