const User = require('../models/User');

exports.updatePreferences = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { darkMode, animations, budgetAlert, paymentReminders, currency } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (darkMode !== undefined) user.preferences.darkMode = darkMode;
    if (animations !== undefined) user.preferences.animations = animations;
    if (budgetAlert !== undefined) user.preferences.budgetAlert = budgetAlert;
    if (paymentReminders !== undefined) user.preferences.paymentReminders = paymentReminders;
    if (currency) user.preferences.currency = currency;

    await user.save();
    res.status(200).json({ message: 'Preferences updated', preferences: user.preferences });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const token = req.token;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.tokens = user.tokens.filter(t => t !== token);
    await user.save();

    res.status(200).json({ message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
};
