var express = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
var User = require('../models/user');
var requireAuth = require('../middleware/auth');

var router = express.Router();

// Register an account.
router.post('/register', async function(req, res, next) {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                message: 'Database unavailable. Please try again later.'
            });
        }

        var username = req.body.username;
        var password = req.body.password;

        if (typeof username !== 'string' ||
            typeof password !== 'string') {
            return res.status(400).json({
                message: 'Username and password are required.'
            });
        }

        username = username.trim().toLowerCase();

        if (!/^[a-z0-9_]{3,50}$/.test(username)) {
            return res.status(400).json({
                message: 'Username must contain 3–50 letters, numbers, or underscores.'
            });
        }

        if (password.length < 12 ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({
                message: 'Password must contain at least 12 characters and be no more than 72 bytes.'
            });
        }

        await User.init();

        var passwordHash = await bcrypt.hash(password, 12);

        var user = await User.create({
            username: username,
            passwordHash: passwordHash
        });

        return res.status(201).json({
            message: 'Account created successfully.',
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Username is unavailable.'
            });
        }

        next(err);
    }
});

// Log in and issue a JWT.
router.post('/login', async function(req, res, next) {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                message: 'Database unavailable. Please try again later.'
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(503).json({
                message: 'Authentication is not configured.'
            });
        }

        var username = req.body.username;
        var password = req.body.password;

        if (typeof username !== 'string' ||
            typeof password !== 'string') {
            return res.status(400).json({
                message: 'Username and password are required.'
            });
        }

        username = username.trim().toLowerCase();

        if (!/^[a-z0-9_]{3,50}$/.test(username) ||
            password.length < 12 ||
            Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(401).json({
                message: 'Invalid username or password.'
            });
        }

        var user = await User.findOne({
            username: username
        }).select('+passwordHash');

        var validPassword = user
            ? await bcrypt.compare(password, user.passwordHash)
            : false;

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid username or password.'
            });
        }

        var token = jwt.sign(
            {},
            process.env.JWT_SECRET,
            {
                algorithm: 'HS256',
                subject: user._id.toString(),
                issuer: 'campus-food-guide',
                audience: 'campus-food-guide-client',
                expiresIn: '1h'
            }
        );

        return res.json({
            message: 'Login successful.',
            token: token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (err) {
        next(err);
    }
});

// Return the currently authenticated user.
router.get('/me', requireAuth, function(req, res) {
    res.json({
        user: {
            id: req.user._id,
            username: req.user.username
        }
    });
});

module.exports = router;