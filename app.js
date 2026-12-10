const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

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

app.get('/api/v1/courses/:id', (req, res) => {
  const id = req.params.id * 1;
  const course = courses.find((el) => el.id === id);

  if (!course) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      course,
    },
  });
});

app.post('/api/v1/courses', (req, res) => {
  const newId = courses[courses.length - 1].id + 1;
  const newCourse = Object.assign({ id: newId }, req.body);

  courses.push(newCourse);
  fs.writeFile(
    `${__dirname}/dev-data/data/courses-simple-data.json`,
    JSON.stringify(courses),
    (err) => {
      res.status(201).json({
        status: 'success',
        data: {
          course: newCourse,
        },
      });
    },
  );
});

app.patch('/api/v1/courses/:id', (req, res) => {
  if (req.params.id * 1 > courses.length) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      course: '<Updated>',
    },
  });
});

app.delete('/api/v1/courses/:id', (req, res) => {
  if (req.params.id * 1 > courses.length) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }

  res.status(200).json({
    status: 'success',
    message: 'Deleted',
  });
});

const port = 8000;
app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});
