const { generateInsights } = require('../ai/insightEngine');

// Get AI-generated insights for the user
const getInsights = async (req, res) => {
  try {
    const insightsData = await generateInsights(req.user._id);
    res.json(insightsData);
  } catch (error) {
    console.error('Get insights error:', error);
    res.status(500).json({ message: 'Server error while generating insights' });
  }
};

module.exports = {
  getInsights,
};

