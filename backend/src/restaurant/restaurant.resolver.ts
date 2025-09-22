/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Query, Resolver, Info, Args, Int } from '@nestjs/graphql';
import { Restaurant } from './dtos/restaurant-model';
import { GraphQLResolveInfo } from 'graphql';
import * as graphqlFields from 'graphql-fields';
import { RestaurantService } from './restaurant.service';
import { Fields, parseFields } from 'src/lib/graphQlFields';
import { InfiniteCity } from './dtos/cityName-model';
import { CityName, RestaurantFilterInput } from './dtos/Res.input';

@Resolver(() => Restaurant)
export class RestaurantResolver {
  constructor(private restaurantservice: RestaurantService) {}

  @Query(() => [Restaurant])
  async restaurants(
    @Args('filter', { nullable: true }) filter: RestaurantFilterInput,
    @Info() info: GraphQLResolveInfo,
  ): Promise<Restaurant[]> {
    const fields = graphqlFields(info) as Fields;
    const select = parseFields(fields);
    const restaurants = (await this.restaurantservice.getRestaurants(
      select,
      filter ?? {},
    )) as unknown as Restaurant[];
    return restaurants.map((restaurant: Restaurant) => ({
      ...restaurant,
    })) as Restaurant[];
  }

  @Query(() => Restaurant)
  async resById(
    @Args('restaurant_id', { type: () => Int }) restaurant_id: number,
    @Info() info: GraphQLResolveInfo,
  ): Promise<Restaurant> {
    const fields = graphqlFields(info) as Fields;
    const select = parseFields(fields);
    const resById = (await this.restaurantservice.getRestaurantById(
      restaurant_id,
      select,
    )) as unknown as Restaurant;
    return resById;
  }

  @Query(() => InfiniteCity)
  async infiniteCities(@Args('input') input: CityName) {
    return this.restaurantservice.getUniqueCities(input);
  }
}
