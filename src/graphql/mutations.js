// src/graphql/mutations.js
import { gql } from '@apollo/client';//The gql function is used to parse GraphQL query strings into a format that Apollo Client can understand.

export const CREATE_USER = gql`
  mutation createUser($firstname: String!, $lastname: String!, $phone: String!, $email: String!) {
    createUser(firstname: $firstname, lastname: $lastname, phone: $phone, email: $email) {
      id
      firstname
      lastname
      email
      phone
    }
  }
`;
export const EDIT_USER = gql`
  mutation editUser($id: ID!, $firstname: String!, $lastname: String!, $phone: String!, $email: String!) {
    editUser(id: $id, firstname: $firstname, lastname: $lastname, phone: $phone, email: $email) {
      id
      firstname
      lastname
      email
      phone
    }
  }
`;

export const DELETE_USER = gql`
  mutation deleteUser($id: ID!) {
    deleteUser(id: $id) {
      id
      firstname
      lastname
      email
      phone
    }
  }
`;
