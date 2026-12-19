const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { validateRegistration, validateLogin } = require('../utils/validators');

const register = async (req, res) => {
  try {
    // 1. Validate input
    const errors = validateRegistration(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const { firstName, lastName, age, gender, phone, email, password } = req.body;
    const cleanEmail = email.trim().toLowerCase();

    // 2. Check if email already exists
    const existing = await pool.query(
      'SELECT id FROM employees WHERE email = $1',
      [cleanEmail]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({
        message: 'Validation failed',
        errors: { email: 'This email is already registered' },
      });
    }

    // 3. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Insert into database
    await pool.query(
      `INSERT INTO employees
        (first_name, last_name, age, gender, phone, email, password)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        firstName.trim(),
        lastName.trim(),
        Number(age),
        gender,
        phone.trim(),
        cleanEmail,
        hashedPassword,
      ]
    );

    // 5. Success
    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    // Handles the rare case of two simultaneous registrations with the same email
    if (err.code === '23505') {
      return res.status(409).json({
        message: 'Validation failed',
        errors: { email: 'This email is already registered' },
      });
    }
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    // 1. Validate input
    const errors = validateLogin(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const { email, password } = req.body;
    const cleanEmail = email.trim().toLowerCase();

    // 2. Find the employee
    const result = await pool.query(
      'SELECT id, first_name, password FROM employees WHERE email = $1',
      [cleanEmail]
    );

    // Same message for "no user" and "wrong password" so attackers
    // can't discover which emails are registered
    const invalidMessage = 'Invalid email or password';

    if (result.rows.length === 0) {
      return res.status(401).json({ message: invalidMessage });
    }

    const employee = result.rows[0];

    // 3. Compare password with stored hash
    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(401).json({ message: invalidMessage });
    }

    // 4. Create JWT (expires in 1 hour)
    const token = jwt.sign(
      { id: employee.id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // 5. Send token
    res.json({ message: 'Login successful', token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { register, login };