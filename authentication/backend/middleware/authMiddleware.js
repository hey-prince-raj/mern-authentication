// @desc    Protect routes - verify JWT token
// @access  Private
exports.protect = async (req, res, next) => {
  try {
    // TODO: Get token from header (Authorization: Bearer <token>)
    
    // TODO: Check if token exists
    
    // TODO: Verify token
    
    // TODO: Get user from token
    
    // TODO: Attach user to request object
    // req.user = user;
    
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Not authorized to access this route',
      error: error.message
    });
  }
};

