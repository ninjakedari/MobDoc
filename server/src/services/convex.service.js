import { ConvexHttpClient } from "convex/browser";

if (!process.env.CONVEX_URL) {
  console.warn("CONVEX_URL is not set - convex queries will fail");
}

const convexClient = new ConvexHttpClient(process.env.CONVEX_URL);

export default convexClient;
