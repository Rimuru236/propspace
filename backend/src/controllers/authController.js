const AuthService = require('../services/authService');

const AuthController = {
  async register(req, res, next) {
    try {
      const { username, email, password } = req.body;
      const { user, token } = await AuthService.register({ username, email, password });
      res.status(201).json({ user, token });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { user, token } = await AuthService.login({ email, password });
      res.status(200).json({ user, token });
    } catch (err) {
      next(err);
    }
  },

  async getMe(req, res, next) {
    try {
      res.status(200).json({ user: req.user });
    } catch (err) {
      next(err);
    }
  },

  async updateProfile(req, res, next) {
    try {
      const user = await AuthService.updateProfile(req.userId, req.body);
      res.status(200).json({ user });
    } catch (err) {
      next(err);
    }
  },

  async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      await AuthService.changePassword(req.userId, { currentPassword, newPassword });
      res.status(200).json({ message: 'Password updated successfully' });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = AuthController;
