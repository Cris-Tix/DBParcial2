import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export const getCart = async (req, res, next) => {
  try {
    const userId = req.params.usuarioId;
    const cart = await Cart.findOne({ user: userId }).populate('items.product');
    res.json({ success:true, data: cart || { user:userId, items:[] } });
  } catch (err) { next(err); }
};

export const createOrUpdateCart = async (req, res, next) => {
  try {
    const userId = req.params.usuarioId;
    const { product, quantity } = req.body;
    const prod = await Product.findById(product);
    if(!prod) return res.status(400).json({ success:false, error:'Producto inválido' });
    const cart = await Cart.findOneAndUpdate(
      { user: userId, 'items.product': { $ne: product } },
      { $push: { items: { product, quantity } } },
      { new: true, upsert: true }
    );
    if(!cart.items.some(i => i.product.toString() === product)){
      // if upsert path didn't add due to condition, push manually
      cart.items.push({ product, quantity });
      await cart.save();
    }
    res.json({ success:true, data: cart });
  } catch (err) { next(err); }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const userId = req.params.usuarioId;
    const { product } = req.body;
    const cart = await Cart.findOneAndUpdate(
      { user: userId },
      { $pull: { items: { product } } },
      { new: true }
    );
    res.json({ success:true, data: cart });
  } catch (err) { next(err); }
};

export const cartTotal = async (req, res, next) => {
  try {
    const userId = req.params.usuarioId;
    const agg = await Cart.aggregate([
      { $match: { user: new (await import('mongoose')).default.Types.ObjectId(userId) } },
      { $unwind: '$items' },
      { $lookup: { from: 'products', localField: 'items.product', foreignField: '_id', as: 'prod' } },
      { $unwind: '$prod' },
      { $addFields: { subtotal: { $multiply: ['$items.quantity', '$prod.price'] } } },
      { $group: { _id: '$user', total: { $sum: '$subtotal' }, items: { $count: {} } } }
    ]);
    res.json({ success:true, data: agg[0] || { total:0, items:0 } });
  } catch (err) { next(err); }
};
