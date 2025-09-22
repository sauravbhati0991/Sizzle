import { Injectable } from '@nestjs/common';
import { Fields } from 'src/lib/graphQlFields';
import { PrismaService } from 'src/prisma/prisma.service';
import { MenuInputFilter } from './dtos/menu.input';

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService) {}

  async getMenus(select: Fields, filter: MenuInputFilter) {
    const searchableFields = ['id', 'menu'] as const;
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

    if (filter.restaurant_id) where.restaurant_id = filter.restaurant_id;
    const menus = await this.prisma.mongo.menu.findMany({ select, where });
    return menus;
  }

  async getMenuByResId(res_id: number, select: Fields) {
    const menuByResId = await this.prisma.mongo.menu.findUnique({
      where: { restaurant_id: res_id },
      select: select,
    });
    return menuByResId;
  }
}
