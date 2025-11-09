import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

export const signToken = (user) =>
jwt.sign({ sub: user._id.toString(), email: user.email, name: user.name }, JWT_SECRET, {
expiresIn: '7d',
});

export const verifyToken = (token) => jwt.verify(token, JWT_SECRET);