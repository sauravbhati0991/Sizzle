import { PrismaClient } from '../generated/postgres';
import * as fs from 'fs';
import * as csv from 'csv-parser';

const prisma = new PrismaClient();

async function main() {
  const rows: any[] = [];

  // 1. Read CSV
  await new Promise<void>((resolve) => {
    fs.createReadStream('../data/RestaurantData_cleaned.csv')
      .pipe(csv())
      .on('data', (row) => rows.push(row))
      .on('end', () => resolve());
  });

  // 2. Transform & insert
  const data = rows.map((r) => ({
    restaurant_id: Number(r.restaurant_id),
    city: r.city,
    name: r.name,
    rating: r.rating || null,
    rating_count: r.rating_count || null,
    cuisine: r.cuisine || null,
    createdAt: new Date(r.createdAt),
    updatedAt: new Date(r.updatedAt),
    address: r.address || null,
    // managers column like "[1,2,5]"
    managers: JSON.parse(r.managers ?? '[]').map(Number),
  }));

  // Batch insert; skip duplicates if rerun
  await prisma.restaurant.createMany({
    data,
    skipDuplicates: true,
  });

  console.log(`Imported ${data.length} restaurants.`);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
