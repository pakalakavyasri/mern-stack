const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    duration: { type: String, required: true },
    thumbnail: { type: String }, // URL to image
    price: { type: Number, default: 0 },
    category: { type: String },
    videoUrl: { type: String },
    documentUrl: { type: String },
    quiz: [{
        question: { type: String, required: true },
        options: [{ type: String }],
        correctAnswer: { type: String, required: true }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);
