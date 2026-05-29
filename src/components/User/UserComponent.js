// src/components/User/UserComponent.js
import React, { useEffect } from "react";
import { useQuery, gql, useMutation } from "@apollo/client";
import { DELETE_USER } from "../../graphql/mutations";
import { GET_ALL_USERS } from "../../graphql/queries";
import { useNavigate, Link } from "react-router-dom";

const UserComponent = () => {
  const { loading, error, data, refetch } = useQuery(GET_ALL_USERS);
  console.log("FSFDSAFDS", data);
  const navigate = useNavigate();
  useEffect(() => {
    refetch(); // Refetch data whenever the component mounts or updates
  }, []);
  const [deleteUser] = useMutation(DELETE_USER, {
    // After deleting, refetch the GET_ALL_USERS query to update the list
    onCompleted: () => {
      refetch();
    },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleEditUser = (userDetails) => {
    let user_id = userDetails.id;
    navigate(`/edit-user/${user_id}`, {
      state: { userDetails },
    });
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser({ variables: { id } });
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };
  return (
    <div>
      <div
        style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}
      >
        <h1 style={{ color: "#673AB7" }}>Users List</h1>
      </div>
      {data.getAllUsers.map((user) => (
        <div
          key={user.id}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 20,
            flexDirection: "row",
          }}
        >
          <p
            style={{
              marginTop: "2%",
              width: 200,
              color: "#088176",
              fontWeight: "800",
              fontSize: 20,
            }}
          >
            {user.firstname} {user.lastname}
          </p>
          <p
            style={{
              marginTop: "2%",
              width: 300,
              color: "#F912AF",
              fontWeight: "800",
              fontSize: 20,
            }}
          >
            Email: {user.email}
          </p>
          <p
            style={{
              marginTop: "2%",
              width: 200,
              color: "#121CF9",
              fontWeight: "800",
              fontSize: 20,
            }}
          >
            Phone: {user.phone}
          </p>
          <button
            style={{
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: 10,
              width: 100,
              height: 30,
              marginTop: 25,
            }}
            onClick={() => handleEditUser(user)}
          >
            Edit
          </button>
          <button
            style={{
              backgroundColor: "#ff4d4d",
              color: "white",
              border: "none",
              width: 100,
              borderRadius: 10,
              height: 30,
              marginTop: 25,
            }}
            onClick={() => handleDeleteUser(user.id)}
          >
            Delete
          </button>
        </div>
      ))}
      <div style={{ justifyContent: "center", display: "flex", marginTop: 30 }}>
        <button
          style={{
            backgroundColor: "#F6B214",
            color: "white",
            border: "none",
            borderRadius: 10,
            width: 150,
            height: 50,
          }}
          onClick={() => navigate(`/create-user`)}
        >
          Add User
        </button>
      </div>
    </div>
  );
};

export default UserComponent;
