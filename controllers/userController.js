const User = require('./../models/userModel');
const catchAsync = require('./../utils/catchAsync');

exports.getAllUsers = catchAsync(async (req, res, next) => {
  const users = await User.find();

  res.status(200).json({
    status: 'success',
    results: users.length,
    data: {
      users,
    },
  });
});

exports.getUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: '<USER>',
    },
  });
};

exports.createUser = (req, res) => {
  res.status(201).json({
    status: 'success',
    data: {
      message: '<USER-CREATD',
    },
  });
};

exports.updateUser = (req, res) => {
  res.status(201).json({
    status: 'success',
    data: {
      message: '<USER-UPDATED',
    },
  });
};
exports.deleteUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: '<USER-DELETED',
    },
  });
};
