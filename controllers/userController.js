exports.getAllUsers = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: '<USERS>',
    },
  });
};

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
