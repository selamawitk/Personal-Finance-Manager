const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  dob: Date,
  preferences: {
    theme: { type: String, default: 'light' }, // 'light' or 'dark'
    notifications: {
      budgetAlert: { type: Boolean, default: true },
      paymentReminder: { type: Boolean, default: true }
    },
    currency: { type: String, default: 'USD' }
  },
  tokens: [{ token: String }] // optional if you want to track active sessions
});

module.exports = mongoose.model('User', userSchema);
