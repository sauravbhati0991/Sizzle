import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";

const GET_ALL_USERS = gql`
  query getallusers {
    users {
      id
      username
      email
      role
      city
    }
  }
`;

export async function fetchUsers() {
  const client = getClient();
  const { data } = await client.query({
    query: GET_ALL_USERS,
    fetchPolicy: "network-only",
  });
  return data?.users || [];
}
