import express from "express";
import {
  getAllCarts,
  getOneCart,
  createCart,
  addProductToCart,
  removeProductFromCart,
  clearCart,
  deleteCart,
} from "../controllers/cartController.js";

const cartRouter = express.Router();

cartRouter.get("/", getAllCarts);
cartRouter.get("/:id", getOneCart);
cartRouter.post("/", createCart);
cartRouter.patch("/:id/add", addProductToCart);
cartRouter.patch("/:id/remove", removeProductFromCart);
cartRouter.patch("/:id/clear", clearCart);
cartRouter.delete("/:id", deleteCart);

export default cartRouter;
