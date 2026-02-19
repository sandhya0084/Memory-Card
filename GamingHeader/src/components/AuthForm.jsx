import { useState } from "react";

const AuthForm = ({ onAuthSuccess }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    // Save login info (fake auth)
    localStorage.setItem("memoryUser", JSON.stringify(formData));

    // Tell App.jsx user is authenticated
    onAuthSuccess();
  };

  return (
    <div className="auth-container">
      <h2>{isSignup ? "Sign Up" : "Sign In"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="reset-btn" type="submit">
          {isSignup ? "Create Account" : "Login"}
        </button>
      </form>

      <p className="switch-auth" onClick={() => setIsSignup(!isSignup)}>
        {isSignup
          ? "Already have an account? Sign In"
          : "New user? Sign Up"}
      </p>
    </div>
  );
};

export default AuthForm;
