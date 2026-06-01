const express = require("express");
const path = require("path");

const app = express();
const PORT = 3002;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

const courses = [
  { id: 1, title: "Основы Node.js", level: "Начальный", hours: 24 },
  { id: 2, title: "Express и REST API", level: "Средний", hours: 36 },
  { id: 3, title: "Шаблонизаторы EJS и Pug", level: "Средний", hours: 12 },
  { id: 4, title: "Базы данных и Sequelize", level: "Продвинутый", hours: 40 },
];

app.get("/", (req, res) => {
  res.render("index", {
    title: "Главная",
    heading: "Учебный центр Pug",
    courses: courses,
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    title: "О нас",
    heading: "О нашем центре",
  });
});

app.listen(PORT, () => {
  console.log(`Pug-приложение запущено: http://localhost:${PORT}`);
});
