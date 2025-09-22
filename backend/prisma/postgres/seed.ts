import { PrismaClient, Role } from '../generated/postgres';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

const prisma = new PrismaClient();

async function main() {
  // ✅ Correct path to the CSV file
  const filePath = path.resolve(__dirname, '../../../data/random_users.csv');
  const fileContent = fs.readFileSync(filePath, 'utf-8');

  // ✅ Define expected CSV shape
  interface CsvUser {
    userId: string;
    fist_name: string;
    last_name: string;
    username: string;
    email: string;
    phone: string;
    role: 'customer' | 'manager' | 'admin';
    orderIds: string;
    restaurantIds: string;
    address: string;
    city: string;
    tempCity: string;
    state: string;
    password: string;
    profilePic: string;
    refreshToken: string;
    createdAt: Date;
    updatedAt: Date;
  }

  // ✅ Type-safe parse
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
  }) as CsvUser[];

  for (const row of records) {
    const {
      userId
      first_name,
      last_name
      username,
      email,
      phone,
      role,
      orderIds,
      restaurantIds,
      address,
      city,
      state,
      password,
      profilePic,
      refreshToken,
      createdAt,
      updatedAt
    } = row;

    const parsedOrderIds = orderIds
      ? orderIds.split(',').map((id) => Number(id.trim()))
      : [];

    const parsedRestaurantIds = restaurantIds
      ? restaurantIds.split(',').map((id) => Number(id.trim()))
      : [];

    await prisma.user.create({
      data: {
        userId,
        first_name,
        last_name,
        username,
        email,
        phone,
        role: role as Role,
        orderIds: parsedOrderIds,
        restaurantIds: parsedRestaurantIds,
        address,
        city,
        tempCity,
        state,
        password,
        profilePic,
        refreshToken,
        createdAt,
        updatedAt
      },
    });
  }

  console.log('✅ Users imported.');
}

// ✅ Clean error handling
main()
  .catch((e: unknown) => {
    if (e instanceof Error) {
      console.error('❌ Error:', e.message);
    } else {
      console.error('❌ Unknown error:', String(e));
    }
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
