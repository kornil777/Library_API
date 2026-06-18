const notFound = (req, res, next) => {
  res.status(404).json({ message: 'Запрашиваемый ресурс не найден' });
};

export default notFound;