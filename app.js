var createError = require('http-errors');
var express = require('express');
const { engine } = require('express-handlebars');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
let especieRouter = require('./routes/especies')

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
const partialsDir_vc = path.join(__dirname, 'views/partials');
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'layout', 
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: partialsDir_vc
}));
app.set('view engine', 'hbs');
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use(especieRouter);
app.use('/api', especieRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use((err, req, res, next)=> {
  const statusCode = err.status || 500;

  // 1. Crea un objeto de vista "limpio" y seguro
  const errorViewModel = {
    // Pasa el mensaje de error
    message: err.message,
    
    // Pasa el status explícitamente como una propiedad "propia"
    status: statusCode, 
    
    // Solo pasa el stack si estás en modo de desarrollo
    stack: req.app.get('env') === 'development' ? err.stack : ''
  };

  // 2. Establece las variables locales para la plantilla
  res.locals.message = errorViewModel.message;
  res.locals.error = errorViewModel; // <-- ¡AQUÍ ESTÁ EL CAMBIO!

  // 3. Renderiza la página de error
  res.status(statusCode);
  res.render('error');
});

module.exports = app;
