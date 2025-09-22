import { gql } from "@apollo/client";
import { getClient } from "./apollo-server";
import { cookies } from "next/headers";

const ME_QUERY = gql`
  query me {
    me {
      userId
      username
      city
      tempCity
    }
  }
`;

export async function fetchMeNav() {
  const cookieStore = await cookies();
  const cookieMap = new Map(cookieStore.getAll().map((c) => [c.name, c.value]));

  const hasRefreshToken = cookieMap.has("rt");
  if (!hasRefreshToken) {
    return null;
  }
  const cookieHeader = cookieStore
    .getAll()
    .map((C) => `${C.name}=${C.value}`)
    .join("; ");
  const client = getClient(cookieHeader);
  const { data } = await client.query({
    query: ME_QUERY,
    fetchPolicy: "network-only",
  });
  return data?.me;
}
