const createError_vc = require('http-errors');
const express = require('express');
const { engine: engine_vc } = require('express-handlebars'); // Así se importa con 'require'
const path_vc = require('path');
const cookieParser_vc = require('cookie-parser');
const logger_vc = require('morgan');

const indexRouter_vc = require('./routes/index'); 
const usersRouter_vc = require('./routes/users'); 
const especieRouter_vc = require('./routes/especies'); 

const app_vc = express();

// view engine setup
app_vc.set('views', path_vc.join(__dirname, 'views'));
const partialsDir_vc = path_vc.join(__dirname, 'views/partials');

app_vc.engine('hbs', engine_vc({
    extname: '.hbs',
    defaultLayout: 'layout', 
    layoutsDir: path_vc.join(__dirname, 'views/layouts'),
    partialsDir: partialsDir_vc
}));

app_vc.set('view engine', 'hbs');

app_vc.use(logger_vc('dev'));
app_vc.use(express.json());
app_vc.use(express.urlencoded({ extended_vc: false }));
app_vc.use(cookieParser_vc());
app_vc.use(express.static(path_vc.join(__dirname, 'public')));

app_vc.use('/', indexRouter_vc);
app_vc.use('/users', usersRouter_vc);
app_vc.use(especieRouter_vc);
app_vc.use('/api', especieRouter_vc);

// catch 404 and forward to error handler
app_vc.use((req_vc, res_vc, next_vc) => {
  next_vc(createError_vc(404));
});

// error handler
app_vc.use((err_vc, req_vc, res_vc, next_vc) => {
  const statusCode_vc = err_vc.status || 500;

  const errorViewModel_vc = {
    message_vc: err_vc.message,
    status_vc: statusCode_vc,
    stack_vc: req_vc.app.get('env') === 'development' ? err_vc.stack : ''
  };

  res_vc.locals.message_vc = errorViewModel_vc.message_vc;
  res_vc.locals.error_vc = errorViewModel_vc;

  res_vc.status(statusCode_vc);
  res_vc.render('error');
});

module.exports = app_vc;