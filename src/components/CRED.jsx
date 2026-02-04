import React, { useState, useEffect } from 'react'
import './CRED.css'
export const CRED = () => {
    const [user, setUser] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUser(data))
    }, []);

    const addItem = () => {
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedPhone = phone.trim();

        if (name && email && phone) {
            fetch("https://jsonplaceholder.typicode.com/users", {
                method: "POST",
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    phone: trimmedPhone
                }),
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                }
            })
                .then((res) => res.json())
                .then((data) => {
                    setUser([...user, data]);
                    setName("");
                    setEmail("");
                    setPhone("");
                })
        }
    }
    const deleteItem = (id) => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method: "DELETE"
        })
            .then((res) => res.json())
            .then((data) => {
                setUser(user.filter((item) => item.id !== id));
            })
    }

    const handleEdit = (item) => {
        setEditId(item.id);
        setName(item.name);
        setEmail(item.email);
        setPhone(item.phone);
    }

    const handleCancel = () => {
        setEditId(null);
        setName("");
        setEmail("");
        setPhone("");
    }

    const updateItem = (id) => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                name: name,
                email: email,
                phone: phone
            }),
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            }
        })
            .then((res) => res.json())
            .then((data) => {
                setUser(user.map((item) => item.id === id ? data : item));
                setEditId(null);
                setName("");
                setEmail("");
                setPhone("");
            })
    }
    return (
        <div className="cred-container">
            <h1 className="cred-title">CRED Operations</h1>
            <table className="cred-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {user.map((item) => (
                        <tr key={item.id}>
                            {editId === item.id ? (
                                <>
                                    <td>{item.id}</td>
                                    <td><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></td>
                                    <td><input type="text" value={email} onChange={(e) => setEmail(e.target.value)} /></td>
                                    <td><input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} /></td>
                                    <td>
                                        <button className="cred-btn update" onClick={() => updateItem(item.id)}>Save</button>
                                        <button className="cred-btn delete" onClick={handleCancel}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.phone}</td>
                                    <td>
                                        <button className="cred-btn delete" onClick={() => deleteItem(item.id)}>Delete</button>
                                        <button className="cred-btn update" onClick={() => handleEdit(item)}>Edit</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                    <tr>
                        <td>New</td>
                        <td>
                            <input type="text" value={editId ? "" : name} onChange={(e) => setName(e.target.value)} placeholder="Name" disabled={editId !== null} />
                        </td>
                        <td>
                            <input type="text" value={editId ? "" : email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" disabled={editId !== null} />
                        </td>
                        <td>
                            <input type="text" value={editId ? "" : phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" disabled={editId !== null} />
                        </td>
                        <td>
                            <button className="cred-btn add" onClick={addItem} disabled={editId !== null}>Add User</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
