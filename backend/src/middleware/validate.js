const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

/**
 * Runs after express-validator chains. If validation failed,
 * responds 400 with a clean list of field errors.
 */
const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  const formatted = errors.array().map((e) => ({
    field: e.path,
    message: e.msg,
  }));

  const err = ApiError.badRequest('Validation failed');
  err.details = formatted;
  next(err);
};

module.exports = validate;
