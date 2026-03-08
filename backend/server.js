import express from "express";
import process from "process"
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 9000;
const DATA_DIR = path.join(__dirname, "data");

// Middleware
app.use(cors());
app.use(express.json());

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Data file paths
const DATA_FILE = path.join(DATA_DIR, "store.json");

// Initialize data if not exists
const initializeData = () => {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      products: [],
      sales: [],
      nextProductId: 1,
      nextSaleId: 1,
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
};

// Read data from file
const readData = () => {
  initializeData();
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
};

// Write data to file
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Routes

// Get all data
app.get("/api/data", (req, res) => {
  const data = readData();
  res.json(data);
});

// Get all products
app.get("/api/products", (req, res) => {
  const data = readData();
  res.json(data.products);
});

// Add product
app.post("/api/products", (req, res) => {
  const data = readData();
  const { name, buyPrice, sellPrice, qty, category, sku, image } = req.body;

  if (!name || !buyPrice || !sellPrice || !qty) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newProduct = {
    id: data.nextProductId++,
    name,
    buyPrice: Number(buyPrice),
    sellPrice: Number(sellPrice),
    qty: Number(qty),
    category: category || "",
    sku: sku || "",
    image: image || null,
  };

  data.products.push(newProduct);
  writeData(data);
  res.status(201).json(newProduct);
});

// Update product
app.put("/api/products/:id", (req, res) => {
  const data = readData();
  const { id } = req.params;
  const { name, buyPrice, sellPrice, qty, category, sku, image } = req.body;

  const product = data.products.find((p) => p.id === Number(id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  if (name) product.name = name;
  if (buyPrice !== undefined) product.buyPrice = Number(buyPrice);
  if (sellPrice !== undefined) product.sellPrice = Number(sellPrice);
  if (qty !== undefined) product.qty = Number(qty);
  if (category !== undefined) product.category = category;
  if (sku !== undefined) product.sku = sku;
  if (image !== undefined) product.image = image;

  writeData(data);
  res.json(product);
});

// Delete product
app.delete("/api/products/:id", (req, res) => {
  const data = readData();
  const { id } = req.params;

  const index = data.products.findIndex((p) => p.id === Number(id));
  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  data.products.splice(index, 1);
  writeData(data);
  res.json({ success: true });
});

// Get all sales
app.get("/api/sales", (req, res) => {
  const data = readData();
  res.json(data.sales);
});

// Record sale
app.post("/api/sales", (req, res) => {
  const data = readData();
  const { productId, qty } = req.body;

  if (!productId || !qty) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const product = data.products.find((p) => p.id === Number(productId));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  if (product.qty < Number(qty)) {
    return res.status(400).json({ error: "Insufficient stock" });
  }

  product.qty -= Number(qty);

  const sale = {
    id: data.nextSaleId++,
    productId: Number(productId),
    productName: product.name,
    qty: Number(qty),
    buyPrice: product.buyPrice,
    sellPrice: product.sellPrice,
    profit: (product.sellPrice - product.buyPrice) * Number(qty),
    date: new Date().toISOString().split("T")[0],
  };

  data.sales.push(sale);
  writeData(data);
  res.status(201).json(sale);
});

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});
