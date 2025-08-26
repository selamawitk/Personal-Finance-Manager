const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
  filterTransactions
} = require('../controllers/transactionController');

router.use(auth);

router.get('/', getTransactions);
router.post('/', addTransaction);
router.get('/filter', filterTransactions);
router.delete('/:id', deleteTransaction);

module.exports = router;
