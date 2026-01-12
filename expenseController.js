const Expense = require('../models/Expense');

// Add new expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, description, date } = req.body;

    // Validate input
    if (!title || !amount || !category) {
      return res.status(400).json({ message: 'Please provide title, amount, and category' });
    }

    // Create expense
    const expense = await Expense.create({
      userId: req.user._id,
      title,
      amount: parseFloat(amount),
      category,
      description: description || '',
      date: date ? new Date(date) : new Date(),
    });

    res.status(201).json({
      message: 'Expense added successfully',
      expense,
    });
  } catch (error) {
    console.error('Add expense error:', error);
    res.status(500).json({ message: 'Server error while adding expense' });
  }
};

// Get all expenses for logged-in user
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id })
      .sort({ date: -1 })
      .lean();

    res.json({
      expenses,
      total: expenses.reduce((sum, exp) => sum + exp.amount, 0),
    });
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({ message: 'Server error while fetching expenses' });
  }
};

// Update expense
const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount, category, description, date } = req.body;

    // Find expense and verify ownership
    const expense = await Expense.findOne({ _id: id, userId: req.user._id });
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // Update expense
    expense.title = title || expense.title;
    expense.amount = amount !== undefined ? parseFloat(amount) : expense.amount;
    expense.category = category || expense.category;
    expense.description = description !== undefined ? description : expense.description;
    expense.date = date ? new Date(date) : expense.date;

    await expense.save();

    res.json({
      message: 'Expense updated successfully',
      expense,
    });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({ message: 'Server error while updating expense' });
  }
};

// Delete expense
const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    // Find expense and verify ownership
    const expense = await Expense.findOne({ _id: id, userId: req.user._id });
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    await Expense.findByIdAndDelete(id);

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ message: 'Server error while deleting expense' });
  }
};

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};

