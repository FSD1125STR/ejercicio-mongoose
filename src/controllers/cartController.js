import Cart from "../models/cartModel.js";

const getAllCarts = async (_req, res, next) => {
  try {
    const carts = await Cart.find().populate("products");
    res.json(carts);
  } catch (error) {
    next(error);
  }
};

const getOneCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    const cart = await Cart.findById(id).populate("products");
    if (!cart) {
      res.status(404);
      throw new Error("Carrito no encontrado");
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

const createCart = async (req, res, next) => {
  try {
    const { products, paymentMethod, isActive } = req.body;
    const newCart = new Cart({ products, paymentMethod, isActive });
    const savedCart = await newCart.save();
    res.status(201).json(savedCart);
  } catch (error) {
    next(error);
  }
};

const addProductToCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { productId } = req.body;
    const cart = await Cart.findByIdAndUpdate(
      id,
      { $push: { products: productId } },
      { new: true }
    ).populate("products");
    if (!cart) {
      res.status(404);
      throw new Error("Carrito no encontrado");
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

const removeProductFromCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { productId } = req.body;
    const cart = await Cart.findByIdAndUpdate(
      id,
      { $pull: { products: productId } },
      { new: true }
    ).populate("products");
    if (!cart) {
      res.status(404);
      throw new Error("Carrito no encontrado");
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

const clearCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    const cart = await Cart.findByIdAndUpdate(
      id,
      { products: [], paymentMethod: "cash" },
      { new: true }
    );
    if (!cart) {
      res.status(404);
      throw new Error("Carrito no encontrado");
    }
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

const deleteCart = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedCart = await Cart.findByIdAndDelete(id);
    if (!deletedCart) {
      res.status(404);
      throw new Error("Carrito no encontrado");
    }
    res.json({ message: "Carrito eliminado correctamente" });
  } catch (error) {
    next(error);
  }
};

export {
  getAllCarts,
  getOneCart,
  createCart,
  addProductToCart,
  removeProductFromCart,
  clearCart,
  deleteCart,
};
