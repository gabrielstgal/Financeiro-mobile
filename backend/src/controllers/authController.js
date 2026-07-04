const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

function generateToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

async function register(req, res) {
  const { name, email, password } = req.body;

  if (userModel.findByEmail(email)) {
    return res.status(409).json({ error: 'E-mail ja cadastrado.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = userModel.createUser({ name, email, passwordHash });
  const token = generateToken(user.id);

  return res.status(201).json({ token, user });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = userModel.findByEmail(email);

  if (!user) {
    return res.status(401).json({ error: 'Credenciais invalidas.' });
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    return res.status(401).json({ error: 'Credenciais invalidas.' });
  }

  const token = generateToken(user.id);
  return res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
}

module.exports = { register, login };
