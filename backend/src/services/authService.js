const bcrypt = require('bcryptjs');
const UserRepository = require('../repositories/userRepository');
const ApiError = require('../utils/ApiError');
const { generateToken } = require('../utils/token');

const SALT_ROUNDS = 10;

const AuthService = {
  async register({ username, email, password }) {
    const existing = await UserRepository.findByEmailOrUsername(email, username);
    if (existing) {
      if (existing.email === email) {
        throw ApiError.conflict('An account with this email already exists');
      }
      throw ApiError.conflict('This username is already taken');
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await UserRepository.create({ username, email, passwordHash });

    const token = generateToken({ sub: user._id.toString() });
    return { user, token };
  },

  async login({ email, password }) {
    const user = await UserRepository.findByEmail(email);
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const token = generateToken({ sub: user._id.toString() });
    return { user, token };
  },

  async updateProfile(userId, updates) {
    const allowed = {};
    if (updates.username !== undefined) allowed.username = updates.username;
    if (updates.phone !== undefined) allowed.phone = updates.phone;
    if (updates.avatarUrl !== undefined) allowed.avatarUrl = updates.avatarUrl;

    if (allowed.username) {
      const existing = await UserRepository.findByEmailOrUsername('', allowed.username);
      if (existing && existing._id.toString() !== userId) {
        throw ApiError.conflict('This username is already taken');
      }
    }

    const user = await UserRepository.updateById(userId, allowed);
    if (!user) throw ApiError.notFound('User not found');
    return user;
  },

  async changePassword(userId, { currentPassword, newPassword }) {
    const user = await UserRepository.findById(userId);
    if (!user) throw ApiError.notFound('User not found');

    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) {
      throw ApiError.unauthorized('Current password is incorrect');
    }

    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await UserRepository.updateById(userId, { passwordHash });
    return true;
  },
};

module.exports = AuthService;
