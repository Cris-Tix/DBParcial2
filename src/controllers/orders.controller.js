import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import mongoose from 'mongoose';

export const listOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user').sort({ createdAt: -1 });
    res.json({ success:true, data: orders });
  } catch (err) { next(err); }
};

export const createOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;
    // build order from cart for simplicity
    const cart = await Cart.findOne({ user: userId }).populate('items.product');
    if(!cart || cart.items.length === 0) return res.status(400).json({ success:false, error:'Carrito vacío' });
    const items = cart.items.map(i => ({
      product: i.product._id,
      quantity: i.quantity,
      subtotal: i.quantity * i.product.price
    }));
    const total = items.reduce((a,b)=>a+b.subtotal, 0);
    const order = await Order.create({ user: userId, items, total, paymentMethod: req.body.paymentMethod || 'efectivo' });
    res.status(201).json({ success:true, data: order });
  } catch (err) { next(err); }
};

export const ordersByUser = async (req, res, next) => {
  try {
    const userId = req.params.userId;
    if(req.user.role !== 'admin' && req.user.id !== userId){
      return res.status(403).json({ success:false, error:'Solo dueño o admin' });
    }
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.json({ success:true, data: orders });
  } catch (err) { next(err); }
};

export const updateStatus = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { $set: { status: req.body.status } }, { new: true });
    if(!order) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, data: order });
  } catch (err) { next(err); }
};

export const orderStats = async (req, res, next) => {
  try {
    const stats = await Order.aggregate([
      { $group: { _id: '$status', totalPedidos: { $count: {} }, montoTotal: { $sum: '$total' } } },
      { $sort: { totalPedidos: -1 } }
    ]);
    res.json({ success:true, data: stats });
  } catch (err) { next(err); }
};
