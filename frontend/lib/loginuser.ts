import { gql } from "@apollo/client";
import { client } from "./apollo-client";

const LOGIN_USER = gql`
  mutation loginUser($identifier: String!, $password: String!) {
    login(data: { identifier: $identifier, password: $password }) {
      message
    }
  }
`;

export async function LoginUser(identifier: string, password: string) {
  const { data } = await client.mutate({
    mutation: LOGIN_USER,
    variables: { identifier, password },
  });
  return data?.login?.message;
}
