import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3005;

// Подключение к MongoDB
connectDB();

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // разрешаем localhost
app.use(express.json());

// Логирование всех запросов (вывод originalUrl)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Роуты
app.use("/users", userRoutes);
app.use("/books", bookRoutes);

// Обработка 404 для несуществующих роутов
app.use(notFound);

// Центральный обработчик ошибок
app.use(errorHandler);

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
