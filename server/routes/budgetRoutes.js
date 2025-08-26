const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  createBudget,
  getBudgets,
  updateBudget,
  deleteBudget,
} = require('../controllers/budgetController');

// All routes require login
router.use(authMiddleware);

// Budget routes
router.post('/', createBudget);         // Add new budget
router.get('/', getBudgets);            // Get all budgets
router.put('/:id', updateBudget);       // Update budget by ID
router.delete('/:id', deleteBudget);    // Delete budget by ID

module.exports = router;
