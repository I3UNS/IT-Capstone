const express = require('express');
const router = express.Router();
const Interaction = require('../models/interactions');
const { getRecommendations } = require('../services/recommender');
const { authenticateToken } = require('./userAuth');

// Updates the TF-IDF and cosine similarity calculation based on user interactions
router.post('/track-interactions', async (req, res) => {
    try {
        const { userId, bookId, type } = req.body;
        const weight = type === 'purchased' ? 3.0 : 1.5;

        if(type === "purchased"){
            bookId.forEach(async (id) => {
                await Interaction.create({ 
                    userId, 
                    bookId: id, 
                    type, 
                    weight 
                })
            })
        } else {
            await Interaction.create({ 
                userId, 
                bookId, 
                type, 
                weight 
            });
        }
        res.status(200).json({ 
            message: 'Interaction tracked '
        });
    } catch (error) {
        res.status(500).json({
            message: `Error: ${error}`,
            error: error.message
        });
    };
});

// Loads in the recommendations for the recommender component
router.get('/recommendations', authenticateToken, async (req, res) => {
    const { id } = req.headers;
    try {
        const recommendations = await getRecommendations(id);
        res.status(200).json({
            recommendations
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    };
});

module.exports = router;