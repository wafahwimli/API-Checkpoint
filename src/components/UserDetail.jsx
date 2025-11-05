import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./userdetail.css";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => setUser(data))
      .catch((error) => console.error("Erreur de chargement :", error));
  }, [id]);

  if (!user) {
    return <p>Chargement...</p>;
  }

  return (
    <div className="user-detail-container">
      <h2>Détails de l’utilisateur</h2>
      <p><strong>Nom :</strong> {user.name}</p>
      <p><strong>Nom d’utilisateur :</strong> @{user.username}</p>
      <p><strong>Email :</strong> {user.email}</p>
      <p><strong>Téléphone :</strong> {user.phone}</p>
      <p><strong>Ville :</strong> {user.address.city}</p>
      <Link to="/" className="back-link">⬅ Retour à la liste</Link>
    </div>
  );
};

export default UserDetail;
