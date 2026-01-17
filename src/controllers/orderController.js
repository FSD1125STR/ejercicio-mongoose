import { Order } from "../models/orderModel.js";

//Devolver todos los pedidos
export async function getAllOrders(req, res, next){
    try{
        const { shop } = req.query;

        //Cosntruimos el filtro dinámicamente
        const filter = {};
        if (shop) filter.shop = shop.toLowerCase();

        //Realizamos la peticion a la base de datos
        const shops = await Order.find(filter).populate("products");
        res.status(200).json(shops);

    } catch (error){
        next(error);
    }
}

//Devolver un pedido por ID
export async function getOrderByID(req, res, next){
    try{
        const { id } = req.params;
        const shop = await Order.findById(id).populate("products");

        if (!shop) {
            res.status(404);
            throw new Error("Order not found");
        }

        res.status(200).json(shop);

    } catch (error){
        next(error);
    }
}

//Crear un nuevo pedido
export async function createOrder(req, res, next){
    try{
        const { products, shop } = req.body;
        const newOrder = new Order( { products, shop } );
        const savedOrder = await newOrder.save();
        
        res.status(201).json(savedOrder);
    } catch (error){
        next(error);
    }
}

//Actualizar un pedido
export async function updateOrder(req, res, next){
    try{
        const { id } = req.params;
        const { products, shop } = req.body;
        const newOrderData = { products, shop };

        const updatedOrder = await Order.findByIdAndUpdate(id, newOrderData, { new: true, runValidators: true });

        if (!updatedOrder) {
            res.status(404);
            throw new Error("Order not found");
        }
        
        res.status(201).json(updatedShop);
    } catch (error){
        next(error);
    }
}

//Añade un producto al pedido
export async function addProductToOrder(req, res, next){
    try{
        const { id } = req.params;
        const { productId, quantity } = req.body;
        const newProduct = { product: productId, quantity};

        //Comprobamos si esta el producto en la orden para modificar la cantidad
        let order =  await Order.findOneAndUpdate(
            {_id: id, "products.product": productId}, //Buscamos una orden con ese id y con el producto que se quiere añadir
            { $inc: {"products.$.quantity": quantity}},
            { new: true, runValidators: true }
        ).populate("products.product").populate("shop");

        //Si no existe lo añadimos
        if(!order){
            order =  await Order.findByIdAndUpdate(
                id,
                { $push: {"products": newProduct } },
                { new: true, runValidators: true }

            ).populate("products.product").populate("shop");
        }

        res.status(201).json(order);       

    } catch(error){
        next(error);
    }
    


}

//Elimina un producto a un pedido
export async function removeProductToOrder(req, res, next){
    try{
        const { id } = req.params;
        const { productId } = req.body;

        //Buscamos el producto en la orden para y eliminamos todos
        const order =  await Order.findByIdAndUpdate(
            id, //Buscamos una orden con ese id y con el producto que se quiere borrar
            { $pull: { products: {product: productId}} },
            { new: true, runValidators: true }
        ).populate("products.product").populate("shop");

        if(!order){
            res.status(404);
            throw new Error("Order not found");
        }

        res.status(201).json(order);       

    } catch(error){
        next(error);
    }
}


//Elimina todos los productos de la un pedido
export async function clearOrder(req, res, next){
    try{
        const { id } = req.params;

        //Hace un push al array de productos de la tienda
        const order =  await Order.findByIdAndUpdate(
            id,
            { products: [] },
            { new: true, runValidators: true }
        )

        if(!order){
            res.status(404);
            throw new Error("Order not found");
        }

        res.status(201).json(order);       

    } catch(error){
        next(error);
    }
}


//Eliminar un pedido
export async function deleteOrder(req, res, next){
    try{
        const { id } = req.params;

        //Hace un push al array de productos de la tienda
        const deletedOrder =  await Order.findByIdAndDelete(id)

        if(!deletedOrder){
            res.status(404);
            throw new Error("Order not found");
        }

        res.status(201).json({message: "Order deleted successful"});       

    } catch(error){
        next(error);
    }
}