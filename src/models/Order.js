import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  subtotal: { type: Number, required: true }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  date: { type: Date, default: Date.now },
  status: { type: String, enum: ['pendiente', 'pagado', 'enviado', 'cancelado'], default: 'pendiente' },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['efectivo', 'tarjeta', 'transferencia'], default: 'efectivo' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
