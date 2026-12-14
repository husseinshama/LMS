const fs = require('fs');

const courses = JSON.parse(
  fs.readFileSync(`${__dirname}/../dev-data/data/courses-simple-data.json`),
);

exports.checkID = (req, res, next, val) => {
  if (req.params.id * 1 > courses.length) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }
  next();
};

exports.checkData = (req, res, next) => {
  if (
    !req.body ||
    !req.body.name ||
    !req.body.duration ||
    !req.body.description
  )
    return res.status(400).json({
      status: 'fail',
      message: 'Missing name or duration or description',
    });

  next();
};

exports.getAllCourses = (req, res) => {
  res.status(200).json({
    status: 'success',
    result: courses.length,
    data: {
      courses,
    },
  });
};
exports.getCourse = (req, res) => {
  const id = req.params.id * 1;
  const course = courses.find((el) => el.id === id);

  res.status(200).json({
    status: 'success',
    data: {
      course,
    },
  });
};
exports.createCourse = (req, res) => {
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
exports.updateCourse = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      course: '<Updated>',
    },
  });
};
exports.deleteCourse = (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Deleted',
  });
};
