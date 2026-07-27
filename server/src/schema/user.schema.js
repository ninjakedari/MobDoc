import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    githubId: { type: String, unique: true, sparse: true },
    githubUsername: { type: String },
    email: { type: String, trim: true, lowercase: true, sparse: true },
    autoReadmeEnabled: { type: Boolean, default: true },
    avatarUrl: { type: String },
    emailNotificationsEnabled: { type: Boolean, default: true },
    admin: { type: Boolean, default: false },
    githubAccessToken: {
      iv: { type: String, required: true },
      content: { type: String, required: true },
      tag: { type: String, required: true },
    },
    reviewLimit: { type: Number, default: 1 },
    activeRepoLimit: { type: Number, default: 1 },
    planExpiry: { type: Date, default: null },
    competitorLimit: { type: Number, default: 1 },
    reposDeactivatedNotification: { type: Boolean, default: false },

    // Plan fields
    plan: { type: String, enum: ["free", "paid"], default: "free" },
    planInterval: {
      type: String,
      enum: ["free", "monthly", "yearly"],
      default: "free",
    },
    // Monthly usage track
    reviewsUsed: { type: Number, default: 0 },
    competitorAnalysesUsed: { type: Number, default: 0 },
    usagePeriodStart: { type: Date, default: null },
  },
  { timestamps: true },
);

const User = model("User", userSchema);

export default User;
