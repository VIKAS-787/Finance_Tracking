const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Transaction = require("../models/Transaction");

// Create Transaction
router.post("/", auth, async (req, res) => {
  const { type, description, amount, date } = req.body;
  try {
    const newTransaction = await Transaction.create({
      userId: req.user.id,
      type,
      description,
      amount,
      date: date || Date.now(),
    });
    res.json(newTransaction);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

// Get Filtered, Sorted & Paginated Transactions
router.get("/", auth, async (req, res) => {
  try {
    const {
      type,
      startDate,
      endDate,
      minAmount,
      maxAmount,
      sortBy,
      order,
      page = 1,
      limit = 5,
    } = req.query;

    // Build query
    let query = { userId: req.user.id };
    if (type) query.type = type;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    if (minAmount || maxAmount) {
      query.amount = {};
      if (minAmount) query.amount.$gte = Number(minAmount);
      if (maxAmount) query.amount.$lte = Number(maxAmount);
    }

    // Sorting parameters
    let sortOptions = {};
    if (sortBy) {
      sortOptions[sortBy] = order === "desc" ? -1 : 1;
    } else {
      sortOptions["date"] = -1; // Default: Newest first
    }

    const total = await Transaction.countDocuments(query);
    const transactions = await Transaction.find(query)
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      transactions,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (err) {
    res.status(500).send("Server error");
  }
});

module.exports = router;
