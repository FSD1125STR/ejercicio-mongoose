import { Shop } from "../models/shopModel.js";

//Devolver todas las tiendas
export async function getAllShops(req, res, next){
    try{
        const { name, address } = req.query;

        //Cosntruimos el filtro dinámicamente
        const filter = {};
        if (name) filter.name = name.toLowerCase();
        if (address) filter.address = address.toLowerCase();

        //Realizamos la peticion a la base de datos
        const shops = await Shop.find(filter).exec();
        res.status(200).json(shops);

    } catch (error){
        next(error);
    }
}

//Devolver una tienda por ID
export async function getShopByID(req, res, next){
    try{
        const { id } = req.params;
        const shop = await Shop.findById(id).populate("products");

        if (!shop) {
            res.status(404);
            throw new Error("Shop not found");
        }

        res.status(200).json(shop);

    } catch (error){
        next(error);
    }
}

//Crear una nueva tienda
export async function createShop(req, res, next){
    try{
        const { name, address } = req.body;
        const newShop = new Shop( { name, address } );
        const savedShop = await newShop.save();
        res.status(201).json(savedShop);
    } catch (error){
        next(error);
    }
}

//Actualizar una tienda
export async function updateShop(req, res, next){
    try{
        const { id } = req.params;
        const { name, address, products } = req.body;
        const newShopData = { name, address, products };

        const updatedShop = await Shop.findByIdAndUpdate(id, newShopData, { new: true, runValidators: true });

        if (!updatedShop) {
            res.status(404);
            throw new Error("Shop not found");
        }
        
        res.status(201).json(updatedShop);
    } catch (error){
        next(error);
    }
}

//Añade un producto a la tienda
export async function addProductToShop(req, res, next){
    try{
        const { id } = req.params;
        const { productId } = req.body;

        //Hace un push al array de productos de la tienda
        const shop =  await Shop.findByIdAndUpdate(
            id,
            { $addToSet: { products: productId } },
            { new: true, runValidators: true }
        ).populate("products");

        if(!shop){
            res.status(404);
            throw new Error("Shop not found");
        }

        res.status(201).json(shop);       

    } catch(error){
        next(error);
    }
    


}

//Elimina un producto a la tienda
export async function removeProductToShop(req, res, next){
    try{
        const { id } = req.params;
        const { productId } = req.body;

        //Hace un push al array de productos de la tienda
        const shop =  await Shop.findByIdAndUpdate(
            id,
            { $pull: { products: productId } },
            { new: true, runValidators: true }
        ).populate("products")

        if(!shop){
            res.status(404);
            throw new Error("Shop not found");
        }

        res.status(201).json(shop);       

    } catch(error){
        next(error);
    }
}

//Elimina todos los productos de la tienda
export async function clearProductsShop(req, res, next){
    try{
        const { id } = req.params;
        const { productId } = req.body;

        //Hace un push al array de productos de la tienda
        const shop =  await Shop.findByIdAndUpdate(
            id,
            { products: [] },
            { new: true, runValidators: true }
        )

        if(!shop){
            res.status(404);
            throw new Error("Shop not found");
        }

        res.status(201).json(shop);       

    } catch(error){
        next(error);
    }
}


//Eliminar una tienda
export async function deleteShop(req, res, next){
    try{
        const { id } = req.params;

        //Hace un push al array de productos de la tienda
        const deletedShop =  await Shop.findByIdAndDelete(id)

        if(!deletedShop){
            res.status(404);
            throw new Error("Shop not found");
        }

        res.status(201).json({message: "Shop deleted successful"});       

    } catch(error){
        next(error);
    }
}