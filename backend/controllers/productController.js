import Product from "../models/Product.js";
import product from "../models/Product.js";


//dashboard stat cards
export const getDashboardStats = async (req, res) => {
    try {
        const products = await Product.find();

        const totalValue = products.reduce((acc, p) => acc + p.price * p.quantity, 0);
        const totalProducts = products.length;
        const totalLowStock = products.filter(p => p.quantity < 10).length;

        res.json({
            totalValue,
            totalProducts,
            totalLowStock
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};


// CREATE
export const addProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.json(product);
    } catch(error){
        console.error(error);
       res.status(500).json({message: "Server error"});
    }
};


// READ
export const getProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const { search, category } = req.query;

        //dynamic filter
        const filter = {};

        if (search) {
            filter.name = { $regex: search, $options: "i" };
        }

        if (category) {
            filter.category = category;
        }

        const total = await Product.countDocuments(filter);

        const products = await Product.find(filter)
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const result = products.map(p => ({
            ...p.toObject(),
            isLowStock: p.quantity < 10
        }));

        res.json({
            data: result,
            pagination: {
                totalItems: total,
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                limit
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch products" });
    }
};



//gets one product specified
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({message: "product not found"})
        }
        const result = {
            ...product.toObject(),
            isLowstock: product.quantity < 10
        };
        res.json(result);
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Server error"})
    }
}


// UPDATE
export const updateProduct = async (req, res) => {
    try{
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        );
        if(!product){
            return res.status(404).json({message: "Procduct not found"});
        }
        res.json(product);
    }catch(error){
        console.error(error);
        res.status(500).json({message:"Server error"})
    }
};



// DELETE
export const deleteProduct = async (req, res) => {
    try{
        await Product.findByIdAndDelete(req.params.id);

        if (!product){
            return res.status(404).json({message: "Product not found"})
        }
        res.json({message: "Producted Deleted"})
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Server error"})
    }
};
