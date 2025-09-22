import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";

const GET_CITY_RES_CUI = gql`
  query GetRestaurants($city: String) {
    restaurants(filter: { city: $city }) {
      name
      rating
      cuisine
      restaurant_id
      rating_count
    }
  }
`;

export async function fetchResCui(city: string) {
  const client = getClient();
  const { data } = await client.query({
    query: GET_CITY_RES_CUI,
    variables: { city },
    fetchPolicy: "network-only",
  });
  return data?.restaurants;
}
