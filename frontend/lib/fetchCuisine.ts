import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";

const GET_ALL_CUISINE = gql`
  query GetAllCuisines {
    restaurants {
      cuisine
      city
      restaurant_id
    }
  }
`;

export async function fetchAllCui() {
  const client = getClient();
  const { data } = await client.query({
    query: GET_ALL_CUISINE,
    fetchPolicy: "network-only",
  });
  return data?.restaurants;
}
