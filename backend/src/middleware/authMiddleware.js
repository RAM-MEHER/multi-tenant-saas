import jwt from 'jsonwebtoken';

const protect = (req, res, next) => {
  let token;

  // 1. Check if the header has "Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Get the token string (remove "Bearer ")
      token = req.headers.authorization.split(' ')[1];

      // 3. Verify the token using our Secret Key
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

      // 4. Attach user info to the request object
      // This is crucial! Now every route knows WHO the user is and WHICH tenant they belong to.
      req.user = decoded;

      next(); // Pass control to the next function (the controller)
    } catch (error) {
      console.error('Token failed:', error.message);
      res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }
};

// Middleware to check for specific roles (e.g., only 'tenant_admin' can add users)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `User role ${req.user.role} is not authorized to access this route` 
      });
    }
    next();
  };
};

export { protect, authorize };