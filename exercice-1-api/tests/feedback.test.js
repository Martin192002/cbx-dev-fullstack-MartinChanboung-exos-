const request = require('supertest');
const app = require('../src/index');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../src/data/db.json');

describe('Feedback API', () => {
  beforeEach(() => {
    const seed = { feedbacks: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2));
  });

  test('POST /api/feedback creates a feedback', async () => {
    const res = await request(app)
      .post('/api/feedback')
      .send({ name: 'Test', rating: 4, comment: 'Ok' })
      .expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body.rating).toBe(4);
  });

  test('GET /api/feedback returns aggregates', async () => {
    await request(app).post('/api/feedback').send({ name: 'A', rating: 5 });
    await request(app).post('/api/feedback').send({ name: 'B', rating: 3 });

    const res = await request(app).get('/api/feedback').expect(200);
    expect(res.body.count).toBe(2);
    expect(res.body.averageRating).toBe(4);
  });
});
