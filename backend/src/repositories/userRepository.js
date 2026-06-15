const User = require('../models/User');

const UserRepository = {
  async findByEmailOrUsername(email, username) {
    return User.findOne({ $or: [{ email }, { username }] });
  },

  async findByEmail(email) {
    return User.findOne({ email });
  },

  async findById(id) {
    return User.findById(id);
  },

  async create(userData) {
    return User.create(userData);
  },

  async updateById(id, updates) {
    return User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  },
};

module.exports = UserRepository;
