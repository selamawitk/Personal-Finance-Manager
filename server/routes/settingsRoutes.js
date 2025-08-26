const express = require('express');
const router = express.Router();
const { updatePreferences, logout } = require('../controllers/settingsController');
const protect = require('../middleware/authMiddleware');

router.put('/preferences', protect, updatePreferences);


router.post('/logout', protect, logout);

module.exports = router;
