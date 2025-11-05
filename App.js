import React from 'react';
import UserList from './components/UserList';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>API Checkpoint - Liste des utilisateurs</h1>
        <p>Consommer l'API jsonplaceholder pour récupérer la liste des users.</p>
      </header>

      <main>
        <UserList />
      </main>

      <footer className="app-footer">
        <small>Exemple réalisé avec axios et useEffect / useState</small>
      </footer>
    </div>
  );
}

export default App;
