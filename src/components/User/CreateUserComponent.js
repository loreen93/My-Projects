import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "../../graphql/mutations";

const CreateUserComponent = () => {
  const [createUser] = useMutation(CREATE_USER);
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
  });
  const [createdUser, setCreatedUser] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("User", user);
      const { data } = await createUser({
        variables: user,
      });
      setCreatedUser(data.createUser);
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
    backgroundColor: "rgb(26, 188, 156)",
    color: "white",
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
            Create User
          </button>
        </form>

        {createdUser && (
          <div>
            <h2>Created User Details:</h2>
            <p>
              Name: {createdUser.firstname} {createdUser.lastname}
            </p>
            <p>Email: {createdUser.email}</p>
            <p>Phone: {createdUser.phone}</p>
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

export default CreateUserComponent;
