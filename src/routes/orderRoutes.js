import express from 'express';
import { createOrder, getAllOrders, updateOrder, deleteOrder } from '../controllers/orderController.js'; 


const orderRoutes = express.Router();

orderRoutes.post('/', createOrder);
orderRoutes.get('/', getAllOrders);
orderRoutes.put('/:id', updateOrder);
orderRoutes.delete('/:id', deleteOrder);


export default orderRoutes;
