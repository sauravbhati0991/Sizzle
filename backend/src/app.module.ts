/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { MenuModule } from './menu/menu.module';
import { DateTimeResolver, GraphQLJSON } from 'graphql-scalars';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { GraphQLError, GraphQLFormattedError } from 'graphql';
import { HttpStatusPlugin } from './lib/http-status.plugin';

@Module({
  imports: [
    JwtModule.register({
      global: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      context: ({ req, res }) => ({ req, res }),
      sortSchema: true,
      csrfPrevention: false,
      playground: { settings: { 'request.credentials': 'include' } },
      resolvers: {
        JSON: GraphQLJSON,
        DateTime: DateTimeResolver,
      },
      formatError(error: GraphQLError): GraphQLFormattedError {
        const exception = error.extensions?.exception as
          | { status?: number; response?: unknown }
          | undefined;

        if (exception?.status === 400) {
          const resp = exception.response as {
            message?: string | string[];
            errors?: unknown;
          };

          return {
            message: 'Validation failed',
            extensions: {
              code: 'BAD_USER_INPUT',
              errors: resp.errors ?? resp.message,
              http: { status: 400 },
            },
          };
        }
        return error;
      },
      plugins: [HttpStatusPlugin],
    }),
    UserModule,
    PrismaModule,
    RestaurantModule,
    MenuModule,
    AuthModule,
  ],
})
export class AppModule {}
