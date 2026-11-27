import { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import UserContextspro from "./contexts/UserContextspro";
import Profile from "./components/Profile";

function App() {
  return (
    <UserContextspro>
      <h1>React With Chai and Share is importent</h1>
      <Login />
      <Profile />
    </UserContextspro>
  );
}

export default App;
