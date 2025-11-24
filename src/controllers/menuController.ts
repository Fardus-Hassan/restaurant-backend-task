import { Request, Response } from 'express';
import Menu from '../models/Menu';
import Category from '../models/Category';
import catchAsync from '../utils/catchAsync';

// Get all menu items with category name
export const getMenu = catchAsync(async (req: Request, res: Response) => {
  const menu = await Menu.find().populate('category', 'name');
  res.status(200).json({
    success: true,
    count: menu.length,
    data: menu
  });
});

// Get all categories
export const getCategories = catchAsync(async (req: Request, res: Response) => {
  const categories = await Category.find().sort('name');
  res.status(200).json({ success: true, data: categories });
});

// Create sample data (only once)
export const seedData = catchAsync(async (req: Request, res: Response) => {
  await Menu.deleteMany({});
  await Category.deleteMany({});

  const categories = await Category.insertMany([
    { name: 'Appetizers' },
    { name: 'Main Course' },
    { name: 'Biryani' },
    { name: 'Drinks' },
    { name: 'Desserts' }
  ]);

  await Menu.insertMany([
    { name: 'Chicken Tikka', price: 350, description: 'Grilled chicken with spices', category: categories[0]._id, isVeg: false },
    { name: 'Paneer Tikka', price: 320, description: 'Cottage cheese grilled', category: categories[0]._id },
    { name: 'Mutton Biryani', price: 550, description: 'Aromatic rice with mutton', category: categories[2]._id, isVeg: false, featured: true },
    { name: 'Veg Biryani', price: 380, description: 'Fragrant rice with vegetables', category: categories[2]._id, featured: true },
    { name: 'Coke', price: 60, description: 'Chilled coke 250ml', category: categories[3]._id },
    { name: 'Gulab Jamun', price: 150, description: 'Sweet dumplings in syrup', category: categories[4]._id }
  ]);

  res.status(201).json({ success: true, message: 'Sample data seeded!' });
});