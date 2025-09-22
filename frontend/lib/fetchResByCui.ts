import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";

const GET_RES_BY_CUISINE = gql`
  query GetRestaurants($cuisine: String!, $city: String) {
    restaurants(filter: { cuisine: $cuisine, city: $city }) {
      name
      restaurant_id
    }
  }
`;

export async function fetchResByCuisine(cuisine: string, city: string) {
  const client = getClient();
  const { data } = await client.query({
    query: GET_RES_BY_CUISINE,
    variables: { cuisine, city },
    fetchPolicy: "network-only",
  });
  return data?.restaurants;
}
