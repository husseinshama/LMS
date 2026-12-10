const express = require('express');
const fs = require('fs');

const app = express();

const courses = JSON.parse(
  fs.readFileSync(`${__dirname}/dev-data/data/courses-simple-data.json`),
);

app.get('/api/v1/courses', (req, res) => {
  res.status(200).json({
    status: 'success',
    result: courses.length,
    data: {
      courses,
    },
  });
});

const port = 8000;
app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});
