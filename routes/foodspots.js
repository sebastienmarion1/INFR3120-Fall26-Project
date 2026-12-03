var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');
var FoodSpot = require('../models/foodspot');
var requireAuth = require('../middleware/auth');

router.get('/add', function(req, res) {
    res.render('addFoodSpot');
});

router.post('/add', async function(req, res) {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).send(
                'Database unavailable. Please try again later.'
            );
        }

        var foodSpot = new FoodSpot({
            name: req.body.name,
            location: req.body.location,
            foodType: req.body.foodType,
            priceRange: req.body.priceRange
        });

        if (req.body.rating) {
            foodSpot.rating = Number(req.body.rating);
        }

        await foodSpot.save();

        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving food spot.');
    }
});

router.get('/edit/:id', requireAuth, async function(req, res, next) {
    try {

    // Gets the ID of the food spot
    var id = req.params.id;
    var foodSpotToEdit = await FoodSpot.findById(id);

    if (!foodSpotToEdit) {
        return res.status(404).send('Food spot not found.');
    }

    res.render('editFoodSpot', {
        title: 'Edit Food Spot',
        foodSpot: foodSpotToEdit
    });

    } catch(error) {
        next(error);
    }
});

//Updates an existing food spot

router.post('/edit/:id', requireAuth, async function(req, res, next) {
    try {
        var id = req.params.id;

        var updatedFoodSpot = {
            name: req.body.name,
            location: req.body.location,
            foodType: req.body.foodType,
            priceRange: req.body.priceRange
        };

        if (req.body.rating) {
            updatedFoodSpot.rating = Number(req.body.rating);
        }

        var foodSpot = await FoodSpot.findByIdAndUpdate(
            id,
            updatedFoodSpot,
            {runValidators: true}
        );

        if(!foodSpot) {
            return res.status(404).send('Food spot not found.');
        }

        res.redirect('/');
    } catch (error) {
        next(error);
    }
});

router.post('/delete/:id', requireAuth, async function(req, res, next) {
    try {
        var id = req.params.id;
        var result = await FoodSpot.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            return res.status(404).send('Food spot not found.');
        }

        res.redirect('/');
    } catch (error) {
        next(error);
    }
});

router.get('/api', async function(req, res, next) {
    try {
        var foodSpotList = await FoodSpot.find();
        res.json(foodSpotList);

    } catch (error) {
        next(error);
    }
});

router.post('/api',  async function(req, res, next) {
    try {
        if(mongoose.connection.readyState !== 1) {
            return res.status(503).json({ error: 'Database unavailable. Please try again later.' });
        }

        var foodSpot = new FoodSpot({
            name: req.body.name,
            location: req.body.location,
            foodType: req.body.foodType,
            priceRange: req.body.priceRange,
            rating: req.body.rating
        });

        await foodSpot.save();
        
        res.status(201).json(foodSpot);

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        next(error);
    }

});

router.put('/api/:id', requireAuth, async function(req, res, next) {
    try {
        var id = req.params.id;

        var updatedFoodSpot = {
            name: req.body.name,
            location: req.body.location,
            foodType: req.body.foodType,
            priceRange: req.body.priceRange,
            rating: req.body.rating
        };

        var foodSpot = await FoodSpot.findByIdAndUpdate(
            id,
            updatedFoodSpot,
            {
                new: true,
                runValidators: true
            }
        );

        if(!foodSpot) {
            return res.status(404).json({
                message: 'Food spot not found.'
            });
        }

        res.json(foodSpot);
    } catch (error) {
        if (error.name === 'CastError' ||error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        next(error);
    }
});

router.delete('/api/:id', requireAuth, async function(req, res, next) {
    try {
        var id = req.params.id;
        var result = await FoodSpot.findByIdAndDelete({ _id: id });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'Food spot not found.'
            });
        }

        res.json({
            message: 'Food spot deleted successfully.'
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid food spot ID.'
            });
        }
        next(error);
    }
});

module.exports = router;