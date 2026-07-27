import { Router } from "express";

const router = Router();

import { githubCallback, githubLogin } from "../controllers/oauthcontroller";

router.get("/github", githubLogin);
router.get("github/callback", githubCallback);

export default router;
