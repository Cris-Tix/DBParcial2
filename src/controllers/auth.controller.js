import User from '../models/User.js';
import { signToken } from '../utils/token.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if(exists) return res.status(400).json({ success:false, error: 'Email ya registrado' });
    const user = await User.create({ name, email, password, role });
    const token = signToken(user);
    res.status(201).json({ success:true, data: { token, user: { id:user._id, name:user.name, email:user.email, role:user.role }}});
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if(!user) return res.status(400).json({ success:false, error:'Credenciales inválidas' });
    const ok = await user.comparePassword(password);
    if(!ok) return res.status(400).json({ success:false, error:'Credenciales inválidas' });
    const token = signToken(user);
    res.json({ success:true, data: { token, user: { id:user._id, name:user.name, email:user.email, role:user.role }}});
  } catch (err) { next(err); }
};
