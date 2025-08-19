// src/controllers/authController.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import generateToken from '../utils/generateToken.js';

export const register = catchAsync(async (req, res, next) => {
  const { username, email, password } = req.body;

  // 1) Check if user already exists
  const existingUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    return next(new AppError('Email or username already in use', 400));
  }

  // 2) Create new user
  const newUser = await User.create({
    username,
    email,
    password
  });

  // 3) Generate JWT token
  const token = generateToken(newUser._id);

  // 4) Remove password from output
  newUser.password = undefined;

  // 5) Send response
  res.status(201).json({
    status: 'success',
    msg:'Registion successfull'
    // token,
    // data: newUser
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // 1) Check if email and password exist
  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  // 2) Check if user exists and password is correct
  const user = await User.findOne({ email }).select('+password');
  
  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError('Incorrect email or password', 401));
  }

  // 3) Generate JWT token
  const token = generateToken(user._id);

  // 4) Remove password from output
  user.password = undefined;

  // 5) Send response with token
  res.status(200).json({
    status: 'success',
    token,
    data: user
  });
});