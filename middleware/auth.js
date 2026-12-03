var jwt = require('jsonwebtoken');
var mongoose = require('mongoose');
var User = require('../models/user');

async function requireAuth(req, res, next) {
    if (!process.env.JWT_SECRET) {
        return res.status(503).json({
            message: 'Authentication is not configured.'
        });
    }

    var authorization = req.get('Authorization') || '';
    var match = authorization.match(/^Bearer (\S+)$/i);

    if (!match) {
        return res.status(401).json({
            message: 'Please log in to continue.'
        });
    }

    var payload;

    try {
        payload = jwt.verify(match[1], process.env.JWT_SECRET, {
            algorithms: ['HS256'],
            issuer: 'campus-food-guide',
            audience: 'campus-food-guide-client'
        });
    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired token. Please log in again.'
        });
    }

    if (typeof payload.sub !== 'string' ||
        !/^[a-f0-9]{24}$/i.test(payload.sub)) {
        return res.status(401).json({
            message: 'Invalid token. Please log in again.'
        });
    }

    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            message: 'Database unavailable. Please try again later.'
        });
    }

    try {
        var user = await User.findById(payload.sub);

        if (!user) {
            return res.status(401).json({
                message: 'Account not found. Please log in again.'
            });
        }

        req.user = user;
        next();
    } catch (err) {
        next(err);
    }
}

module.exports = requireAuth;