import express from "express";
import {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct, getProductById, getDashboardStats
} from "../controllers/productController.js";

const router = express.Router();

router.get("/dashboard", getDashboardStats);
router.post("/", addProduct);
router.get("/:id", getProductById);
router.get("/", getProducts);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
