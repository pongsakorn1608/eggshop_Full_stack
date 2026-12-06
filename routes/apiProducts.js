const router = require('express').Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');
const validateProduct = require('../utils/validateProduct');

router.use(requireAdmin);

router.get('/', async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    const search = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const filter = q ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ]
    } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ error: 'ไม่พบเมนูนี้' });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'ไม่พบเมนูนี้' });
    res.json({ product });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const data = validateProduct(req.body || {});
    if (!data) return res.status(400).json({ error: 'กรุณากรอกข้อมูลสินค้าให้ถูกต้อง' });
    const product = await Product.create(data);
    res.status(201).json({ product });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ error: 'ไม่พบเมนูนี้' });
    }
    const data = validateProduct(req.body || {});
    if (!data) return res.status(400).json({ error: 'กรุณากรอกข้อมูลสินค้าให้ถูกต้อง' });
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ error: 'ไม่พบเมนูนี้' });
    res.json({ product });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ error: 'ไม่พบเมนูนี้' });
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'ไม่พบเมนูนี้' });
    res.json({ message: 'ลบเมนูสำเร็จ', product });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
