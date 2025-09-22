/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Args, Context, Info, Query, Resolver } from '@nestjs/graphql';
import { User } from './dtos/user-model';
import { UserService } from './user.service';
import { UserFilterInput } from './dtos/user.input';
import { GraphQLResolveInfo } from 'graphql';
import * as graphqlFields from 'graphql-fields';
import { Fields, parseFields } from 'src/lib/graphQlFields';
import { UseGuards } from '@nestjs/common';
import {
  AuthenticatedRequest,
  GqlAuthGuard,
} from '../auth/guards/gql-auth.guard';
import { SafeUser } from './dtos/safeUser.dto';

@Resolver(() => User)
export class UserResolver {
  constructor(private userservice: UserService) {}

  @Query(() => [User])
  async users(
    @Args('filter', { nullable: true }) filter: UserFilterInput,
    @Info() info: GraphQLResolveInfo,
  ): Promise<User[]> {
    const fields = graphqlFields(info) as Fields;
    const select = parseFields(fields);
    const users = (await this.userservice.getUsers(
      select,
      filter ?? {},
    )) as unknown as User[];
    return users;
  }

  @UseGuards(GqlAuthGuard)
  @Query(() => SafeUser, { nullable: true })
  async me(
    @Context('req') req: AuthenticatedRequest,
  ): Promise<SafeUser | null> {
    const user = req.user;
    if (!user?.sub) return null;
    return this.userservice.getUserById(user.sub);
  }
}
