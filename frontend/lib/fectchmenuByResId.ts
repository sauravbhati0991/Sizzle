import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";

const GET_MENU_BY_RES_ID = gql`
  query GetMenuByResId($restaurant_id: Int!) {
    menuByResId(restaurant_id: $restaurant_id) {
      restaurant_id
      menu
    }
  }
`;

export async function fetchMenuByResId(restaurantId: number | string) {
  const client = getClient();
  const { data } = await client.query({
    query: GET_MENU_BY_RES_ID,
    variables: { restaurant_id: Number(restaurantId) },
    fetchPolicy: "network-only",
  });
  return data?.menuByResId || [];
}
