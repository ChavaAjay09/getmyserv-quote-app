import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { createRequestSchema } from '../validators/requestSchema';

const router = Router();

// GET /api/requests?category=Cleaning
router.get('/', async (req, res) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';

    const requests = await prisma.quoteRequest.findMany({
      where: category && category !== 'All' ? { category } : undefined,
      include: {
        _count: {
          select: { quotes: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const formatted = requests.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      budgetAed: item.budgetAed,
      city: item.city,
      createdAt: item.createdAt,
      quoteCount: item._count.quotes,
    }));

    return res.json(formatted);
  } catch (error) {
    console.error('Error fetching requests:', error);
    return res.status(500).json({ error: 'Failed to load quote requests' });
  }
});

// POST /api/requests
router.post('/', async (req, res) => {
  const parsed = createRequestSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: 'Validation failed',
      details: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    const created = await prisma.quoteRequest.create({
      data: parsed.data,
      include: {
        _count: {
          select: { quotes: true },
        },
      },
    });

    return res.status(201).json({
      id: created.id,
      title: created.title,
      category: created.category,
      budgetAed: created.budgetAed,
      city: created.city,
      createdAt: created.createdAt,
      quoteCount: created._count.quotes,
    });
  } catch (error) {
    console.error('Error creating request:', error);
    return res.status(500).json({ error: 'Failed to create quote request' });
  }
});

export default router;