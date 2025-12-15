// Implement error handling and loading states for the API call. Display a loading 
// spinner while the data is being fetched.


import React, { useEffect, useState } from "react";

export default function UsersWithLoading() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);     
  const [error, setError] = useState(null);          

  const fetchUsers = async () => {
    setLoading(true);   
    setError(null);     

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message); 
    } finally {
      setLoading(false);                         
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>

      
      {loading && (
        <div className="spinner-container">
          <div className="spinner"></div>
          <p>Loading data...</p>
        </div>
      )}

      
      {error && (
        <p style={{ color: "red" }}>
          Error: {error}
        </p>
      )}

      
      {!loading && !error && (
        <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}