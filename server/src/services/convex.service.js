import { ConvexHttpClient } from "convex/browser";

if (!process.env.CONVEX_URL) {
  console.warn("CONVEX_URL is not set - convex queries will fail");
}

const notConfigured = async () => {
  throw new Error("CONVEX_URL is not set");
};

const convexClient = process.env.CONVEX_URL
  ? new ConvexHttpClient(process.env.CONVEX_URL)
  : { query: notConfigured, mutation: notConfigured };

export default convexClient;
