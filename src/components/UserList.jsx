import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./userlist.css";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Erreur de chargement :", error));
  }, []);

  return (
    <div>
      <h2>Liste des utilisateurs</h2>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            <Link to={`/users/${user.id}`}>
              <strong>{user.name}</strong>
              <p>@{user.username}</p>
              <p>{user.email}</p>
              <p>{user.address.city}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
