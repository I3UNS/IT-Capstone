const natural = require('natural');
const TfIdf = natural.TfIdf;
const Book = require('../models/book');
const Interaction = require('../models/interactions');

async function buildBookVectors() {
    const books = await Book.find({});
    const tfidf = new TfIdf();

    books.forEach((b) => {
        const text = `${b.title} ${b.genre} ${b.desc}`.toLowerCase();
        tfidf.addDocument(text);
    });

    for (let i = 0; i < books.length; i++) {
        const vector = {};
        tfidf.listTerms(i).forEach((item) => {
            vector[item.term] = item.tfidf;
        });

        books[i].tfidfVector = vector;
        await books[i].save(); 
    }
};

// Helper Function: Calculate Cosine Similarity between two vector objects
function cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (const term in vecA) {
        normA += vecA[term] ** 2;
        if (vecB[term]) {
            dotProduct += vecA[term] * vecB[term];
        }
    }
    for (const term in vecB) {
        normB += vecB[term] ** 2;
    }
    if(normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

// Generate Recommendations for a User
async function getRecommendations(userId, limit = 5) {
    const interactions = await Interaction.find({ userId }).populate('bookId');
    if(!interactions.length) return [];

    const userProfile = {};
    let totalWeight = 0;
    const purchaseIds = new Set();
    
    // Build weighted User Profile Vector
    interactions.forEach((interaction) => {
        const book = interaction.bookId;
        if(!book) return;

        if(interaction.type === 'purchase'){
            purchaseIds.add(book._id.toString());
        }

        const weight = interaction.weight;
        totalWeight += weight;

        const bookVec = Object.fromEntries(book.tfidfVector);

        for (const [term, score] of Object.entries(bookVec)) {
            userProfile[term] = (userProfile[term] || 0 + score * weight);
        }
    });

    for (const term in userProfile) {
        userProfile[term] /= totalWeight;
    }

    // Score all books against the User Profile
    const allBooks = await Book.find({});
    const scoredBooks = [];

    allBooks.forEach((book) => {
        // Skip over the items already purchased
        if(purchaseIds.has(book._id.toString())) return;

        const bookVec = Object.fromEntries(book.tfidfVector);
        const similarity = cosineSimilarity(userProfile, bookVec);
        scoredBooks.push({ book, score: similarity });
    });

    // Sort the highest similarity
    scoredBooks.sort((a,b) => b.score - a.score);
    return scoredBooks.slice(0, limit).map((item) => item.book);
};

module.exports = { buildBookVectors, getRecommendations };