// const fs = require('fs');
const Course = require('./../models/courseModel');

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
  // res.status(200).json({
  //   status: 'success',
  //   result: courses.length,
  //   data: {
  //     courses,
  //   },
  // });
};
exports.getCourse = (req, res) => {
  // const id = req.params.id * 1;
  // const course = courses.find((el) => el.id === id);

  // res.status(200).json({
  //   status: 'success',
  //   data: {
  //     course,
  //   },
  // });
};
exports.createCourse = async (req, res) => {
  try {
    const newCourse = await Course.create(req.body);
    res.status(201).json({
      status: 'success',
      data: {
        course: newCourse,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: 'Invalid data sent!',
    });
  }
};
exports.updateCourse = (req, res) => {
  // res.status(200).json({
  //   status: 'success',
  //   data: {
  //     course: '<Updated>',
  //   },
  // });
};
exports.deleteCourse = (req, res) => {
  // res.status(200).json({
  //   status: 'success',
  //   message: 'Deleted',
  // });
};
