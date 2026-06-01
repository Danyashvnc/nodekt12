const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

const products = [
  { id: 1, name: "iPhone 13", price: 450, inStock: true },
  { id: 2, name: "Samsung Galaxy S22", price: 380, inStock: true },
  { id: 3, name: "Xiaomi Redmi Note 12", price: 190, inStock: false },
  { id: 4, name: "Google Pixel 7", price: 410, inStock: true },
];

app.get("/", (req, res) => {
  res.render("index", {
    title: "Каталог товаров",
    user: "Tristan",
    products: products,
  });
});

app.get("/product/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  res.render("product", {
    title: product ? product.name : "Товар не найден",
    product: product,
  });
});

app.listen(PORT, () => {
  console.log(`EJS-приложение запущено: http://localhost:${PORT}`);
});
