const Goal = require('../models/Goal');

// Create a new goal
exports.createGoal = async (req, res) => {
  try {
    const { title, goalAmount, targetDate } = req.body;

    const goal = new Goal({
      user: req.user._id,
      title,
      goalAmount,
      targetDate,
    });

    await goal.save();
    res.status(201).json(goal);
  } catch (err) {
    console.error('Error creating goal:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all goals for the logged-in user
exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id });
    res.json(goals);
  } catch (err) {
    console.error('Error fetching goals:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a goal (e.g., Add Funds)
exports.updateGoal = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, goalAmount, savedAmount, targetDate } = req.body;

    const goal = await Goal.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { title, goalAmount, savedAmount, targetDate },
      { new: true }
    );

    if (!goal) return res.status(404).json({ message: 'Goal not found' });

    res.json(goal);
  } catch (err) {
    console.error('Error updating goal:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a goal
exports.deleteGoal = async (req, res) => {
  try {
    const { id } = req.params;

    const goal = await Goal.findOneAndDelete({ _id: id, user: req.user._id });
    if (!goal) return res.status(404).json({ message: 'Goal not found' });

    res.json({ message: 'Goal deleted' });
  } catch (err) {
    console.error('Error deleting goal:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
