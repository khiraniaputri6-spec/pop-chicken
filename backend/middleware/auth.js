// backend/middleware/auth.js
// Simple session‑based auth middleware. Requires express-session set up in server.js.

exports.ensureAuth = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  res.status(401).json({ message: 'Not authenticated' });
};

exports.ensureAdmin = (req, res, next) => {
  if (req.session && req.session.role === 'admin') {
    return next();
  }
  res.status(403).json({ message: 'Admin access required' });
};
