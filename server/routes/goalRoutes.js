const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  createGoal,
  getGoals,
  updateGoal,
  deleteGoal,
} = require('../controllers/goalController');

router.use(authMiddleware);

// Goal routes
router.post('/', createGoal);         // Add new goal
router.get('/', getGoals);            // Fetch all goals
router.put('/:id', updateGoal);       // Update a goal
router.delete('/:id', deleteGoal);    // Delete a goal

module.exports = router;
