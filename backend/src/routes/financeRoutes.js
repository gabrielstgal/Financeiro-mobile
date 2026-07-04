const express = require('express');
const auth = require('../middlewares/authMiddleware');
const { validateTransaction } = require('../middlewares/validate');
const {
  getSummary,
  createTransaction,
  deleteTransaction,
} = require('../controllers/financeController');

const router = express.Router();

router.use(auth);

router.get('/summary', getSummary);
router.post('/transactions', validateTransaction, createTransaction);
router.delete('/transactions/:id', deleteTransaction);

module.exports = router;
