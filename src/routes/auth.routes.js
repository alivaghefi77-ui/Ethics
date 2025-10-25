const express = require('express');
const { register, login, refreshToken } = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth.middleware');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);

// Protected route example
router.get('/protected', verifyToken, (req, res) => {
    res.json({ message: 'Access granted to protected route', userId: req.user.userId });
});

module.exports = router;