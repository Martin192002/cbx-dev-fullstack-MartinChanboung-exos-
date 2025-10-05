import React, { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import Dashboard from './components/Dashboard';

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  return (
    <div>
      <h1>CBX - Exercice technique (Martin Chanboung)</h1>
      <FeedbackForm onSuccess={() => setRefreshKey(k => k + 1)} />
      <Dashboard key={refreshKey} />
    </div>
  );
}