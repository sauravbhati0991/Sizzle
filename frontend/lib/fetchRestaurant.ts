import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";

const GET_RESTAURANT_DETAIL = gql`
  query GetRestaurantDetaile($restaurant_id: Int!) {
    resById(restaurant_id: $restaurant_id) {
      name
      rating
      cuisine
      rating_count
      address
      city
    }
  }
`;

export async function fetchRestaurantDetail(restaurantId: number) {
  const client = getClient();
  const { data } = await client.query({
    query: GET_RESTAURANT_DETAIL,
    variables: { restaurant_id: restaurantId },
    fetchPolicy: "network-only",
  });
  return data?.resById || [];
}
