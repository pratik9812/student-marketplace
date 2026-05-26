const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../config/db');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Multer config for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Get user's products - MUST come before generic /
router.get('/my', authenticateToken, (req, res) => {
  const query = 'SELECT * FROM products WHERE user_id = ? ORDER BY created_at DESC';
  db.query(query, [req.user.id], (err, results) => {
    if (err) {
      console.error('Get my products error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Get all products
router.get('/', (req, res) => {
  const { search, category } = req.query;
  let query = 'SELECT p.*, u.name as seller_name, u.email as seller_email, u.phone as seller_phone FROM products p LEFT JOIN users u ON p.user_id = u.id';
  let params = [];

  if (search) {
    query += ' WHERE p.title LIKE ? OR p.description LIKE ?';
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    query += search ? ' AND' : ' WHERE';
    query += ' p.category = ?';
    params.push(category);
  }

  query += ' ORDER BY p.created_at DESC';

  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Get all products error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results || []);
  });
});

// Add product
router.post('/', authenticateToken, upload.single('image'), (req, res) => {
  const { title, description, price, category } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!title || !description || !price) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const query = 'INSERT INTO products (title, description, price, category, image, user_id) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(query, [title, description, price, category, image, req.user.id], (err, result) => {
    if (err) {
      console.error('Add product error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Product added successfully', id: result.insertId });
  });
});

module.exports = router;