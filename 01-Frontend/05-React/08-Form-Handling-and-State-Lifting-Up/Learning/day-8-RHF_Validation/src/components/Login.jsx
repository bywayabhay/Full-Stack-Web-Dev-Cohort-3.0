import "./Login.css";

const Login = ({setToggle}) => {
  return (
    <form className="login-form" onSubmit={(event) => event.preventDefault()}>
      <h1>Log in</h1>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        required
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />

      <button type="submit">Log in</button>
      <p className="login-form-register">
        Don’t have an account? <button type="button" onClick={()=>{
            setToggle(prev => !prev);
        }}>Create one</button>
      </p>
    </form>
  );
};

export default Login;
