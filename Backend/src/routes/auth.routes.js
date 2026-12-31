import { Router } from "express";
import { validateRegisterUser, validateLoginUser } from "../validator/auth.validator.js";
import { googleCallback, login, register,forgotPassword,resetPassword} from "../controllers/auth.controller.js";
import passport from "passport";
import { config } from "../config/config.js";

const router = Router();



router.post('/register', validateRegisterUser, register)

router.post("/login", validateLoginUser, login)

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
// /api/auth/google
router.get("/google",
    passport.authenticate("google", { scope: [ "profile", "email" ] }))

router.get("/google/callback",
    passport.authenticate("google", { 
        session: false,
      failureRedirect: config.NODE_ENV == "development" ? "http://localhost:5173/login" : "/login"
     }),
    googleCallback,
)

export default router;