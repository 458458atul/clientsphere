import 'dotenv/config';
import request from 'supertest';
import app from '../src/app';

describe('ClientSphere API Tests', () => {
  
  it('should return 200 OK for health check', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual('success');
  });

  it('should return 401 Unauthorized for leads without token', async () => {
    const res = await request(app).get('/api/v1/leads');
    expect(res.statusCode).toEqual(401);
    expect(res.body.message).toContain('Unauthorized');
  });
});