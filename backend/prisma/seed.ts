import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.quote.deleteMany();
  await prisma.quoteRequest.deleteMany();

  await prisma.quoteRequest.create({
    data: {
      title: 'Deep clean 2BHK apartment in Marina',
      category: 'Cleaning',
      budgetAed: 450,
      city: 'Dubai',
      quotes: {
        create: [
          { provider: 'Sparkle Home UAE', amountAed: 420, notes: 'Includes balcony & kitchen' },
          { provider: 'CleanPro Dubai', amountAed: 460, notes: '4-hour team of 2' },
        ],
      },
    },
  });

  await prisma.quoteRequest.create({
    data: {
      title: 'Split AC maintenance and gas refill',
      category: 'AC Repair',
      budgetAed: 300,
      city: 'Abu Dhabi',
      quotes: {
        create: [
          { provider: 'CoolBreeze Technical', amountAed: 280, notes: '30-day warranty' },
        ],
      },
    },
  });

  await prisma.quoteRequest.create({
    data: {
      title: 'Kitchen sink pipe leak fix',
      category: 'Plumbing',
      budgetAed: 200,
      city: 'Sharjah',
    },
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });