//  Create a React component that fetches data from a public API (e.g., a list of users) 
// and displays it in a table format. 
// o Create a React app with Json-server and use Get , Post , Put , Delete & patch 
// method on  Json-server API.  


import React, { useEffect, useState } from "react";
import axios from "axios";

function UserTable() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  const apiURL = "http://localhost:3001/users";

  
  const fetchUsers = async () => {
    const res = await axios.get(apiURL);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const addUser = async () => {
    await axios.post(apiURL, form);
    setForm({ name: "", email: "" });
    fetchUsers();
  };

  
  const updateUser = async () => {
    await axios.put(`${apiURL}/${editId}`, form);
    setForm({ name: "", email: "" });
    setEditId(null);
    fetchUsers();
  };

  
  const patchEmail = async (id) => {
    await axios.patch(`${apiURL}/${id}`, { email: "updated_email@example.com" });
    fetchUsers();
  };

  
  const deleteUser = async (id) => {
    await axios.delete(`${apiURL}/${id}`);
    fetchUsers();
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    editId ? updateUser() : addUser();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management</h2>

      
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      
      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => { setEditId(u.id); setForm(u); }}>
                  Edit
                </button>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
                <button onClick={() => patchEmail(u.id)}>Patch Email</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;