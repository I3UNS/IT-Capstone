const express = require('express');
const router = require('router');
const Interaction = require('../models/interactions');
const { getRecommendations } = require('../services/recommender');

// Updates the TF-IDF and cosine similarity calculation based on user interactions
router.post('/track-interactions', async (req, res) => {
    try {
        const { userId, bookId, type } = req.body;
        const weight = type === 'purchase' ? 3.0 : 1.5;

        await Interaction.create({ userId, bookId, type, weight });
        res.status(200).json({ 
            message: 'Interaction tracked '
        });
    } catch (error) {
        res.status(500).json({
            error: err.message
        });
    };
});

// Loads in the recommendations for the recommender component
router.get('/recommendations/:userId', async (req, res) => {
    try {
        const recommendations = await getRecommendations(req.params.userId);
        res.status(200).json({
            recommendations
        });
    } catch (error) {
        res.status(500).json({
            error: err.message
        });
    };
});

module.exports = router;