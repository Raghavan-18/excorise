import mongoose from 'mongoose';

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  rewardXP: { type: Number, default: 100 },
  category: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Challenge', challengeSchema);
