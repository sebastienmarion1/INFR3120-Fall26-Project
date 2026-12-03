var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');
var FoodSpot = require('../models/foodspot');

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

router.get('/edit/:id', async function(req, res, next) {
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

router.post('/edit/:id', async function(req, res, next) {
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

router.post('/delete/:id', async function(req, res, next) {
    try {
        var id = req.params.id;
        var result = await FoodSpot.findByIdAndDelete({ _id: id });

        if (result.deletedCount === 0) {
            return res.status(404).send('Food spot not found.');
        }

        res.redirect('/');
    } catch (error) {
        next(error);
    }
});


module.exports = router;