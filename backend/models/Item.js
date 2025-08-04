const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  category: { type: String, required: true, enum: ['lost', 'found'] },
  location: { type: String, required: true },
  status: { 
    type: String, 
    default: 'Reported', 
    enum: ['Reported', 'Found', 'Claimed', 'Resolved'] 
  },
  date: { type: Date, default: Date.now },
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  image: String,
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Item', itemSchema);