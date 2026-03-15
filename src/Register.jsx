import React, { useState } from 'react';
import axios from 'axios';

function Register({ onSwitchToLogin }) {
    const [newUser, setNewUser] = useState({ username: "", password: "", role: "STUDENT" });
    const [message, setMessage] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setNewUser(prev => ({ ...prev, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        axios.post("http://localhost:8080/register", newUser)
            .then(response => {
                setMessage("Registration successful! You can now log in.");
                setNewUser({ username: "", password: "", role: "STUDENT" }); // Clear form
            })
            .catch(error => {
                console.error("Registration Error:", error);
                setMessage("Registration failed. Username might be taken.");
            });
    }

    return (
        <div style={{ border: "1px solid black", padding: "20px", maxWidth: "300px", margin: "0 auto", marginTop: "20px" }}>
            <h2>Create Account</h2>
            {message && <p style={{ color: message.includes("successful") ? "green" : "red" }}>{message}</p>}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input
                    type="text"
                    name="username"
                    value={newUser.username}
                    onChange={handleChange}
                    placeholder="Username"
                    required
                />
                <input
                    type="password"
                    name="password"
                    value={newUser.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                />

                {/* Dropdown to select role */}
                <select name="role" value={newUser.role} onChange={handleChange}>
                    <option value="STUDENT">Student</option>
                    <option value="WARDEN">Warden</option>
                </select>

                <button type="submit">Register</button>
            </form>

            <button
                onClick={onSwitchToLogin}
                style={{ marginTop: "15px", background: "none", border: "none", color: "blue", cursor: "pointer", textDecoration: "underline" }}
            >
                Already have an account? Log in here.
            </button>
        </div>
    );
}

export default Register;