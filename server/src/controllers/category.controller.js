const pool = require('../config/database');

// CREATE category
exports.createCategory = async (req, res) => {
  try {
    const { name, monthly_budget } = req.body;
    const userId = req.user.id;

    if (!name) {
      return res.status(400).json({ message: 'Category name required' });
    }

    await pool.query(
      'INSERT INTO categories (user_id, name, monthly_budget) VALUES (?, ?, ?)',
      [userId, name, monthly_budget || null]
    );

    res.status(201).json({ message: 'Category created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET categories (user-specific)
exports.getCategories = async (req, res) => {
  try {
    const userId = req.user.id;

    const [categories] = await pool.query(
      'SELECT * FROM categories WHERE user_id = ?',
      [userId]
    );

    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE category
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, monthly_budget } = req.body;
    const userId = req.user.id;

    const [result] = await pool.query(
      'UPDATE categories SET name = ?, monthly_budget = ? WHERE id = ? AND user_id = ?',
      [name, monthly_budget, id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE category
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [result] = await pool.query(
      'DELETE FROM categories WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
