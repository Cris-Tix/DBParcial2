import Review from '../models/Review.js';
import Order from '../models/Order.js';
import mongoose from 'mongoose';

export const listReviews = async (req, res, next) => {
  try {
    const agg = await Review.aggregate([
      { $lookup: { from: 'users', localField: 'user', foreignField: '_id', as: 'user' } },
      { $lookup: { from: 'products', localField: 'product', foreignField: '_id', as: 'product' } },
      { $unwind: '$user' },
      { $unwind: '$product' },
      { $sort: { createdAt: -1 } }
    ]);
    res.json({ success:true, data: agg });
  } catch (err) { next(err); }
};

export const reviewsByProduct = async (req, res, next) => {
  try {
    const productId = req.params.productId;
    const revs = await Review.find({ product: productId }).populate('user product');
    res.json({ success:true, data: revs });
  } catch (err) { next(err); }
};

export const topAverages = async (req, res, next) => {
  try {
    const agg = await Review.aggregate([
      { $group: { _id: '$product', promedio: { $avg: '$rating' }, count: { $count: {} } } },
      { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' },
      { $sort: { promedio: -1, count: -1 } }
    ]);
    res.json({ success:true, data: agg });
  } catch (err) { next(err); }
};

export const createReview = async (req, res, next) => {
  try {
    const { product, rating, comment } = req.body;
    // Verify user bought the product
    const bought = await Order.exists({
      user: req.user.id,
      items: { $elemMatch: { product: new (await import('mongoose')).default.Types.ObjectId(product) } }
    });
    if(!bought) return res.status(400).json({ success:false, error: 'Solo puede reseñar si compró el producto' });
    const rev = await Review.create({ user: req.user.id, product, rating, comment });
    res.status(201).json({ success:true, data: rev });
  } catch (err) { 
    if(err.code === 11000){
      return res.status(400).json({ success:false, error:'Ya reseñaste este producto' });
    }
    next(err); 
  }
};
