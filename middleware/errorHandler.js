const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // логируем ошибку для отладки

  // Ошибка валидации Mongoose
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  // Дублирование ключа (unique)
  if (err.code === 11000) {
    return res.status(400).json({ message: 'Дублирование уникального поля' });
  }

  // Все остальные ошибки
  res.status(500).json({ message: 'Внутренняя ошибка сервера' });
};

export default errorHandler;