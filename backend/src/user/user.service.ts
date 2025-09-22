import { Injectable } from '@nestjs/common';
import { Fields } from 'src/lib/graphQlFields';
import { UserFilterInput } from './dtos/user.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { SafeUser } from './dtos/safeUser.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async getUsers(select: Fields, filter: UserFilterInput) {
    const searchableFields = [
      'first_name',
      'last_name',
      'username',
      'email',
      'phone',
      'city',
      'state',
    ] as const;

    const where = searchableFields.reduce(
      (acc, key) => {
        const value = filter[key];
        if (value) {
          acc[key] = {
            contains: value,
            mode: 'insensitive' as const,
          };
        }
        return acc;
      },
      {} as Record<string, any>,
    );
    if (filter?.userId) where.userId = filter.userId;
    if (filter?.role) where.role = filter.role;
    if (filter?.orderIds?.length) {
      where.orderIds = { hasSome: filter.orderIds };
    }
    if (filter?.restaurantIds?.length) {
      where.restaurantIds = { hasSome: filter.restaurantIds };
    }
    const users = await this.prisma.postgres.user.findMany({
      select,
      where,
    });
    return users;
  }

  async getUserById(userId: string, select?: Fields) {
    const userById = await this.prisma.postgres.user.findUnique({
      where: { userId },
      select: select ?? undefined,
    });
    return userById as SafeUser;
  }
}
