const mongoose = require('mongoose');
const slugify = require('slugify');
const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'A course must have a name'],
      unique: true,
      trim: true,
      minLength: [
        40,
        'A course name must have less or equal then 40 characters',
      ],
      maxLength: [
        10,
        'A course name must have more or equal then 10 characters',
      ],
    },
    slug: String,
    description: {
      type: String,
      required: [true, 'A course must have a description'],
      trim: true,
    },
    summary: {
      type: String,
      trim: true,
      required: [true, 'A course must have a summary'],
    },
    duration: {
      type: Number,
      required: [true, 'A course must have a duration'],
    },
    level: {
      type: String,
      required: [true, 'A course must have a level'],
      enum: {
        values: ['beginner', 'intermediate', 'advanced'],
        message: 'Level must be either: beginner, intermediate, or advanced',
      },
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [0, 'Rating must be above 0'],
      max: [5, 'Rating must be below 5.0'],
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
      min: [0, 'Ratings quantity cannot be negative'],
    },
    imageCover: {
      type: String,
      required: [true, 'A course must have a cover image'],
    },

    promoVideo: {
      type: String,
      trim: true,
    },
    isFree: {
      type: Boolean,
      default: false,
    },
    price: {
      type: Number,
      default: 0,
      min: [0, 'Price cannot be negative'],
      required: function () {
        return !this.isFree;
      },
    },
    priceDiscount: {
      type: Number,
      min: [0, 'Discount cannot be negative'],
      validate: {
        validator: function (val) {
          if (val === undefined || val === null) return true;
          if (typeof this.price !== 'number') return true;
          return val <= this.price;
        },
        message: 'Discount price ({VALUE}) should be below regular price',
      },
    },
    certificate: {
      enabled: {
        type: Boolean,
        default: false,
      },
      requireAllSections: {
        type: Boolean,
        default: true,
      },
      requireQuizzes: {
        type: Boolean,
        default: true,
      },
    },
    studentsCount: {
      type: Number,
      default: 0,
      min: [0, 'Students count cannot be negative'],
    },
    articles: [
      {
        title: {
          type: String,
          required: [true, 'An article must have a title'],
          trim: true,
        },
        content: {
          type: String,
          required: [true, 'An article must have content'],
        },
        url: {
          type: String,
          trim: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
    },

    secretCourse: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: {
      createdAt: 'createdAt',
      updatedAt: 'lastUpdated',
    },
  },
);

// Document middleware
courseSchema.pre('save', function (next) {
  this.slug = slugify(this.name, { lower: true });
  next();
});

// Query middleware
courseSchema.pre(/^find/, function (next) {
  this.find({ secretCourse: { $ne: true } });
  next();
});

// Aggregation middleware
courseSchema.pre('aggregate', function (next) {
  this.pipeline({ match: { secretCourse: { $ne: true } } });
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
