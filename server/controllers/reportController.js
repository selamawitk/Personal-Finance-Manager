const Transaction = require('../models/Transaction');

// Summary report
const getSummary = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const transactions = await Transaction.find({ user: userId });

    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    res.json({
      totalIncome: income,
      totalExpense: expense,
      net: income - expense
    });
  } catch (err) {
    next(err);
  }
};

// Category breakdown
const getCategories = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const transactions = await Transaction.find({ user: userId });

    const categoryBreakdown = {};
    transactions.forEach(t => {
      if (!categoryBreakdown[t.category]) categoryBreakdown[t.category] = 0;
      categoryBreakdown[t.category] += t.amount;
    });

    res.json({ categoryBreakdown });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSummary, getCategories };
