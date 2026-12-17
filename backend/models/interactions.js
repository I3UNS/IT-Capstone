const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true
    },
    bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book', 
        required: true
    },
    type: {
        type: String,
        enum: ['wishlist', 'purchase'], 
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    },
        {timestamps: true}
);

module.exports = mongoose.model('Interactions', interactionSchema);