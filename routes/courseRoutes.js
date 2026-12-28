const express = require('express');
const courseController = require('./../controllers/courseController');
const authController = require('./../controllers/authController');
const router = express.Router();

// router.param('id', courseController.checkID);

router
  .route('/top-3-cheap')
  .get(courseController.aliasTopCourses, courseController.getAllCourses);

router.route('/course-stats').get(courseController.getCourseStats);

router
  .route('/')
  .get(authController.protect, courseController.getAllCourses)
  .post(courseController.createCourse);

router
  .route('/:id')
  .get(courseController.getCourse)
  .patch(courseController.updateCourse)
  .delete(
    authController.protect,
    authController.restrictTo('admin', 'instructor'),
    courseController.deleteCourse,
  );

module.exports = router;
