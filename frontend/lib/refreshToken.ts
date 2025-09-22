import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import { gql } from "@apollo/client";

const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshToken {
    refreshToken {
      accessToken
    }
  }
`;

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
  credentials: "include",
});

export async function fetchRefreshToken(): Promise<string | null> {
  const internalClient = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });

  try {
    const { data } = await internalClient.mutate({
      mutation: REFRESH_TOKEN_MUTATION,
    });

    return data?.refreshToken?.accessToken ?? null;
  } catch (error) {
    console.error("Failed to refresh token:", error);
    return null;
  }
}
