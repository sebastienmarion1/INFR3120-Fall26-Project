require('dotenv').config();

var mongoose = require('mongoose');
var db = require('./config/db');

if (db.URI) {
  mongoose.connect(db.URI)
    .then(function() {
      console.log('Connected to Campus Food Guide MongoDB database');
    })
    .catch(function(err) {
      console.error('MongoDB connection error:', err.message);
    });
} else {
  console.log('MongoDB connection skipped for local testing');
}

var createError = require('http-errors');
var express = require('express');
var cors = require('cors');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var foodSpotsRouter = require('./routes/foodspots');
var authRouter = require('./routes/auth');

var app = express();
app.use(cors({
  origin: ['http://localhost:4200', 'https://campus-food-guide-frontend.onrender.com']
}));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/foodspots', foodSpotsRouter);
app.use('/api/auth', authRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;