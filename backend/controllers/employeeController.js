const pool = require('../config/db');

const getProfile = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, first_name, last_name, age, gender, phone, email
       FROM employees
       WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const e = result.rows[0];

    res.json({
      id: e.id,
      firstName: e.first_name,
      lastName: e.last_name,
      age: e.age,
      gender: e.gender,
      phone: e.phone,
      email: e.email,
    });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getProfile };