import type {
  ApolloServerPlugin,
  GraphQLRequestListener,
  GraphQLRequestContextWillSendResponse,
} from '@apollo/server';
import { Request, Response } from 'express';

export interface MyGraphQLContext {
  req: Request;
  res: Response;
}

export const HttpStatusPlugin: ApolloServerPlugin<MyGraphQLContext> = {
  requestDidStart(): Promise<GraphQLRequestListener<MyGraphQLContext>> {
    return Promise.resolve({
      async willSendResponse(
        ctx: GraphQLRequestContextWillSendResponse<MyGraphQLContext>,
      ): Promise<void> {
        await Promise.resolve();

        const body = ctx.response.body;
        if (body.kind !== 'single') return;

        const errors = body.singleResult.errors ?? [];
        if (!errors.length || !ctx.response.http) return;

        const { extensions } = errors[0];

        const explicit = extensions?.http as { status?: number } | undefined;
        if (explicit?.status) {
          ctx.response.http.status = explicit.status;
          return;
        }

        switch (extensions?.code) {
          case 'BAD_REQUEST':
            ctx.response.http.status = 400;
            break;
          case 'UNAUTHENTICATED':
            ctx.response.http.status = 401;
            break;
          case 'FORBIDDEN':
            ctx.response.http.status = 403;
            break;
          default:
            ctx.response.http.status = 500;
        }
      },
    });
  },
};
