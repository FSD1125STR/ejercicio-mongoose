import express from "express";
import {
  getAllProducts,
  getOneProduct,
  createProduct,
  updateProduct,
  changeProductStock,
  deleteProduct,
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.get("/", getAllProducts);
productRouter.get("/:id", getOneProduct);
productRouter.post("/", createProduct);
productRouter.put("/:id", updateProduct);
productRouter.patch("/:id/stock", changeProductStock);
productRouter.delete("/:id", deleteProduct);

export default productRouter;
