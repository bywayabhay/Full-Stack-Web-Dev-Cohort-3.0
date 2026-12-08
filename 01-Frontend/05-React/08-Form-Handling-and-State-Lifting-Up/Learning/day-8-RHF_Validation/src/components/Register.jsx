import { useState } from "react";
import "./Login.css";

const Register = ({ setToggle, setUsers}) => {
  const [formData, setFormData] = useState({
    fullName: "Abhay",
    email: "abhay@gmail.com",
    password: "123",
    confirmPassword: "123",
  });

//   console.log(users);

  const handleChange = (event) => {
    let { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    setUsers((prev) => [...prev, formData]);
    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };
  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1>Create an account</h1>

      <label htmlFor="register-name">Full name</label>
      <input
        value={formData.fullName}
        onChange={handleChange}
        id="register-name"
        name="fullName"
        type="text"
        autoComplete="name"
        required
      />

      <label htmlFor="register-email">Email</label>
      <input
        value={formData.email}
        onChange={handleChange}
        id="register-email"
        name="email"
        type="email"
        autoComplete="username"
        required
      />

      <label htmlFor="register-password">Password</label>
      <input
        value={formData.password}
        onChange={handleChange}
        id="register-password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
      />

      <label htmlFor="register-confirm-password">Confirm password</label>
      <input
        value={formData.confirmPassword}
        onChange={handleChange}
        id="register-confirm-password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
      />

      <button type="submit">Create account</button>
      <p className="login-form-register">
        <button type="button" onClick={() => setToggle(true)}>
          View users
        </button>
      </p>
    </form>
  );
};

export default Register;
