import React, { useEffect, useState } from 'react';
import { getFeedbacks } from '../api';

export default function Dashboard() {
  const [data, setData] = useState({ count: 0, averageRating: 0, feedbacks: [] });

  useEffect(() => {
    getFeedbacks().then(setData);
  }, []);

  return (
    <div>
      <h3>Tableau de bord</h3>
      <p>Total avis : {data.count}</p>
      <p>Note moyenne : {data.averageRating}</p>
      <ul>
        {data.feedbacks.map(f => (
          <li key={f.id}>{f.name} - {f.rating} - {f.comment}</li>
        ))}
      </ul>
    </div>
  );
}