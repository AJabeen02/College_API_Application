
import { useState } from "react";
import "./App.css";

function App() {
  const API = "http://localhost:5000/api";

  // Page navigation
  const [page, setPage] = useState("login");

  // Logged-in user
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    return savedUser && token ? JSON.parse(savedUser) : null;
  });

  // Login form
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  // Registration form
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // College modules
  const [module, setModule] = useState("students");
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');

  // Fields for each module
  const fields = {
    students: [
      { name: "name", label: "Student Name", type: "text" },
      { name: "age", label: "Age", type: "number" },
      { name: "department", label: "Department", type: "text" },
      { name: "email", label: "Email", type: "email" }
    ],

    staff: [
      { name: "name", label: "Staff Name", type: "text" },
      { name: "department", label: "Department", type: "text" },
      { name: "qualification", label: "Qualification", type: "text" },
      { name: "experience", label: "Experience (Years)", type: "number" }
    ],

    parents: [
      { name: "name", label: "Parent Name", type: "text" },
      { name: "age", label: "Age", type: "number" },
      { name: "student", label: "Student ID", type: "text" },
      { name: "occupation", label: "Occupation", type: "text" }
    ],

    departments: [
      { name: "name", label: "Department Name", type: "text" },
      { name: "code", label: "Department Code", type: "text" },
      { name: "student", label: "Student ID", type: "text" },
      { name: "staff", label: "Staff ID", type: "text" }
    ]
  };

  // Handle login input
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  // Handle registration input
  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  // LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      setUser(result.user);
      setMessage("");

      alert("Login successful!");

    } catch (error) {
      setMessage(error.message);
    }
  };


const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
        setMessage("Only JPG, PNG and WEBP images are allowed");
        e.target.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        setMessage("Photo size must be less than 2 MB");
        e.target.value = "";
        return;
    }

    setProfilePhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setMessage("");
};


  // REGISTER FUNCTION
 
const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (registerData.password !== registerData.confirmPassword) {
        setMessage("Passwords do not match");
        return;
    }

    if (registerData.password.length < 8) {
        setMessage("Password must have at least 8 characters");
        return;
    }

    if (!profilePhoto) {
        setMessage("Please upload a profile photo");
        return;
    }

    try {
        const formData = new FormData();

        formData.append("name", registerData.name);
        formData.append("email", registerData.email);
        formData.append("password", registerData.password);
        formData.append("profilePhoto", profilePhoto);

        const response = await fetch(`${API}/auth/register`, {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        alert("Registration successful! Please login.");

        setLoginData({
            email: registerData.email,
            password: ""
        });

        setRegisterData({
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        });

        setProfilePhoto(null);
        setPhotoPreview("");

        setPage("login");

    } catch (error) {
        setMessage(error.message);
    }
};


  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setPage("login");
    setLoginData({
      email: "",
      password: ""
    });
  };

  // Handle college module input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Save information to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const selectedFields = fields[module];
      const data = {};

      selectedFields.forEach((field) => {
        const value = formData[field.name];

        data[field.name] =
          field.type === "number" ? Number(value) : value;
      });

      const response = await fetch(`${API}/${module}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save data");
      }

      alert(`${module} information saved successfully!`);

      setFormData({});

    } catch (error) {
      console.log("Error:", error);
      alert(error.message);
    }
  };

  // LOGIN PAGE
  if (!user && page === "login") {
    return (
      <div className="auth-container">

        <div className="auth-card">

          <h1>Welcome Back!</h1>
          <p className="subtitle">
            Login to College Management System
          </p>

          <form onSubmit={handleLogin}>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={handleLoginChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={handleLoginChange}
                required
              />
            </div>

            <button type="submit" className="auth-button">
              Login
            </button>

          </form>

          {message && <p className="error-message">{message}</p>}

          <p className="auth-switch">
            Don't have an account?
            <button onClick={() => {
              setMessage("");
              setPage("register");
            }}>
              Register
            </button>
          </p>

        </div>

      </div>
    );
  }

  // REGISTRATION PAGE
 
  // REGISTRATION PAGE
  if (!user && page === "register") {
    return (
      <div className="auth-container">

        <div className="auth-card">

          <h1>Create Account</h1>
          <p className="subtitle">
            Register for College Management System
          </p>

          <form onSubmit={handleRegister}>

            {/* Full Name */}
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={registerData.name}
                onChange={handleRegisterChange}
                required
              />
            </div>

            {/* Profile Photo Upload */}
            <div className="photo-upload">

              <div className="photo-preview">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile Preview"
                  />
                ) : (
                  <span>Upload Photo</span>
                )}
              </div>

              <label htmlFor="profilePhoto">
                Choose Profile Photo
              </label>

              <input
                type="file"
                id="profilePhoto"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
              />

            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={registerData.email}
                onChange={handleRegisterChange}
                required
              />
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={registerData.password}
                onChange={handleRegisterChange}
                minLength="8"
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={registerData.confirmPassword}
                onChange={handleRegisterChange}
                required
              />
            </div>

            <button type="submit" className="auth-button">
              Register
            </button>

          </form>

          {message && (
            <p className="error-message">{message}</p>
          )}

          <p className="auth-switch">
            Already have an account?
            <button
              onClick={() => {
                setMessage("");
                setPage("login");
              }}
            >
              Login
            </button>
          </p>

        </div>

      </div>
    );
  }


  // COLLEGE MANAGEMENT DASHBOARD
  return (
    <div className="container">

     
<div className="top-header">

    <div>
        <h1>College Management System</h1>

        <p className="subtitle">
            Welcome, {user.name}!
        </p>
    </div>

    <div className="header-right">

        <img
            src={`http://localhost:5000${user.profilePhoto}`}
            alt="Profile"
            className="dashboard-profile"
        />

        <button
            className="logout-btn"
            onClick={handleLogout}
        >
            Logout
        </button>

    </div>

</div>


      <p className="subtitle">
        Manage Parent, Department, Student and Staff Details
      </p>

      {/* Module Selection */}
      <div className="menu">

        <button onClick={() => {
          setModule("students");
          setFormData({});
        }}>
          Student
        </button>

        <button onClick={() => {
          setModule("staff");
          setFormData({});
        }}>
          Staff
        </button>

        <button onClick={() => {
          setModule("parents");
          setFormData({});
        }}>
          Parent
        </button>

        <button onClick={() => {
          setModule("departments");
          setFormData({});
        }}>
          Department
        </button>

      </div>

      {/* Form */}
      <div className="form-box">

        <h2>
          Add {module.charAt(0).toUpperCase() + module.slice(1)}
        </h2>

        <form onSubmit={handleSubmit}>

          {fields[module].map((field) => (
            <div className="input-group" key={field.name}>

              <label>{field.label}</label>

              <input
                type={field.type}
                name={field.name}
                placeholder={`Enter ${field.label}`}
                value={formData[field.name] || ""}
                onChange={handleChange}
                required
              />

            </div>
          ))}

          <button type="submit" className="save-btn">
            Save Information
          </button>

        </form>

      </div>
// Updated for Netlify deployment
    </div>
  );
}

export default App;
