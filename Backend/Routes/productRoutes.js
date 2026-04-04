import { Router } from "express";
import {
  addProduct,
  deleteProduct,
  getProduct,
  listProducts,
  myListings,
  updateProduct,
} from "../Controller/productController.js";
import authMiddleware from "../Middleware/authMiddleware.js";
import { upload } from "../Middleware/uploadMiddleware.js";

const router = Router();

router.get("/", listProducts);
router.get("/my/listings", authMiddleware, myListings);
router.get("/:id", getProduct);
router.post("/", authMiddleware, upload.single("image"), addProduct);
router.put("/:id", authMiddleware, upload.single("image"), updateProduct);
router.delete("/:id", authMiddleware, deleteProduct);

export default router;
