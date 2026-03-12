import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [users, setUsers] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState("");

  // Load users from localStorage
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(savedUsers);
  }, []);

  // Password strength checker
  const checkStrength = (password) => {

    if (password.length < 6) return "Weak";
    if (password.match(/[A-Z]/) && password.match(/[0-9]/)) return "Strong";
    return "Medium";
  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });

    if (name === "password") {
      setStrength(checkStrength(value));
    }
  };

  const validate = () => {

    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name required";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newUsers = [...users, form];

    setUsers(newUsers);

    localStorage.setItem("users", JSON.stringify(newUsers));

    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });

    setStrength("");
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });

    setErrors({});
  };

  return (
    <div className="page">

      <div className="container">

        <h1>Signup Form</h1>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          {errors.name && <p className="error">{errors.name}</p>}

          {/* Email */}
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          {errors.email && <p className="error">{errors.email}</p>}

          {/* Password */}

          <div className="passwordBox">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
            >
              👁
            </span>

          </div>

          <div className="strength">
            Strength: {strength}
          </div>

          <div className="count">
            {form.password.length} characters
          </div>

          {errors.password && <p className="error">{errors.password}</p>}

          {/* Confirm Password */}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}

          <button type="submit">Signup</button>

          <button
            type="button"
            className="reset"
            onClick={resetForm}
          >
            Reset
          </button>

        </form>

        {/* Registered Users */}

        {users.length > 0 && (
          <div className="users">

            <h2>Registered Users</h2>

            {users.map((user, index) => (
              <div key={index} className="userCard">
                <p><b>Name:</b> {user.name}</p>
                <p><b>Email:</b> {user.email}</p>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default App;