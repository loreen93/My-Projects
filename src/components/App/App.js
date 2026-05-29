import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UserComponent from "../User/UserComponent";
import CreateUserComponent from "../User/CreateUserComponent";
import UserDetailPage from "../User/UserDetailPage";
import EditUserDetails from "../User/EditUserDetails";

const App = () => {
  return (
    <Router>
      <div>
        <h1
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            backgroundColor: "#E10ED8",
            color: "#fff",
          }}
        >
          GraphQL CRUD Application
          <Link to="/" style={{ cursor: "pointer", margin: 0, color: "#fff" }}>
            Home
          </Link>
        </h1>

        <Routes>
          <Route path="/" element={<UserComponent />} />
          <Route path="/create-user" element={<CreateUserComponent />} />
          <Route path="/user/:userId" element={<UserDetailPage />} />
          <Route path="/edit-user/:userId" element={<EditUserDetails />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
