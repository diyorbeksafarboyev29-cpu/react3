import { useState } from "react";
import { users as initialUsers } from "./data/users";
import Table from "./components/Table";
import "./App.css";

function UserModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user?.name || "",
    lastname: user?.lastname || "",
    job: user?.job || "",
    age: user?.age || "",
    image: user?.image || "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.lastname.trim() ||
      !form.job.trim() ||
      !form.age
    ) {
      setError("Ism, familiya, kasb va yoshni to'ldiring!");
      return;
    }

    onSave({
      name: form.name.trim(),
      lastname: form.lastname.trim(),
      job: form.job.trim(),
      age: Number(form.age),
      image: form.image.trim() || `https://i.pravatar.cc/150?u=${Date.now()}`,
    });
  };

  return (
    <div className="overlay" onClick={onClose}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="modal-head">
          <h2>{user ? "Edit user" : "Add new user"}</h2>
          <button type="button" className="close" onClick={onClose}>
            ✕
          </button>
        </div>

        <input
          name="name"
          placeholder="Ism"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="lastname"
          placeholder="Familiya"
          value={form.lastname}
          onChange={handleChange}
        />
        <input
          name="job"
          placeholder="Kasbi"
          value={form.job}
          onChange={handleChange}
        />
        <input
          name="age"
          type="number"
          min="1"
          placeholder="Yosh"
          value={form.age}
          onChange={handleChange}
        />
        <input
          name="image"
          placeholder="Rasm URL (ixtiyoriy)"
          value={form.image}
          onChange={handleChange}
        />

        {error && <p className="error">{error}</p>}

        <div className="actions">
          <button type="submit" className="btn primary">
            {user ? "Saqlash" : "Qo'shish"}
          </button>
          <button type="button" className="btn" onClick={onClose}>
            Bekor qilish
          </button>
        </div>
      </form>
    </div>
  );
}

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [isOpen, setIsOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const openAdd = () => {
    setEditingUser(null);
    setIsOpen(true);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditingUser(null);
  };

  // CREATE + UPDATE
  const handleSave = (data) => {
    if (editingUser) {
      setUsers(
        users.map((u) => (u.id === editingUser.id ? { ...u, ...data } : u)),
      );
    } else {
      setUsers([{ id: Date.now(), ...data }, ...users]);
    }
    closeModal();
  };

  // DELETE
  const handleDelete = (id) => {
    if (window.confirm("Rostdan ham o'chirmoqchimisiz?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Users</h1>
        <button className="btn primary" onClick={openAdd}>
          + Add new user
        </button>
      </div>

      <Table users={users} onEdit={openEdit} onDelete={handleDelete} />

      {isOpen && (
        <UserModal
          key={editingUser ? editingUser.id : "new"}
          user={editingUser}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
