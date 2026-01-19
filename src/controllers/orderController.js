import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";

const createOrder = async (req, res, next) => {
     const { customerName, customerEmail, products } = req.body;
   
         if (!customerName || !customerEmail || !products) {
        res.status(400);
        return next(new Error("Missing required fields: customerName, customerEmail, products"));
    }

    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        next(error);
    }
};

const getAllOrders = async (_req, res, next) => {
    try {
        const orders = await Order.find({}).populate('products.product');
        res.json(orders);
    } catch (error) {
        next(error);
    }
};  

const updateOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { customerName, customerEmail, products } = req.body;
        const updatedOrder = await Order.findByIdAndUpdate(
            id,
            { customerName, customerEmail, products },
            { new: true, runValidators: true }
        );
        if (!updatedOrder) {
            res.status(404);
            throw new Error("Order not found");
        }
        res.json(updatedOrder);
    } catch (error) {
        next(error);
    }
};

const deleteOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedOrder = await Order.findByIdAndDelete(id);
        if (!deletedOrder) {
            res.status(404);
            throw new Error("Order not found");
        }
        res.json({ message: "Order deleted successfully" });
    } catch (error) {
        next(error);
    }
};

export { createOrder, getAllOrders, updateOrder, deleteOrder };