export const errorHandler = (err, req, res, next) => {
  console.error(err);
  if(res.headersSent) return;
  res.status(500).json({ success:false, error: err.message || 'Error interno' });
};
