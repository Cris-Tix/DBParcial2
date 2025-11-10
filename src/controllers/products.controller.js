import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Review from '../models/Review.js';
import mongoose from 'mongoose';

export const listProducts = async (req, res, next) => {
  try {
    // aggregate with $lookup to include category
    const products = await Product.aggregate([
      { $lookup: { from: 'categories', localField: 'category', foreignField: '_id', as: 'category' } },
      { $unwind: '$category' },
      { $sort: { createdAt: -1 } }
    ]);
    res.json({ success:true, data: products });
  } catch (err) { next(err); }
};

export const filterProducts = async (req, res, next) => {
  try {
    const { min = 0, max = 1e9, marca } = req.query;
    const or = marca ? [{ brand: { $eq: marca } }, { name: { $regex: marca, $options: 'i' } }] : [];
    const query = {
      $and: [
        { price: { $gte: Number(min), $lte: Number(max) } },
        or.length ? { $or: or } : {}
      ].filter(Boolean)
    };
    const products = await Product.find(query);
    res.json({ success:true, data: products });
  } catch (err) { next(err); }
};

export const createProduct = async (req, res, next) => {
  try {
    const existsCat = await Category.findById(req.body.category);
    if(!existsCat) return res.status(400).json({ success:false, error:'Categoría inválida' });
    const p = await Product.create(req.body);
    res.status(201).json({ success:true, data: p });
  } catch (err) { next(err); }
};

export const getProduct = async (req, res, next) => {
  try {
    const id = req.params.id;
    const prod = await Product.findById(id).populate('category');
    if(!prod) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, data: prod });
  } catch (err) { next(err); }
};

export const updateProduct = async (req, res, next) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if(!p) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, data: p });
  } catch (err) { next(err); }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if(!p) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, message:'Producto eliminado' });
  } catch (err) { next(err); }
};

export const patchStock = async (req, res, next) => {
  try {
    const { cantidad } = req.body;
    const p = await Product.findByIdAndUpdate(req.params.id, { $set: { stock: cantidad }}, { new: true });
    if(!p) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, data: p });
  } catch (err) { next(err); }
};

export const topProducts = async (req, res, next) => {
  try {
    const agg = await Review.aggregate([
      { $group: { _id: '$product', reviews: { $count: {} }, avgRating: { $avg: '$rating' } } },
      { $sort: { reviews: -1 } },
      { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' }
    ]);
    res.json({ success:true, data: agg });
  } catch (err) { next(err); }
};
