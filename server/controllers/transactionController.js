const Transaction = require('../models/Transaction');

// Get all transactions for logged-in user
exports.getTransactions = async (req, res, next) => {
  try {
    const txs = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
    res.json(txs);
  } catch (err) {
    next(err);
  }
};

// Add a new transaction
exports.addTransaction = async (req, res, next) => {
  try {
    const { amount, type, category, date, note } = req.body;

    if (!amount || !type || !category || !date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const tx = await Transaction.create({
      amount,
      type,
      category,
      date,
      note,
      user: req.user._id
    });

    res.status(201).json(tx);
  } catch (err) {
    next(err);
  }
};

// Delete a transaction by ID
exports.deleteTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
};

// Filter transactions by type/category (optional)
exports.filterTransactions = async (req, res, next) => {
  try {
    const { type, category } = req.query;
    const filter = { user: req.user._id };
    if (type) filter.type = type;
    if (category) filter.category = category;

    const txs = await Transaction.find(filter).sort({ date: -1 });
    res.json(txs);
  } catch (err) {
    next(err);
  }
};
