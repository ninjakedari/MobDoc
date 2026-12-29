import { Router } from "express";

const router = Router();

import {
  deleteAccount,
  dismissReposDeactivatedNotification,
  githubCallback,
  githubLogin,
  verifyUser,
} from "../controllers/oauthcontroller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

router.get("/github", githubLogin);
router.get("/github/callback", githubCallback);
router.post("/verify", authenticate, verifyUser);
router.delete("/delete", authenticate, deleteAccount);
router.post(
  "/dismiss-repos-notification",
  authenticate,
  dismissReposDeactivatedNotification,
);

export default router;
