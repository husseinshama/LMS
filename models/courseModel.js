const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'The couse must have a name'],
    unique: true,
  },

  description: String,

  rating: Number,

  price: {
    type: Number,
    required: [true, 'The course must have a price'],
  },
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
