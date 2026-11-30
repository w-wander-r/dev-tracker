import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../src/server.js';
import { prisma } from '../src/db.js';


describe('Auth API', () => {
    const TEST_EMAIL = 'authDB-test@test.com';
    const TEST_PASSWORD = 'password123';
    afterAll(async () => {
        await prisma.user.deleteMany({where: {email: TEST_EMAIL}});
    })

    // TEST REGISTRATION
    it('POST /api/auth/register - should create a new user', async () => {
        // request
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                email: TEST_EMAIL,
                password: TEST_PASSWORD
            });

        // assert
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('user');
        expect(response.body.user.email).toBe(TEST_EMAIL);
        expect(response.body.user).not.toHaveProperty('password');
    });

    it('POST /api/auth/register - should fail without email', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({password: 'password123'});

        expect(response.status).toBe(400);
    });

    // TEST LOGIN
    it('POST /api/auth/login - should return a token for valid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: TEST_EMAIL, password: TEST_PASSWORD });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
    expect(response.body.user.email).toBe(TEST_EMAIL);
    expect(response.body.user).not.toHaveProperty('password');
  });

  it('POST /api/auth/login - should fail with wrong password', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: TEST_EMAIL, password: 'wrongPassword' });

    expect(response.status).toBe(401);
    expect(response.body.error).toBe('Invalid credentials');
  });

  it('POST /api/auth/login - should fail if email does not exist', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ghost@test.com', password: TEST_PASSWORD });

    expect(response.status).toBe(401);
  });

  it('POST /api/auth/login - should fail if fields are missing', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: TEST_EMAIL });

    expect(response.status).toBe(400);
  });
});