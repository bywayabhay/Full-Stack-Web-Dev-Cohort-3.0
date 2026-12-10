import { useState } from "react";
import Navbar from "./componnets/Navbar.jsx";
import Form from "./componnets/Form.jsx";
import UserCard from "./componnets/UserCard.jsx";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = JSON.parse(localStorage.getItem("users"));
      return Array.isArray(savedUsers) ? savedUsers : [];
    } catch {
      return [];
    }
  });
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
    const updatedUser = [...users, data];

    setUsers(updatedUser);
    localStorage.setItem("users", JSON.stringify(updatedUser));
    closeForm();
  }

  function updateUser(data) {
    const updatedUsers = users.map((user) =>
      user === editingUser ? { ...user, ...data } : user,
    );

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    closeForm();
  }
  const deleteUser = (id) => {
    let updatedUser = users.filter((val, idx) => {
      return id !== idx;
    });
    console.log(updatedUser);

    setUsers(updatedUser);
    localStorage.setItem("users", JSON.stringify(updatedUser));
  };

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
          <Form
            users={users}
            onCreateUser={createUser}
            editingUser={editingUser}
            onSaveUpdate={updateUser}
          />
        ) : (
          users.map((elem, index) => {
            return (
              <UserCard
                key={index}
                id={index}
                user={elem}
                onUpdate={() => openUpdateForm(elem)}
                deleteUser={deleteUser}
              />
            );
          })
        )}
      </main>
    </div>
  );
}
