import { Router } from "express";
import { getMe, login, register } from "../Controller/authController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);

export default router;
