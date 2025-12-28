const mongoose = require('mongoose');

const UserProgressSchema = new mongoose.Schema({
  userId: String,
  assignmentId: mongoose.Schema.Types.ObjectId,
  sqlQuery: String,
  lastAttempt: Date,
  isCompleted: Boolean,
  attemptCount: Number,
});

module.exports = mongoose.model('UserProgress', UserProgressSchema);
