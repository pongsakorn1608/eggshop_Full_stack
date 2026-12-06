module.exports = function requireAdmin(req, res, next) {
  if (!req.session.isAdmin) {
    if (req.originalUrl.startsWith('/api/')) {
      return res.status(401).json({ error: 'กรุณาเข้าสู่ระบบในฐานะ Admin' });
    }
    return res.redirect('/admin/login');
  }
  next();
};
