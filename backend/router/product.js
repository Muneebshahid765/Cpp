const express = require('express');
const router = express.Router();
const User = require('../model/product');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const { body, validationResult } = require("express-validator");


const requireAdmin = require('../middleware/admin.js'); 

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../upload/'));
    },
    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});


const upload = multer({ 
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, 
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only images are allowed!'), false);
        }
    }
});

router.get('/favicon.ico', (req, res) => res.status(204).end());


router.post('/addItem', 
    requireAdmin, 
    upload.single('image'), 
    [
        body("title").isLength({ min: 8 }).withMessage("Title must be at least 8 characters"),
        body("description").isLength({ min: 15 }).withMessage("Description must be at least 15 characters"),
        body("category").isLength({ min: 3 }).withMessage("Category must be at least 3 characters"),
        body("price").isNumeric().withMessage("Price must be a number")
    ], 
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        if (!req.file) {
            return res.status(400).json({ error: "Image file is required" });
        }

        try {
            const product = await User.create({
                title: req.body.title,
                description: req.body.description,
                price: req.body.price,
                image: `/upload/${req.file.filename}`,
                category: req.body.category
            });
            
           return res.status(201).json(product);
        } catch (error) {
            console.error('Error creating product:', error);
             return res.status(500).json({ 
                error: "Internal server error",
                message: error.message 
            });
        }
    }
);


router.get('/fetchitems', async(req, res) => {
    try {
        const products = await User.find({});
        if (!products) {
           return res.status(404).json({ message: 'No products found' });
        }
       return res.status(200).json(products);
    } catch (error) {
        console.log("Error fetching items: ", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
});


router.put('/update/:id', 
    requireAdmin, 
    upload.single('image'), 
    [
        body("title").optional().isLength({ min: 8 }).withMessage("Title must be at least 8 characters"),
        body("description").optional().isLength({ min: 15 }).withMessage("Description must be at least 15 characters"),
        body("price").optional().isNumeric().withMessage("Price must be a number")
    ], 
    async(req, res) => {
        try {
            const { title, description, price, category } = req.body;
            const newItem = {};

            if (title) newItem.title = title;
            if (description) newItem.description = description;
            if (price) newItem.price = price;
            if (category) newItem.category = category;

            const existingProduct = await User.findById(req.params.id);
            if (!existingProduct) {
                return res.status(404).json({ error: "Product not found" });
            }

            if (req.file) {
                newItem.image = `/upload/${req.file.filename}`;
                const oldImagePath = path.join(__dirname, '..', existingProduct.image);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlink(oldImagePath, (err) => {
                        if (err) console.error("Error deleting old image:", err);
                    });
                }
            }
            
            const updatedItem = await User.findByIdAndUpdate(
                req.params.id, 
                { $set: newItem }, 
                { new: true } 
            );
            
            if (!updatedItem) {
                return res.status(404).json({ error: "Could not update the product." });
            }
  
            return res.status(200).json(updatedItem); 
        } catch (error) {
            console.error("Update Error:", error.message);
            res.status(500).json({ error: "Internal server error" });
        }
    }
);


router.delete("/delete/:id", requireAdmin, async (req, res) => {
    try {
        const itemToDelete = await User.findById(req.params.id);
        if (!itemToDelete) {
            return res.status(404).json({ error: "Item not found" });
        }

        if (itemToDelete.image) {
            const imagePath = path.join(__dirname, '..', itemToDelete.image);
            if (fs.existsSync(imagePath)) {
                fs.unlink(imagePath, (err) => {
                    if (err) console.error("Error deleting image file:", err);
                });
            }
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Item deleted successfully"
        });
    } catch (error) {
        console.error("Delete Error:", error.message);
        res.status(500).json({ 
            error: "Internal server error",
            message: error.message 
        });
    }
});

module.exports = router;