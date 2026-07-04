const transactionModel = require('../models/transactionModel');

function toSqliteDatetime(date) {
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

function getMonthRange(now = new Date()) {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  return { start: toSqliteDatetime(start), end: toSqliteDatetime(end) };
}

function getSummary(userId) {
  const { start, end } = getMonthRange();
  const transactions = transactionModel.findByUserInRange(userId, start, end);

  const totals = { renda: 0, gasto: 0, investimento: 0 };
  for (const t of transactions) {
    totals[t.type] += t.amount;
  }

  const saldo = totals.renda - totals.gasto - totals.investimento;

  return {
    saldo,
    renda: totals.renda,
    gastos: totals.gasto,
    investimentos: totals.investimento,
    transactions,
  };
}

module.exports = { getSummary, getMonthRange };
