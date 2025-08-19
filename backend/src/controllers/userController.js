import User from '../models/User.js';
import catchAsync from '../utils/catchAsync.js';
import AppError from '../utils/AppError.js';

export const updateProfile = catchAsync(async (req, res, next) => {
  const { username } = req.body;
  const userId = req.user.id; // Assuming you have authentication middleware
  
  // 1) Check if username is being updated and is available
  if (username) {
    const existingUser = await User.findOne({ 
      username, 
      _id: { $ne: userId } // Exclude current user from check
    });
    
    if (existingUser) {
      return next(new AppError('Username is already taken', 400));
    }
  }

  // 2) Prepare update data
  const updateData = {};
  if (username) updateData.username = username;
  if (req.file) updateData.profilePhoto = `/uploads/profile/${req.file.filename}`;

  // 3) Update user
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    updateData,
    { new: true, runValidators: true }
  ).select('-password -__v'); // Exclude sensitive fields

  res.status(200).json({
    status: 'success',
    data: updatedUser
  });
});