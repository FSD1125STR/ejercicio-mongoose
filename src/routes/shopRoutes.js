import express from 'express';
import {
    getAllShops,
    getShopByID,
    createShop,
    updateShop,
    deleteShop,
    addProductToShop,
    removeProductToShop,
    clearProductsShop
} from '../controllers/shopController.js';

const shopRouter = express.Router();

shopRouter.get('/', getAllShops); // Ruta para obtener todas las tiendas
shopRouter.get('/:id', getShopByID); // Ruta para obtener una tienda por ID
shopRouter.post('/', createShop); // Ruta para crear una nueva tienda
shopRouter.put('/:id', updateShop); // Ruta para actualizar una tienda
shopRouter.patch('/:id/add', addProductToShop); //Añadimos un producto a la tienda
shopRouter.patch('/:id/remove', removeProductToShop); //Eliminamos un producto a la tienda
shopRouter.patch('/:id/clear', clearProductsShop); //Eliminamos todos los productos de la tienda
shopRouter.delete('/:id', deleteShop); // Ruta para eliminar una tienda

export default shopRouter;