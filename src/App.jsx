import { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode'; // 👈 1. Import the decoder
import './App.css';
import Login from './Login';
import Register from './Register';
import StudentPannel from './StudentPannel';
import WardenPannel from './WardenPannel';
import StudentList from './StudentList';

function App() {
  const [pass, setPass] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("campusGateToken"));
  const [isLoginScreen, setIsLoginScreen] = useState(true);

  // 👈 2. Create a state to hold the user's role
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    if (token) {
      try {
        // 3. Crack open the token to see who logged in!
        const decodedToken = jwtDecode(token);
        console.log("DECODED TOKEN DATA:", decodedToken);

        // Find the role. (Note: Depending on how we wrote your Spring Boot JwtService,
        // the key might be 'role', 'roles', or 'authorities'. We will check the console log to be sure).
        const role = decodedToken.role || "STUDENT";
        setUserRole(role);

        const config = { headers: { Authorization: `Bearer ${token}` } };

        // 4. SMART FETCHING: Only fetch the data they are allowed to see!
        if (role === "STUDENT") {
            axios.get("http://localhost:8080/gatepass/user", config)
              .then(response => setPass(response.data))
              .catch(error => console.error("Error retrieving passes", error));
        } else if (role === "WARDEN") {
            axios.get("http://localhost:8080/gatepass", config)
              .then(response => setPass(response.data))
              .catch(error => console.error("Error retrieving passes", error));
        }
      } catch (error) {
        console.error("Invalid token", error);
        handleLogout();
      }
    }
  }, [token]);

  function handleLoginSuccess(newToken) {
      localStorage.setItem("campusGateToken", newToken);
      setToken(newToken);
  }

  function handleLogout() {
      localStorage.removeItem("campusGateToken");
      setToken(null);
      setPass([]);
      setUserRole("");
  }

  function onAdd(newPass) {
      setPass(p => [...p, newPass]);
  }

  function onUpdate(updatedPass) {
      setPass(p => p.map(pass => pass.id === updatedPass.id ? updatedPass : pass));
  }

  // BOUNCER LOGIC
  if (!token) {
      if (isLoginScreen) {
          return <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setIsLoginScreen(false)} />
      } else {
          return <Register onSwitchToLogin={() => setIsLoginScreen(true)} />
      }
  }

  // 5. CONDITIONAL RENDERING: The Magic Trick
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#f4f4f4", padding: "10px", marginBottom: "20px" }}>
          <h1>CampusGate Secure Dashboard</h1>
          <div>
            <span style={{ marginRight: "20px", fontWeight: "bold" }}>Role: {userRole}</span>
            <button onClick={handleLogout} style={{ height: "40px", backgroundColor: "red", color: "white", cursor: "pointer" }}>Logout</button>
          </div>
      </div>

      {/* ONLY show this if the user is a STUDENT */}
      {userRole === "STUDENT" && (
          <>
            <StudentPannel add={onAdd} token={token} />
            <hr />
            <StudentList allPass={pass} token={token} />
          </>
      )}

      {/* ONLY show this if the user is a WARDEN */}
      {userRole === "WARDEN" && (
          <WardenPannel update={onUpdate} gatepass={pass} token={token} />
      )}
    </>
  );
}

export default App;