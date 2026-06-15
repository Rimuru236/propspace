const ApiError = require('../utils/ApiError');
const { verifyToken } = require('../utils/token');
const UserRepository = require('../repositories/userRepository');

/**
 * Verifies the Authorization header contains a valid, non-expired JWT.
 * Attaches the authenticated user's id to req.userId.
 */
const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw ApiError.unauthorized('Missing or malformed authorization token');
    }

    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      throw ApiError.unauthorized('Invalid or expired token');
    }

    const user = await UserRepository.findById(decoded.sub);
    if (!user) {
      throw ApiError.unauthorized('User belonging to this token no longer exists');
    }

    req.userId = user._id.toString();
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

/**
 * Optional auth: attaches req.userId if a valid token is present,
 * but does not block the request if absent/invalid.
 * Used for public feeds that show extra data to authenticated users.
 */
const optionalAuth = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const [scheme, token] = authHeader.split(' ');

    if (scheme === 'Bearer' && token) {
      try {
        const decoded = verifyToken(token);
        req.userId = decoded.sub;
      } catch (_err) {
        // ignore invalid token for optional auth
      }
    }
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { requireAuth, optionalAuth };
