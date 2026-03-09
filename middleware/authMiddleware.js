import {
  UnauthorizedError,
  UnauthenticatedError,
  BadRequestError,
} from '../errors/customErrors.js';
import { verifyJWT } from '../utils/tokenUtils.js';

export const authenticateUser = async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) throw new UnauthorizedError('authentication error');

  try {
    const { userId, role } = verifyJWT(token);
    const testUser = userId === '69a82b86796f6faccf6b4302';
    req.user = { userId, role, testUser };
    next();
  } catch {
    throw new UnauthenticatedError('authentication error');
  }
};

export const authorizePermissions = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new UnauthorizedError('Unauthorized to access this route');
    }
    next();
  };
};

export const checkForTestUser = (req, res, next) => {
  if (req.user.testUser) {
    throw new BadRequestError('Demo User. Read Only!');
  }
  next();
};
