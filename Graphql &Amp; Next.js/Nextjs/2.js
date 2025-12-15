//  Create a React app crud and Authentication with firebase API.  
// o Implement google Authentication with firebase API.


import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";
import Logout from "./Logout";

export default function UsersCRUD() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", age: "" });

  const usersCollection = collection(db, "users");

  
  const fetchUsers = async () => {
    const data = await getDocs(usersCollection);
    setUsers(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  
  const createUser = async () => {
    await addDoc(usersCollection, form);
    setForm({ name: "", age: "" });
    fetchUsers();
  };

  
  const updateUser = async (id) => {
    const docRef = doc(db, "users", id);
    await updateDoc(docRef, { age: Number(form.age) });
    fetchUsers();
  };

  
  const deleteUserData = async (id) => {
    const docRef = doc(db, "users", id);
    await deleteDoc(docRef);
    fetchUsers();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>CRUD with Firebase Firestore</h2>

      <Logout />

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />

      <button onClick={createUser}>Add User</button>

      <table border="1" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Name</th><th>Age</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.age}</td>
              <td>
                <button onClick={() => updateUser(u.id)}>Update Age</button>
                <button onClick={() => deleteUserData(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}