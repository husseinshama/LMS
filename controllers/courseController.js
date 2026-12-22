const Course = require('./../models/courseModel');
const ApiFeatures = require('../utils/apiFeatures');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');
exports.aliasTopCourses = (req, res, next) => {
  req.query.limit = '3';
  req.query.sort = '-ratingsAverage,price';
  req.query.fields = 'name,price,ratingsAverage,summary,level';
  next();
};

exports.getAllCourses = catchAsync(async (req, res, next) => {
  // Execute query
  const features = new ApiFeatures(Course.find(), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();
  const courses = await features.query;

  res.status(200).json({
    status: 'success',
    result: courses.length,
    data: {
      courses,
    },
  });
});

exports.getCourse = catchAsync(async (req, res, next) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return next(new AppError('There is no course with that ID', 404));
  }
  res.status(200).json({
    status: 'success',
    data: {
      course,
    },
  });
});
exports.createCourse = catchAsync(async (req, res, next) => {
  const newCourse = await Course.create(req.body);

  res.status(201).json({
    status: 'success',
    data: {
      course: newCourse,
    },
  });
});
exports.updateCourse = catchAsync(async (req, res, next) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!course) {
    return next(new AppError('There is no course with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      course,
    },
  });
});
exports.deleteCourse = catchAsync(async (req, res, next) => {
  const course = await Course.findByIdAndDelete(req.params.id);

  if (!course) {
    return next(new AppError('There is no course with that ID', 404));
  }
  res.status(204).json({
    status: 'success',
  });
});
exports.getCourseStats = catchAsync(async (req, res, next) => {
  const stats = await Course.aggregate([
    {
      $match: {
        status: 'published',
        ratingsAverage: { $gte: 4.5 },
      },
    },
    {
      $addFields: {
        effectivePrice: {
          $cond: {
            if: { $eq: ['$isFree', true] },
            then: 0,
            else: {
              $max: [
                0,
                { $subtract: ['$price', { $ifNull: ['$priceDiscount', 0] }] },
              ],
            },
          },
        },
      },
    },
    {
      $group: {
        _id: { $toUpper: '$level' },
        numCourses: { $sum: 1 },
        numRatings: { $sum: '$ratingsQuantity' },
        totalStudents: { $sum: '$studentsCount' },
        avgRatings: { $avg: '$ratingsAverage' },
        avgPrice: { $avg: '$effectivePrice' },
        minPrice: { $min: '$effectivePrice' },
        maxPrice: { $max: '$effectivePrice' },
        fullPriceCoursesCount: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $ne: ['$isFree', true] },
                  { $lte: [{ $ifNull: ['$priceDiscount', 0] }, 0] },
                ],
              },
              1,
              0,
            ],
          },
        },

        freeCoursesCount: {
          $sum: {
            $cond: {
              if: { $eq: ['$isFree', true] },
              then: 1,
              else: 0,
            },
          },
        },
        discountedCoursesCount: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $ne: ['$isFree', true] },
                  { $gt: [{ $ifNull: ['$priceDiscount', 0] }, 0] },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
    },
    {
      $addFields: {
        avgRatings: { $round: ['$avgRatings', 2] },
        avgPrice: { $round: ['$avgPrice', 2] },
      },
    },
    {
      $sort: { avgPrice: 1 },
    },
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      stats,
    },
  });
});
