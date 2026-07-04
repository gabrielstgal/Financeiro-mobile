const transactionModel = require('../models/transactionModel');
const financeService = require('../services/financeService');

function getSummary(req, res) {
  const summary = financeService.getSummary(req.userId);
  return res.json(summary);
}

function createTransaction(req, res) {
  const { type, category, description, amount } = req.body;
  const transaction = transactionModel.createTransaction({
    userId: req.userId,
    type,
    category,
    description: description.trim(),
    amount,
  });
  return res.status(201).json(transaction);
}

function deleteTransaction(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'ID invalido.' });
  }

  const result = transactionModel.deleteByIdAndUser(id, req.userId);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Transacao nao encontrada.' });
  }

  return res.status(204).send();
}

module.exports = { getSummary, createTransaction, deleteTransaction };
