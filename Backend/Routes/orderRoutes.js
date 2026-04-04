import { Router } from "express";
import { expressInterest, myInterests } from "../Controller/orderController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

const router = Router();

router.post("/interest", authMiddleware, expressInterest);
router.get("/my", authMiddleware, myInterests);

export default router;
