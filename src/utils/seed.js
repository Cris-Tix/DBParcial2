import mongoose from 'mongoose';
import 'dotenv/config';
import Category from '../models/Category.js';
import Product from '../models/Product.js';

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const cats = await Category.insertMany([
    { name: 'Perros', description: 'Productos para caninos' },
    { name: 'Gatos', description: 'Productos para felinos' }
  ]);
  await Product.insertMany([
    { name:'Alimento Premium', brand:'Acme', category: cats[0]._id, price: 100, stock: 20 },
    { name:'Rascador Deluxe', brand:'MiauCo', category: cats[1]._id, price: 150, stock: 10 }
  ]);
  console.log('Seed ok');
  await mongoose.disconnect();
};

run();
