import { Router } from "express";
import { getMessages, sendMessage } from "../Controller/messageController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

const router = Router();

router.post("/", authMiddleware, sendMessage);
router.get("/", authMiddleware, getMessages);

export default router;
