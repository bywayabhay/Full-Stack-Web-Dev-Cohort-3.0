import { useState } from "react";
import Navbar from "./componnets/Navbar.jsx";
import Form from "./componnets/Form.jsx";
import UserCard from "./componnets/UserCard.jsx";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  function openUpdateForm(user) {
    setEditingUser(user);
    setShowForm(true);
  }

  function closeForm() {
    setEditingUser(null);
    setShowForm(false);
  }

  function createUser(data) {
    setUsers((currentUsers) => [...currentUsers, data]);
    closeForm();
  }

  function updateUser(data) {
    setUsers((currentUsers) =>
      currentUsers.map((user) => user === editingUser ? { ...user, ...data } : user)
    );
    closeForm();
  }

  return (
    <div id="home" className="min-h-screen bg-black text-white">
      <Navbar
        showForm={showForm}
        onHome={closeForm}
        onToggleForm={() => {
          setEditingUser(null);
          setShowForm((isOpen) => !isOpen);
        }}
      />
      <main className="mx-auto max-w-xl px-6 py-10">
        {showForm ? (
          <Form onCreateUser={createUser} editingUser={editingUser} onSaveUpdate={updateUser} />
        ) : (
          users.map((elem) => {
            return (
              <UserCard user={elem} onUpdate={() => openUpdateForm(elem)} />
            );
          })
        )}
      </main>
    </div>
  );
}
