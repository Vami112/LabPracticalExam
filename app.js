const express = require("express");
const mongoose = require("mongoose");
const Product = require("./src/models/Product");

const app = express();
app.use(express.json()); 

mongoose.connect("mongodb://127.0.0.1:27017/testDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));



app.post("/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        const saved = await product.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/products/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(product);
    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
});


app.put("/products/:id", async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
});


app.delete("/products/:id", async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});