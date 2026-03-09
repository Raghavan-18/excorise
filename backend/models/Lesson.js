import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true }, // e.g., 'Ecosystems', 'Climate Change'
  rewardPoints: { type: Number, default: 20 },
  quiz: {
    questions: [{
      question: { type: String, required: true },
      options: [{ type: String, required: true }],
      correctAnswer: { type: Number, required: true } // Index of options
    }],
    rewardXP: { type: Number, default: 50 }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Lesson', lessonSchema);
