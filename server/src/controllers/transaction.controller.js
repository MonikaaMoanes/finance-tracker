const pool = require('../config/database');

// CREATE transaction (income or expense)
exports.createTransaction = async (req, res) => {
  try {
    const { category_id, type, amount, date, note } = req.body;
    const userId = req.user.id;

    if (!type || !amount || !date) {
      return res.status(400).json({ message: 'Type, amount, and date are required' });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    await pool.query(
      `INSERT INTO transactions 
       (user_id, category_id, type, amount, date, note) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, category_id || null, type, amount, date, note || null]
    );

    res.status(201).json({ message: 'Transaction created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET transactions (optionally filter by month)
exports.getTransactions = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month } = req.query; // YYYY-MM

    let query = `
      SELECT t.*, c.name AS category_name
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.user_id = ?
    `;

    const params = [userId];

    if (month) {
      query += ' AND DATE_FORMAT(t.date, "%Y-%m") = ?';
      params.push(month);
    }

    query += ' ORDER BY t.date DESC';

    const [transactions] = await pool.query(query, params);

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [result] = await pool.query(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

