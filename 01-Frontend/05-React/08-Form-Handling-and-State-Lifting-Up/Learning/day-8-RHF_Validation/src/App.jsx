import { useState } from "react";
import Register from "./components/Register";
import UserCard from "./components/UserCard";
import "./Users.css";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);

  return (
    <main className="min-h-screen p-3">
      {toggle ? (
        <section className="users-view" aria-labelledby="users-title">
          <header className="users-header">
            <h1 id="users-title">Registered users</h1>
            <button type="button" onClick={() => setToggle(false)}>
              Back to registration
            </button>
          </header>

          <table className="users-table" aria-labelledby="users-title">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && (
                <tr>
                  <td colSpan={2} className="users-empty">No users registered yet.</td>
                </tr>
              )}
              {users.map((user, index) => (
                <UserCard
                  key={index}
                  fullName={user.fullName}
                  email={user.email}
                  avatarNumber={index + 1}
                />
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <Register setUsers={setUsers} setToggle={setToggle} />
      )}
    </main>
  );
};

export default App;
