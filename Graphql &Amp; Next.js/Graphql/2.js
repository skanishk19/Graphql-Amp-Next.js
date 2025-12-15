//  Use the Context API to create a global user authentication system. If the user is 
 
// logged in, display a welcome message; otherwise, prompt them to log in. 


import React, { createContext, useContext, useState } from "react";
import "./styles.css";


const AuthContext = createContext();


function AuthProvider({ children }) {
  const [user, setUser] = useState(null); 

  const login = (username) => {
    setUser({ name: username });
  };

  const logout = () => {
    setUser(null);
  };

  const value = { user, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}


function LoginForm() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username);
  };

  return (
    <div>
      <h2>Please Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Enter username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}


function Welcome() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h2>Welcome, {user.name}! 👋</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}


export default function App() {
  return (
    <AuthProvider>
      <AuthContent />
    </AuthProvider>
  );
}


function AuthContent() {
  const { user } = useContext(AuthContext);

  return <>{user ? <Welcome /> : <LoginForm />}</>;
}