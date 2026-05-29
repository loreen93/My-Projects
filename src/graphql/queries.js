// src/graphql/queries.js
import { gql } from "@apollo/client";

export const GET_USER = gql`
  query getUser($id: Int!) {
    getUser(id: $id) {
      id
      firstname
      lastname
      email
      phone
      todos {
        id
        title
        description
      }
    }
  }
`;

export const GET_ALL_USERS = gql`
  query {
    getAllUsers {
      id
      firstname
      lastname
      email
      phone
    }
  }
`;
