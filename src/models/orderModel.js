import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
    {
        products: [
            {
                product :{
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true,
                },
                quantity: {
                    type: Number,
                    min: [1, "Debe comprar mínimo una unidad del producto"],
                    required: true
                }
            }
            
        ],
        shop: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Shop',
            lowercase: true,
            required: true,
        }
    },

    { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
