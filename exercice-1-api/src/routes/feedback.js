const express = require('express');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const DB_PATH = path.join(__dirname, '../data/db.json');

function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return { feedbacks: [] };
  }
}
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

router.post('/', (req, res) => {
  const { name, rating, comment } = req.body;
  if (!rating || rating < 0 || rating > 5) {
    return res.status(400).json({ error: 'rating must be between 0 and 5' });
  }
  const db = readDB();
  const newFeedback = {
    id: uuidv4(),
    name: name || 'Anonyme',
    rating,
    comment: comment || '',
    createdAt: new Date().toISOString()
  };
  db.feedbacks.push(newFeedback);
  writeDB(db);
  return res.status(201).json(newFeedback);
});

router.get('/', (req, res) => {
  const db = readDB();
  const feedbacks = db.feedbacks || [];
  const count = feedbacks.length;
  const avg = count ? (feedbacks.reduce((s, f) => s + Number(f.rating), 0) / count) : 0;
  return res.json({ count, averageRating: Number(avg.toFixed(2)), feedbacks });
});

module.exports = router;
