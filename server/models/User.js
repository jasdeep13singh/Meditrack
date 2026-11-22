const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    reminderPreferences: {
      browser: { type: Boolean, default: true },
      email: { type: Boolean, default: true },
      leadMinutes: { type: Number, default: 15, min: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);