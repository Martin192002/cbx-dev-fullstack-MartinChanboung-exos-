import React, { useState } from 'react';
import { postFeedback } from '../api';

export default function FeedbackForm({ onSuccess }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    await postFeedback({ name, rating: Number(rating), comment });
    setName('');
    setRating(5);
    setComment('');
    if (onSuccess) onSuccess();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Donner votre avis</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nom (optionnel)" />
      <input type="number" min="0" max="5" value={rating} onChange={e => setRating(e.target.value)} />
      <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Commentaire" />
      <button type="submit">Envoyer</button>
    </form>
  );
}