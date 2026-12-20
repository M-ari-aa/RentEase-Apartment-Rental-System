const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser
} = require('../controllers/authController');

const {
    protect,
    allowRoles
} = require('../middleware/authMiddleware');

router.post('/register', registerUser);

router.post('/login', loginUser);

router.get('/test', protect, (req, res) => {
    res.json({
        message: 'Authentication successful',
        user: req.user
    });
});

module.exports = router;