/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Query, Resolver, Info, Args, Int } from '@nestjs/graphql';
import { Menu } from './dtos/menu-model';
import { MenuService } from './menu.service';
import { GraphQLResolveInfo } from 'graphql';
import * as graphqlFields from 'graphql-fields';
import { parseFields, Fields } from 'src/lib/graphQlFields';
import { MenuInputFilter } from './dtos/menu.input';

@Resolver(() => Menu)
export class MenuResolver {
  constructor(private menuservice: MenuService) {}

  @Query(() => [Menu])
  async menus(
    @Args('filter', { nullable: true }) filter: MenuInputFilter,
    @Info() info: GraphQLResolveInfo,
  ): Promise<Menu[]> {
    const fields = graphqlFields(info) as Fields;
    const select = parseFields(fields);
    const menus = (await this.menuservice.getMenus(
      select,
      filter ?? {},
    )) as unknown as Menu[];
    return menus.map((menu: Menu) => ({
      ...menu,
      createdAt: menu.createdAt ?? new Date(),
      updatedAt: menu.updatedAt ?? new Date(),
    })) as Menu[];
  }

  @Query(() => Menu)
  async menuByResId(
    @Args('restaurant_id', { type: () => Int }) restaurant_id: number,
    @Info() info: GraphQLResolveInfo,
  ): Promise<Menu> {
    const fields = graphqlFields(info) as Fields;
    const select = parseFields(fields);
    const menuByResId = (await this.menuservice.getMenuByResId(
      restaurant_id,
      select,
    )) as unknown as Menu;
    return menuByResId;
  }
}
