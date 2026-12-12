const express = require('express');
const fs = require('fs');
const morgan = require('morgan');

const app = express();

app.use(morgan('dev'));
app.use(express.json());

const courses = JSON.parse(
  fs.readFileSync(`${__dirname}/dev-data/data/courses-simple-data.json`),
);

const getAllCourses = (req, res) => {
  res.status(200).json({
    status: 'success',
    result: courses.length,
    data: {
      courses,
    },
  });
};
const getCourse = (req, res) => {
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
};
const createCourse = (req, res) => {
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
};
const updateCourse = (req, res) => {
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
};
const deleteCourse = (req, res) => {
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
};

const getAllUsers = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: '<USERS>',
    },
  });
};

const getUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: '<USER>',
    },
  });
};

const createUser = (req, res) => {
  res.status(201).json({
    status: 'success',
    data: {
      message: '<USER-CREATD',
    },
  });
};

const updateUser = (req, res) => {
  res.status(201).json({
    status: 'success',
    data: {
      message: '<USER-UPDATED',
    },
  });
};
const deleteUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: '<USER-DELETED',
    },
  });
};

app.route('/api/v1/courses').get(getAllCourses).post(createCourse);
app
  .route('/api/v1/courses/:id')
  .get(getCourse)
  .patch(updateCourse)
  .delete(deleteCourse);

app.route('/api/v1/users').get(getAllUsers).post(createUser);
app
  .route('/api/v1/users/:id')
  .get(getUser)
  .patch(updateUser)
  .delete(deleteUser);

const port = 8000;
app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});
