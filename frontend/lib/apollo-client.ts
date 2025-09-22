"use client";
import {
  ApolloClient,
  createHttpLink,
  from,
  InMemoryCache,
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { fromPromise } from "@apollo/client/link/utils";

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
  credentials: "include",
});

const errorLink = onError(({ graphQLErrors, operation, forward }) => {
  if (
    graphQLErrors?.some((err) => err.extensions?.code === "UNAUTHENTICATED")
  ) {
    return fromPromise(
      fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT!, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: `
            mutation {
              refresh {
                accessToken
                refreshToken
              }
            }
          `,
        }),
      }).then((res) => {
        if (!res.ok) throw new Error("Refresh failed");
        return true;
      })
    ).flatMap(() => forward(operation));
  }
});

export const client = new ApolloClient({
  link: from([errorLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    query: {
      fetchPolicy: "network-only",
      errorPolicy: "all",
    },
  },
});
