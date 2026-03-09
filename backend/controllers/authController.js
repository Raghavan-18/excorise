import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from '../config/db.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
};

export const register = async (req, res) => {
  const { name, email, password, role, school } = req.body;
  try {
    const userExists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const info = db.prepare(`
      INSERT INTO users (name, email, password, role, school)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, email, hashedPassword, role || 'student', school);

    res.status(201).json({
      _id: info.lastInsertRowid,
      name,
      email,
      role: role || 'student',
      token: generateToken(info.lastInsertRowid)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  const user = db.prepare('SELECT id as _id, name, email, role, school, xp, ecoPoints, level, badges, completedLessons FROM users WHERE id = ?').get(req.user.id);
  if (user) {
    user.badges = JSON.parse(user.badges || '[]');
    user.completedLessons = JSON.parse(user.completedLessons || '[]');
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};
