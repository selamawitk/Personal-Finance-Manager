const Budget = require('../models/Budget');

// Create a budget
exports.createBudget = async (req, res) => {
  try {
    const { category, limit, period } = req.body;

    const budget = new Budget({
      user: req.user._id,
      category,
      limit,
      period,
    });

    await budget.save();
    res.status(201).json(budget);
  } catch (err) {
    console.error('Error creating budget:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all budgets for logged-in user
exports.getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user._id });
    res.json(budgets);
  } catch (err) {
    console.error('Error fetching budgets:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a budget
exports.updateBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, limit, spent, period } = req.body;

    const budget = await Budget.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { category, limit, spent, period },
      { new: true }
    );

    if (!budget) return res.status(404).json({ message: 'Budget not found' });

    res.json(budget);
  } catch (err) {
    console.error('Error updating budget:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a budget
exports.deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;

    const budget = await Budget.findOneAndDelete({ _id: id, user: req.user._id });
    if (!budget) return res.status(404).json({ message: 'Budget not found' });

    res.json({ message: 'Budget deleted' });
  } catch (err) {
    console.error('Error deleting budget:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
