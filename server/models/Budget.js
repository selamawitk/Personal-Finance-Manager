const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    limit: {
      type: Number,
      required: true,
    },
    spent: {
      type: Number,
      default: 0,
      validate: {
        validator: function (value) {
          return value <= this.limit;
        },
        message: 'Spent amount cannot exceed budget limit',
      },
    },
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'yearly'],
      default: 'monthly',
    },
  },
  { timestamps: true }
);

BudgetSchema.virtual('remaining').get(function () {
  return this.limit - this.spent;
});

BudgetSchema.methods.isOverspent = function () {
  return this.spent > this.limit;
};

module.exports = mongoose.model('Budget', BudgetSchema);
