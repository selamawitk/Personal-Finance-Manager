const express = require('express');
const { getSummary, getCategories } = require('../controllers/reportController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', auth, getSummary);
router.get('/categories', auth, getCategories);

module.exports = router;
