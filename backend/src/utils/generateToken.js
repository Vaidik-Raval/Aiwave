// src/utils/generateToken.js
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '30d' } // ← Fixed: Use string format (e.g., "30d" = 30 days)
  );
};

export default generateToken;