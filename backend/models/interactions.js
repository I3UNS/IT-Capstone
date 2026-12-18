const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true
    },
    bookId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'books', 
        required: true
    },
    type: {
        type: String,
        enum: ['wishlist', 'purchased'], 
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