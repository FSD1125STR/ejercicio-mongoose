import mongoose from "mongoose";

const shopSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "El nombre de la tienda es obligatorio"],
            minLength: [3, "El nombre de la tienda debe tener al menos 3 caracteres"],
            lowercase: true,
        },
        address: {
            type: String,
            required: [true, "La dirección de la tienda es obligatoria"],
            minLength: [5, "La dirección de la tienda debe tener al menos 5 caracteres"],
            lowercase: true,
        },
        products: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product'
            }
        ]
    },
    { timestamps: true }
);

export const Shop = mongoose.model("Shop", shopSchema);