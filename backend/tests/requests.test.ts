import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../src/app';
import { prisma } from '../src/lib/prisma';

describe('Quote Requests API', () => {
  let createdId: string;

  beforeAll(async () => {
    await prisma.$connect();
  });

  afterAll(async () => {
    if (createdId) {
      await prisma.quoteRequest.deleteMany({ where: { id: createdId } });
    }
    await prisma.$disconnect();
  });

  it('rejects invalid input with 400 and clear field errors', async () => {
    const res = await request(app).post('/api/requests').send({
      title: 'Hi',
      category: 'InvalidCategory',
      budgetAed: -50,
      city: '',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
    expect(res.body.details.title).toBeDefined();
    expect(res.body.details.budgetAed).toBeDefined();
  });

  it('creates a new quote request and returns quoteCount = 0', async () => {
    const res = await request(app).post('/api/requests').send({
      title: 'Install ceiling fan in bedroom',
      category: 'Electrical',
      budgetAed: 250,
      city: 'Dubai',
    });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Install ceiling fan in bedroom');
    expect(res.body.quoteCount).toBe(0);
    createdId = res.body.id;
  });

  it('lists requests and filters by category', async () => {
    const res = await request(app).get('/api/requests?category=Electrical');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.every((item: { category: string }) => item.category === 'Electrical')).toBe(true);
    expect(res.body.some((item: { id: string }) => item.id === createdId)).toBe(true);
  });
});