import jwt from 'jsonwebtoken';

export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'tiranga_super_secret_jwt_key_2026_luxury_tea', {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};
