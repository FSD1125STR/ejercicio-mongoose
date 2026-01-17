import express from 'express';
import {
    getAllOrders,
    getOrderByID,
    createOrder,
    updateOrder,
    addProductToOrder,
    removeProductToOrder,
    clearOrder,
    deleteOrder

} from '../controllers/orderController.js';

const orderRouter = express.Router();

orderRouter.get('/', getAllOrders); // Ruta para obtener todas las tiendas
orderRouter.get('/:id', getOrderByID); // Ruta para obtener una tienda por ID
orderRouter.post('/', createOrder); // Ruta para crear una nueva tienda
orderRouter.put('/:id', updateOrder); // Ruta para actualizar una tienda
orderRouter.patch('/:id/add', addProductToOrder); //Añadimos un producto a la tienda
orderRouter.patch('/:id/remove', removeProductToOrder); //Eliminamos un producto a la tienda
orderRouter.patch('/:id/clear', clearOrder); //Eliminamos todos los productos de la tienda
orderRouter.delete('/:id', deleteOrder); // Ruta para eliminar una tienda

export default orderRouter;