const Course = require('./../models/courseModel');
const ApiFeatures = require('./../Utils/ApiFeatures');

exports.aliasTopCourses = (req, res, next) => {
  req.query.limit = '3';
  req.query.sort = '-ratingsAverage,price';
  req.query.fields = 'name,price,ratingsAverage,summary,level';
  next();
};

exports.getAllCourses = async (req, res) => {
  try {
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
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err.message,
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
    res.status(404).json({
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
    // eslint-disable-next-line no-unused-vars
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: 'Invalid data sent!',
    });
  }
};
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      status: 'success',
      data: {
        course,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: 'success',
      message: err.message,
    });
  }
};
exports.deleteCourse = async (req, res) => {
  try {
    // eslint-disable-next-line no-unused-vars
    const course = await Course.findByIdAndDelete(req.params.id);
    res.status(204).json({
      status: 'success',
    });
  } catch (err) {
    res.status(404).json({
      status: 'fail',
      message: err.message,
    });
  }
};
exports.getCourseStats = async (req, res) => {
  try {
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
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: err.message,
    });
  }
};
