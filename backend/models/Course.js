const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructor: { type: String, required: true },
  capacity: { type: Number, required: true },
  enrolledCount: { type: Number, default: 0 },
  imageUrl: { type: String, default: 'https://via.placeholder.com/300x200?text=Course' }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
