// Test Controller for verifying API connectivity

export const getTestStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend connection successful'
  });
};

export const getProtectedStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You are authenticated',
    user: req.user
  });
};
