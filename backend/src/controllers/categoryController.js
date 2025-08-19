// routes/categoryRoutes.js
import express from 'express';
import Category from '../models/Category.js';

const router = express.Router();

// GET /api/categories/dropdown
export const getCategory = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).select('name slug').sort('name');

    const formatted = categories.map(cat => ({
      label: cat.name,
      value: cat.slug,
      id:cat._id
    }));

    res.json(formatted);
  } catch (err) {
    console.error('Error fetching category dropdown:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export default router;
