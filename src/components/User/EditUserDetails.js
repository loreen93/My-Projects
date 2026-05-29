import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { EDIT_USER } from "../../graphql/mutations";
import { useParams, useLocation } from "react-router-dom";

const EditUserDetails = () => {
  const { userId } = useParams();
  const location = useLocation();
  const { userDetails } = location.state || {};
  const [editUser] = useMutation(EDIT_USER);
  const [user, setUser] = useState({
    firstname: userDetails.firstname,
    lastname: userDetails.lastname,
    phone: userDetails.phone,
    email: userDetails.email,
  });
  const [editedUser, setEditedUser] = useState(null); 
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const variables = { id: userId, ...user };
    try {
      const { data } = await editUser({
        variables: variables,
      });
      setEditedUser(data.editUser); 
      setError(null); 
    } catch (error) {
      console.error("GraphQL error:", error);
      setError(error.message || "An error occurred");
    }
  };
  const labelStyles = {
    fontFamily: "Arial, sans-serif",
    fontWeight: "600",
    fontSize: 25,
    marginLeft: 20,
  };

  const inputStyles = {
    alignContent: "center",
    backgroundColor: "rgb(215, 189, 226 )",
    color: "black",
    padding: 10,
    border: "none",
    borderRadius: 10,
    marginLeft: 10,
  };

  const SubmitStyles = {
    alignContent: "center",
    backgroundColor: "#14F8E3",
    color: "green",
    padding: 20,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    marginTop: 40,
    marginLeft: "45%",
     };

  const errorStyles = {
    color: "red",
  };
  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <label style={labelStyles}>First Name:</label>
          <input
            name="firstname"
            value={user.firstname}
            onChange={handleChange}
            placeholder="Enter First Name"
            style={inputStyles}
          />
          <label style={labelStyles}>Last Name:</label>
          <input
            name="lastname"
            value={user.lastname}
            onChange={handleChange}
            placeholder="Enter Last Name"
            style={inputStyles}
          />
          <label style={labelStyles}>Phone Number:</label>
          <input
            name="phone"
            value={user.phone}
            onChange={handleChange}
            placeholder="Enter Phone Number"
            style={inputStyles}
          />
          <label style={labelStyles}>Email:</label>
          <input
            name="email"
            value={user.email}
            onChange={handleChange}
            placeholder="Enter Email"
            style={inputStyles}
          />

          <button type="submit" style={SubmitStyles}>
            Edit User
          </button>
        </form>

        {editedUser && (
          <div>
            <h2>Edited User Details:</h2>
            <p>
              Name: {editedUser.firstname} {editedUser.lastname}
            </p>
            <p>Email: {editedUser.email}</p>
            <p>Phone: {editedUser.phone}</p>
          </div>
        )}

        {error && (
          <div style={{ color: "red" }}>
            <p>Error: {error}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default EditUserDetails;
