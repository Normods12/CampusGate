import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLoginSuccess, onSwitchToRegister }) {
    const [credentials, setCredentials] = useState({ username: "", password: "" });
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
    }

    function handleLogin(event) {
        event.preventDefault();
        setError(""); // Clear old errors

        // Make sure this URL matches your Spring Boot login endpoint!
        axios.post("http://localhost:8080/login", credentials)
            .then(response => {
                // Assuming your backend returns the token as a string or inside an object
                const token = response.data; // Adjust if your backend returns { token: "..." }

                // 1. Save it to the browser's permanent memory
                localStorage.setItem("campusGateToken", token);

                // 2. Tell App.jsx we succeeded!
                onLoginSuccess(token);
            })
            .catch(error => {
                console.error("Login failed", error);
                setError("Invalid username or password. Please try again.");
            });
    }

    return (
        <div style={{ border: "1px solid black", padding: "20px", maxWidth: "300px", margin: "0 auto" }}>
            <h2>CampusGate Login</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={credentials.username}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Secure Login</button>
            </form>
            <button
                    onClick={onSwitchToRegister}
                    style={{ marginTop: "15px", background: "none", border: "none", color: "blue", cursor: "pointer", textDecoration: "underline" }}
                >
                    Need an account? Register here.
                </button>
        </div>
    );
}

export default Login;