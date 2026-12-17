const mongoose = require("mongoose");

const book = new mongoose.Schema({
    url: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },

    genre: {
        type: Array, default: [],
        required: true
    },

    price: {
        type: Number,
        required: true,
    },
    desc: {
        type: String,
        required: true,
    },
    tfidfVector: {
        type: Map,
        of: Number,
        default: {}
    }
    },
        { timestamps: true}
);

module.exports = mongoose.model("books", book);
