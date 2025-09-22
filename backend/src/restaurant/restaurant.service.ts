import { Injectable } from '@nestjs/common';
import { Fields } from 'src/lib/graphQlFields';
import { PrismaService } from 'src/prisma/prisma.service';
import { CityName, RestaurantFilterInput } from './dtos/Res.input';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  async getRestaurants(select: Fields, filter: RestaurantFilterInput) {
    const searchableFields = [
      'city',
      'name',
      'cuisine',
      'rating',
      'rating_count',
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

    if (filter.restaurant_id) {
      where.restaurant_id = filter.restaurant_id;
    }

    const restaurants = await this.prisma.postgres.restaurant.findMany({
      select,
      where,
    });
    return restaurants;
  }

  async getUniqueCities(input: CityName) {
    const { take, cursor, search } = input;

    const cities = await this.prisma.postgres.restaurant.findMany({
      distinct: ['city'],
      where: {
        ...(cursor && { city: { gt: cursor } }),
        ...(search && {
          city: {
            startsWith: search,
            mode: 'insensitive' as const,
          },
        }),
      },
      orderBy: { city: 'asc' },
      take: take + 1,
      select: { city: true },
    });

    const hasMore = cities.length > take;
    const cityname = hasMore ? cities.slice(0, take) : cities;

    return {
      cityname,
      nextCursor: hasMore ? cityname[cityname.length - 1].city : null,
      hasMore,
    };
  }

  async getRestaurantById(res_id: number, select: Fields) {
    const resById = await this.prisma.postgres.restaurant.findUnique({
      where: { restaurant_id: res_id },
      select,
    });
    return resById;
  }
}
