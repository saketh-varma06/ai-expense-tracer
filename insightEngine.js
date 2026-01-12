const Expense = require('../models/Expense');
const User = require('../models/User');

// AI Insight Engine - Rule-based analysis and statistical insights
const generateInsights = async (userId) => {
  try {
    // Get user data
    const user = await User.findById(userId);
    const monthlyIncome = user.monthlyIncome || 0;

    // Get current month and last month dates
    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

    // Get expenses for current month
    const currentMonthExpenses = await Expense.find({
      userId,
      date: { $gte: currentMonthStart },
    }).lean();

    // Get expenses for last month
    const lastMonthExpenses = await Expense.find({
      userId,
      date: { $gte: lastMonthStart, $lte: lastMonthEnd },
    }).lean();

    // Calculate totals
    const currentMonthTotal = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const lastMonthTotal = lastMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Calculate category-wise spending for current month
    const categorySpending = {};
    currentMonthExpenses.forEach((expense) => {
      categorySpending[expense.category] = (categorySpending[expense.category] || 0) + expense.amount;
    });

    // Calculate percentage of income spent
    const incomePercentage = monthlyIncome > 0 ? (currentMonthTotal / monthlyIncome) * 100 : 0;

    // Generate insights array
    const insights = [];

    // Insight 1: Budget warning (if >70% income spent)
    if (monthlyIncome > 0 && incomePercentage > 70) {
      insights.push({
        type: 'warning',
        title: 'Budget Alert',
        message: `You've spent ${incomePercentage.toFixed(1)}% of your monthly income. Consider reducing expenses to stay within budget.`,
        priority: 'high',
      });
    }

    // Insight 2: Category overspending (Food > 35%)
    const foodPercentage = currentMonthTotal > 0 
      ? (categorySpending['Food'] || 0) / currentMonthTotal * 100 
      : 0;
    if (foodPercentage > 35) {
      insights.push({
        type: 'info',
        title: 'Food Spending High',
        message: `Food expenses account for ${foodPercentage.toFixed(1)}% of your spending. Consider reducing outside food and cooking more at home.`,
        priority: 'medium',
      });
    }

    // Insight 3: Monthly comparison
    if (lastMonthTotal > 0) {
      const changePercentage = ((currentMonthTotal - lastMonthTotal) / lastMonthTotal) * 100;
      if (changePercentage > 20) {
        insights.push({
          type: 'warning',
          title: 'Spending Increase',
          message: `Your spending increased by ${changePercentage.toFixed(1)}% compared to last month. Review your expenses to identify areas for reduction.`,
          priority: 'high',
        });
      } else if (changePercentage < -20) {
        insights.push({
          type: 'success',
          title: 'Great Savings',
          message: `Your spending decreased by ${Math.abs(changePercentage).toFixed(1)}% compared to last month. Keep up the good work!`,
          priority: 'low',
        });
      }
    }

    // Insight 4: Top spending categories
    const sortedCategories = Object.entries(categorySpending)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    
    if (sortedCategories.length > 0) {
      const topCategories = sortedCategories.map(([cat]) => cat).join(', ');
      insights.push({
        type: 'info',
        title: 'Top Spending Categories',
        message: `Your top 3 spending categories this month are: ${topCategories}.`,
        priority: 'low',
      });
    }

    // Insight 5: Recurring expenses detection (if same category appears multiple times)
    const categoryFrequency = {};
    currentMonthExpenses.forEach((expense) => {
      categoryFrequency[expense.category] = (categoryFrequency[expense.category] || 0) + 1;
    });

    const recurringCategories = Object.entries(categoryFrequency)
      .filter(([_, count]) => count >= 5)
      .map(([cat]) => cat);

    if (recurringCategories.length > 0) {
      insights.push({
        type: 'info',
        title: 'Recurring Expenses Detected',
        message: `You have frequent expenses in: ${recurringCategories.join(', ')}. Consider setting up a monthly budget for these categories.`,
        priority: 'medium',
      });
    }

    // Insight 6: Travel spike detection
    const currentTravel = categorySpending['Travel'] || 0;
    const lastMonthTravel = lastMonthExpenses
      .filter(exp => exp.category === 'Travel')
      .reduce((sum, exp) => sum + exp.amount, 0);
    
    if (lastMonthTravel > 0 && currentTravel > lastMonthTravel * 1.5) {
      insights.push({
        type: 'warning',
        title: 'Travel Spending Spike',
        message: `Your travel expenses have increased significantly compared to last month. Review if all travel expenses are necessary.`,
        priority: 'medium',
      });
    }

    // Summary statistics
    const summary = {
      currentMonthTotal,
      lastMonthTotal,
      incomePercentage: incomePercentage.toFixed(1),
      categorySpending,
      changePercentage: lastMonthTotal > 0 
        ? ((currentMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(1)
        : 0,
    };

    return {
      insights: insights.length > 0 ? insights : [{
        type: 'info',
        title: 'No Insights Available',
        message: 'Add more expenses to receive personalized insights.',
        priority: 'low',
      }],
      summary,
    };
  } catch (error) {
    console.error('Generate insights error:', error);
    throw error;
  }
};

module.exports = { generateInsights };

