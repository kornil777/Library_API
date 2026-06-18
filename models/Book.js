import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название обязательно'],
    minlength: [2, 'Название должно быть не менее 2 символов'],
    maxlength: [100, 'Название не должно превышать 100 символов'],
    trim: true,
  },
  author: {
    type: String,
    required: [true, 'Автор обязателен'],
    minlength: [2, 'Имя автора должно быть не менее 2 символов'],
    maxlength: [50, 'Имя автора не должно превышать 50 символов'],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, 'Год выпуска обязателен'],
    min: [1000, 'Год должен быть не менее 1000'],
    max: [new Date().getFullYear(), 'Год не может быть в будущем'],
  },
}, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);
export default Book;