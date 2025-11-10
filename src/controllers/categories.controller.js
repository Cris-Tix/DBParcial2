import Category from '../models/Category.js';
import Product from '../models/Product.js';

export const listCategories = async (req, res, next) => {
  try {
    const cats = await Category.find().sort({ name: 1 });
    res.json({ success:true, data: cats });
  } catch (err) { next(err); }
};

export const createCategory = async (req, res, next) => {
  try {
    const c = await Category.create(req.body);
    res.status(201).json({ success:true, data:c });
  } catch (err) { next(err); }
};

export const updateCategory = async (req, res, next) => {
  try {
    const c = await Category.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if(!c) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, data: c });
  } catch (err) { next(err); }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const c = await Category.findByIdAndDelete(req.params.id);
    if(!c) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, message:'Categoría eliminada' });
  } catch (err) { next(err); }
};
//este metodo muestra la cantidad de productos de cada categoria
export const categoryStats = async (req, res, next) => {
  try {
    const stats = await Product.aggregate([
      { $group: { _id: '$category', count: { $count: {} } } },
      { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'category' } },
      { $unwind: '$category' },
      { $sort: { count: -1 } }
    ]);
    res.json({ success:true, data: stats });
  } catch (err) { next(err); }
};
