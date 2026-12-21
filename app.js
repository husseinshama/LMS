const express = require('express');
const courseRouter = require('./routes/courseRoutes');
const userRouter = require('./routes/userRoutes');
const morgan = require('morgan');

const app = express();

app.set('query parser', 'extended');

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());

app.use('/api/v1/courses', courseRouter);
app.use('/api/v1/users', userRouter);

// app.all('/{*splat}', (req, res) => {
//   res.status(404).json({
//     status: 'fail',
//     message: `Can't find ${req.originalUrl} on this server! `,
//   });
// });
module.exports = app;
