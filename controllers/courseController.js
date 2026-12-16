// const fs = require('fs');
const Course = require('./../models/courseModel');

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json({
      status: 'success',
      data: {
        courses,
      },
    });
  } catch (err) {
    res.status(401).json({
      status: 'fail',
      message: err,
    });
  }
};
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    res.status(200).json({
      status: 'success',
      data: {
        course,
      },
    });
  } catch (err) {
    res.status(401).json({
      status: 'success',
      message: err.message,
    });
  }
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
