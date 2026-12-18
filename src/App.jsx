import { useState } from "react";
import { users as initialUsers } from "./data/users";
import Table from "./components/Table";
import "./App.css";

function Modal({ onClose }) {
  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-head">
          <h2>Add new user</h2>
          <button className="close" onClick={onClose}>
            ✕
          </button>
        </div>

        <input type="text" placeholder="Ism" />
        <input type="text" placeholder="Familiya" />
        <input type="text" placeholder="Kasbi" />
        <input type="number" placeholder="Yosh" />
        <input type="text" placeholder="Rasm URL" />

        <div className="actions">
          <button type="button" className="btn primary">
            Qo'shish
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Users</h1>
        <button className="btn primary" onClick={() => setIsOpen(true)}>
          + Add new user
        </button>
      </div>

      <Table users={users} onDelete={handleDelete} />

      {isOpen && <Modal onClose={() => setIsOpen(false)} />}
    </div>
  );
}
