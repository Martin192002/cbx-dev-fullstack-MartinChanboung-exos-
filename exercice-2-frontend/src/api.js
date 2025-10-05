const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export async function postFeedback(payload) {
  const res = await fetch(`${API_BASE}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Erreur lors de l\'envoi');
  return res.json();
}

export async function getFeedbacks() {
  const res = await fetch(`${API_BASE}/api/feedback`);
  if (!res.ok) throw new Error('Erreur lors de la récupération');
  return res.json();
}