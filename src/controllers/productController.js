const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get Products with Pagination & Filtering
exports.getAllProducts = async (req, res) => {
    try {
        const { page = 1, limit = 5, category } = req.query;
        const skip = (page - 1) * limit;

        const products = await prisma.product.findMany({
            where: category ? { category: category } : {},
            skip: parseInt(skip),
            take: parseInt(limit),
        });

        res.json({ page, limit, data: products });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create Product
exports.createProduct = async (req, res) => {
    const { name, price, category } = req.body;
    try {
        const product = await prisma.product.create({
            data: { name, price, category }
        });
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};