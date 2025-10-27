const express = require('express');
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Sample menu items
let menu = [
    { id: 1, name: "Paneer Butter Masala", category: "Main Course", price: 250 },
    { id: 2, name: "Veg Biryani", category: "Main Course", price: 180 },
    { id: 3, name: "Gulab Jamun", category: "Dessert", price: 80 }
];

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Hotel Menu Management API");
});

// Get all menu items
app.get("/menu", (req, res) => {
    res.json(menu);
});

// Get a single menu item by ID
app.get("/menu/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = menu.find(m => m.id === id);

    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ msg: "Menu item not found" });
    }
});

// Add a new menu item
app.post("/menu", (req, res) => {
    const { id, name, category, price } = req.body;
    const newItem = { id, name, category, price };
    menu.push(newItem);
    res.json({ item: newItem, msg: "Menu item added successfully" });
});

// Update a menu item
app.put("/menu/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name, category, price } = req.body;

    const index = menu.findIndex(m => m.id === id);
    if (index !== -1) {
        menu[index] = { ...menu[index], name, category, price };
        res.json({ updatedItem: menu[index], msg: "Menu item updated successfully" });
    } else {
        res.status(404).json({ msg: "Menu item not found" });
    }
});

// Delete a menu item
app.delete("/menu/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = menu.findIndex(m => m.id === id);

    if (index !== -1) {
        menu.splice(index, 1);
        res.json({ msg: "Menu item deleted successfully" });
    } else {
        res.status(404).json({ msg: "Menu item not found" });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server started at http://localhost:3000");
});
