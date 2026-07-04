const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_TYPES = ['renda', 'gasto', 'investimento'];

function validateRegister(req, res, next) {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Nome, e-mail e senha sao obrigatorios.' });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'E-mail invalido.' });
  }
  if (typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ error: 'A senha deve ter ao menos 6 caracteres.' });
  }
  next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail e senha sao obrigatorios.' });
  }
  next();
}

function validateTransaction(req, res, next) {
  const { type, description, amount, category } = req.body || {};

  if (!VALID_TYPES.includes(type)) {
    return res
      .status(400)
      .json({ error: 'Tipo invalido. Use renda, gasto ou investimento.' });
  }
  if (!description || typeof description !== 'string' || !description.trim()) {
    return res.status(400).json({ error: 'Descricao e obrigatoria.' });
  }

  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0) {
    return res.status(400).json({ error: 'Valor deve ser um numero positivo.' });
  }

  if (category != null && (typeof category !== 'string' || !category.trim())) {
    return res.status(400).json({ error: 'Categoria invalida.' });
  }

  req.body.amount = value;
  req.body.category = category ? category.trim() : null;
  next();
}

module.exports = { validateRegister, validateLogin, validateTransaction };
