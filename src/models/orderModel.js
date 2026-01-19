import { Schema } from "mongoose";
import mongoose from "mongoose";

const orderSchema = new Schema(
    {
            customerName: {
                type: String,
                required: [true, "El nombre del cliente es obligatorio"],
            },
            customerEmail: {
                type: String,
                required: [true, "El email del cliente es obligatorio"],
            },

        products: [
            {
                product: {                
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: [true, "El producto es obligatorio"],
                },
                quantity: {
                    type: Number,
                    required: [true, "La cantidad es obligatoria"],
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);            
export const Order = mongoose.model("Order", orderSchema);   


export default Order;

