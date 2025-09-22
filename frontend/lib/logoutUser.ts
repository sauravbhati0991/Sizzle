import { gql } from "@apollo/client";
import { client } from "./apollo-client";

const LOGOUT_MUTATION = gql`
  mutation LogoutUser($data: LogOutDto!) {
    logout(data: $data)
  }
`;

export async function logoutMe(identifier: string) {
  await client.mutate({
    mutation: LOGOUT_MUTATION,
    variables: { data: { identifier } },
    fetchPolicy: "network-only",
  });
}
