import User from '../models/User.js';
import Cart from '../models/Cart.js';

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success:true, data: users });
  } catch (err) { next(err); }
};

export const getUser = async (req, res, next) => {
  try {
    const u = await User.findById(req.params.id).select('-password');
    if(!u) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, data: u });
  } catch (err) { next(err); }
};

export const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success:true, data: { id:user._id }});
  } catch (err) { next(err); }
};

export const deleteUser = async (req, res, next) => {
  try {
    const uid = req.params.id;
    await Cart.findOneAndDelete({ user: uid });
    const r = await User.findByIdAndDelete(uid);
    if(!r) return res.status(404).json({ success:false, error:'No encontrado' });
    res.json({ success:true, message:'Usuario y carrito eliminados' });
  } catch (err) { next(err); }
};
