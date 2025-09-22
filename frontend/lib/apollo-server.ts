import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import fetch from "cross-fetch";

export const getClient = (cookies?: string) => {
  return new ApolloClient({
    ssrMode: true,
    link: new HttpLink({
      uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT, // or a different env if needed
      credentials: "include",
      fetch,
      headers: {
        ...(cookies ? { cookie: cookies } : {}), // ✅ only set if cookies exist
      },
    }),
    cache: new InMemoryCache(),
  });
};
